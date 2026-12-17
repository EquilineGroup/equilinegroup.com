const DIVISION_ROUTES = {
  parent: {
    label: 'Equiline Capital Management LLC (Parent Entity)',
    director: 'Keith Hall Barnett',
    email: 'keith.barnett@equilinegroup.com',
  },
  compute: {
    label: 'Equiline Compute LLC',
    director: 'Keith Hall Barnett',
    email: 'keith.barnett@equilinegroup.com',
  },
  construction: {
    label: 'Equiline Construction LLC',
    director: 'Keith Hall Barnett',
    email: 'keith.barnett@equilinegroup.com',
  },
  telecom: {
    label: 'Equiline Telecom MVNO LLC',
    director: 'James M. Clark',
    email: 'james.clark@equilinegroup.com',
  },
};

const ALLOWED_ORIGINS = new Set([
  'https://equilinegroup.com',
  'https://www.equilinegroup.com',
]);

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function verifyTurnstile(token, secret, ip) {
  const formData = new FormData();
  formData.append('secret', secret);
  formData.append('response', token);
  if (ip) formData.append('remoteip', ip);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: formData,
  });
  const outcome = await res.json();
  return Boolean(outcome?.success);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Delegate all non-API traffic to Cloudflare Static Assets
    if (url.pathname !== '/api/route-inquiry') {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    const origin = request.headers.get('Origin');
    if (
      origin &&
      !ALLOWED_ORIGINS.has(origin) &&
      !origin.startsWith('http://localhost') &&
      !origin.startsWith('http://127.0.0.1')
    ) {
      return jsonResponse({ ok: false, error: 'Forbidden origin.' }, 403);
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Malformed JSON payload.' }, 400);
    }

    // Silent drop if hidden bot honeypot is populated
    if (payload.website && String(payload.website).trim() !== '') {
      return jsonResponse({ ok: true, status: 'accepted', referenceId: 'EQ-FILTERED' }, 200);
    }

    // Optional Cloudflare Turnstile enforcement when secret is bound
    if (env.TURNSTILE_SECRET_KEY) {
      const token = String(payload.turnstileToken || '').trim();
      const clientIp = request.headers.get('CF-Connecting-IP') || '';
      if (!token || !(await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, clientIp))) {
        return jsonResponse({ ok: false, error: 'Human verification failed. Please retry.' }, 403);
      }
    }

    const divisionKey = String(payload.division || '').trim().toLowerCase();
    const senderName = String(payload.senderName || '').trim();
    const senderEmail = String(payload.senderEmail || '').trim();
    const organization = String(payload.organization || '').trim().slice(0, 120);
    const subject = String(payload.subject || '').trim();
    const message = String(payload.message || '').trim();

    const target = DIVISION_ROUTES[divisionKey];
    if (!target) {
      return jsonResponse({ ok: false, error: 'Invalid target division.' }, 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!senderName || senderName.length > 120) {
      return jsonResponse({ ok: false, error: 'Valid sender name is required.' }, 400);
    }
    if (!emailRegex.test(senderEmail) || senderEmail.length > 254) {
      return jsonResponse({ ok: false, error: 'Valid return email address is required.' }, 400);
    }
    if (!subject || subject.length > 160) {
      return jsonResponse({ ok: false, error: 'Inquiry subject is required.' }, 400);
    }
    if (!message || message.length < 10 || message.length > 5000) {
      return jsonResponse({ ok: false, error: 'Payload must be between 10 and 5,000 characters.' }, 400);
    }

    if (!env.RESEND_API_KEY) {
      return jsonResponse({ ok: false, error: 'Mail relay secret not configured on Worker.' }, 500);
    }

    const referenceId = `EQ-${Date.now().toString(36).toUpperCase()}`;
    const timestamp = new Date().toISOString();

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Equiline Portal Router <router@equilinegroup.com>',
        to: [target.email],
        reply_to: senderEmail,
        subject: `[${referenceId}] ${target.label} — ${subject}`,
        text: [
          `Reference ID: ${referenceId}`,
          `Target Division: ${target.label}`,
          `Routed Principal: ${target.director}`,
          `Sender: ${senderName} <${senderEmail}>`,
          organization ? `Organization: ${organization}` : null,
          `Subject: ${subject}`,
          `Timestamp (UTC): ${timestamp}`,
          '',
          'Transmission Payload:',
          message,
        ]
          .filter(Boolean)
          .join('\n'),
        html: `
          <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background:#060911; color:#e2e8f0; padding:24px; border-radius:10px; border:1px solid #1e293b;">
            <p style="color:#60a5fa; font-size:12px; margin:0 0 8px 0;">EQUILINE GROUP // EDGE ROUTED INQUIRY // ${escapeHtml(referenceId)}</p>
            <h2 style="color:#ffffff; margin:0 0 16px 0;">${escapeHtml(subject)}</h2>
            <p style="font-size:13px; line-height:1.6;">
              <strong>Division:</strong> ${escapeHtml(target.label)}<br/>
              <strong>Principal:</strong> ${escapeHtml(target.director)}<br/>
              <strong>Sender:</strong> ${escapeHtml(senderName)} (${escapeHtml(senderEmail)})<br/>
              ${organization ? `<strong>Organization:</strong> ${escapeHtml(organization)}<br/>` : ''}
              <strong>Timestamp:</strong> ${escapeHtml(timestamp)}
            </p>
            <hr style="border:0; border-top:1px solid #1e293b; margin:16px 0;" />
            <p style="white-space:pre-wrap; font-family: system-ui, -apple-system, sans-serif; font-size:14px; line-height:1.6; color:#cbd5e1;">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    });

    if (!resendResponse.ok) {
      return jsonResponse({ ok: false, error: 'Upstream mail relay rejected transmission.' }, 502);
    }

    return jsonResponse({
      ok: true,
      referenceId,
      division: target.label,
      routedTo: target.director,
    });
  },
};
