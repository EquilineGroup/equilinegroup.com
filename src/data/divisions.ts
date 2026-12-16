export type DivisionKey = 'compute' | 'telecom' | 'construction';

export interface DivisionCapability {
  code: string;
  title: string;
  detail: string;
}

export interface DivisionSpotlight {
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface Division {
  slug: DivisionKey;
  code: string;
  name: string;
  shortName: string;
  principal: string;
  principalTitle: string;
  accentHex: string;
  badgeClass: string;
  borderTopClass: string;
  accentTextClass: string;
  buttonClass: string;
  summary: string;
  overview: string;
  routingNote: string;
  capabilities: DivisionCapability[];
  spotlight: DivisionSpotlight;
}

/**
 * Single source of truth for active Equiline Group operating subsidiaries.
 * To add a new division, append an entry here and register its route key in worker/index.js.
 * Astro automatically generates its dedicated route (`/<slug>`), homepage card, navigation link,
 * and contact router option on the next build.
 */
export const DIVISIONS: Division[] = [
  {
    slug: 'compute',
    code: 'EQ-CMP-01',
    name: 'Equiline Compute LLC',
    shortName: 'Compute',
    principal: 'Keith Hall Barnett',
    principalTitle: 'Managing Principal',
    accentHex: '#10b981',
    badgeClass: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    borderTopClass: 'bg-emerald-500',
    accentTextClass: 'text-emerald-400',
    buttonClass: 'bg-emerald-600 hover:bg-emerald-500 text-white',
    summary:
      'Containerized geospatial AI engines, low-latency computational architecture, and high-throughput API microservices.',
    overview:
      'Equiline Compute LLC engineers deterministic software infrastructure and specialized geospatial processing pipelines. Built on containerized microservices and spatial database engines, the division delivers modular computational tooling for internal group platforms and external technical deployments.',
    routingNote:
      'Technical architecture, API integration, and geospatial engine inquiries route directly to Keith Hall Barnett.',
    capabilities: [
      {
        code: 'CMP-A',
        title: 'Containerized Geospatial AI Engines',
        detail:
          'Automated parcel geometry, metes-and-bounds GIS pipelines, and spatial indexing architectures backed by PostGIS and containerized compute workers.',
      },
      {
        code: 'CMP-B',
        title: 'High-Throughput API Microservices',
        detail:
          'Asynchronous Python/FastAPI service meshes designed for strict input validation, horizontal container orchestration, and deterministic telemetry.',
      },
      {
        code: 'CMP-C',
        title: 'Computational Architecture & Automation',
        detail:
          'Headless data-processing pipelines, verifiable cryptographic workflows, and resilient backend systems engineered to minimize manual overhead.',
      },
    ],
    spotlight: {
      eyebrow: 'Core Engineering Mandate',
      title: 'Modular Microservices & Spatial Processing',
      summary:
        'Every compute workload is decomposed into isolated, version-controlled containers with strict API contracts—enabling rapid iteration across geospatial analytics and cross-divisional data platforms.',
      highlights: [
        'Container-native deployments with automated observability and health telemetry',
        'PostGIS spatial modeling and automated boundary computation workflows',
        'Zero-trust backend attestation and federated cloud identity integration',
      ],
    },
  },
  {
    slug: 'telecom',
    code: 'EQ-TEL-02',
    name: 'Equiline Telecom MVNO LLC',
    shortName: 'Telecom',
    principal: 'James M. Clark',
    principalTitle: 'Division Manager',
    accentHex: '#8b5cf6',
    badgeClass: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
    borderTopClass: 'bg-violet-500',
    accentTextClass: 'text-violet-400',
    buttonClass: 'bg-violet-600 hover:bg-violet-500 text-white',
    summary:
      'Mobile virtual network operations (MVNO) and progressive user-profiling data architectures powering zero-cost mobile connectivity.',
    overview:
      'Equiline Telecom MVNO LLC operates at the intersection of wireless network provisioning and structured data economics. Under James M. Clark, the division builds scalable mobile virtual network architectures and progressive telemetry models that realign how mobile connectivity is funded and distributed.',
    routingNote:
      'Carrier partnerships, MVNO provisioning, and Attention to Data inquiries route directly to James M. Clark.',
    capabilities: [
      {
        code: 'TEL-A',
        title: 'Mobile Virtual Network Operations',
        detail:
          'Modern MVNO operational architecture incorporating remote eSIM provisioning standards (SGP.22 / SGP.32) and dynamic subscriber lifecycle controls.',
      },
      {
        code: 'TEL-B',
        title: 'User Profiling Data Architecture',
        detail:
          'Structured, progressive profiling frameworks engineered to transform consented user engagement into high-integrity analytical datasets.',
      },
      {
        code: 'TEL-C',
        title: 'Attested Mobile Client Pipelines',
        detail:
          'Hardware-backed device integrity verification and secure cloud-federated APIs protecting data quality and monetization pipelines from automated abuse.',
      },
    ],
    spotlight: {
      eyebrow: 'Flagship Platform // Attention to Data',
      title: 'Attn2Data: Turning User Attention Into Mobile Data',
      summary:
        'Developed jointly across Equiline Telecom and Equiline Compute, the Attention to Data (Attn2Data) platform enables subscribers to convert verified engagement and attention directly into mobile data access—with zero financial cost to the end user.',
      highlights: [
        'Zero out-of-pocket financial cost for end-user mobile data access',
        'Hardware-attested mobile architecture ensuring verified human engagement',
        'High-signal, consented profiling architecture aligned with modern MVNO economics',
      ],
    },
  },
  {
    slug: 'construction',
    code: 'EQ-CON-03',
    name: 'Equiline Construction LLC',
    shortName: 'Construction',
    principal: 'Keith Hall Barnett',
    principalTitle: 'Interim Managing Principal',
    accentHex: '#f97316',
    badgeClass: 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    borderTopClass: 'bg-orange-500',
    accentTextClass: 'text-orange-400',
    buttonClass: 'bg-orange-600 hover:bg-orange-500 text-white',
    summary:
      'Physical infrastructure deployment, site development, and civil execution operating across a broadened regional footprint.',
    overview:
      'Equiline Construction LLC executes physical site infrastructure, land development, and field construction projects across an expanded geographic operating scope. Every operational directive, bid package, and vendor engagement is governed directly through parent-level executive oversight.',
    routingNote:
      'All project bids, subcontractor inquiries, and management routing for Equiline Construction LLC are strictly directed to Keith Hall Barnett.',
    capabilities: [
      {
        code: 'CON-A',
        title: 'Site Development & Civil Execution',
        detail:
          'Land preparation, access engineering, drainage grading, and physical infrastructure deployment supporting residential and commercial developments.',
      },
      {
        code: 'CON-B',
        title: 'Broadened Geographic Scope',
        detail:
          'Flexible project mobilization capable of executing civil and infrastructure scopes across regional markets beyond a single local jurisdiction.',
      },
      {
        code: 'CON-C',
        title: 'Centralized Executive Governance',
        detail:
          'Direct contract review, vendor vetting, and milestone scheduling managed under Equiline Capital Management oversight for strict accountability.',
      },
    ],
    spotlight: {
      eyebrow: 'Governance & Management Routing',
      title: 'Direct Executive Oversight on All Projects',
      summary:
        'To maintain rigorous schedule discipline and clear contractual authority, Equiline Construction LLC routes 100% of bid invitations, vendor qualifications, and operational communications directly to Managing Principal Keith Hall Barnett.',
      highlights: [
        'Single point of executive authority for contracts and bid approvals',
        'Integrated GIS boundary and site planning support via Equiline Compute',
        'Structured project accounting and cost-center tracking under Equiline Group',
      ],
    },
  },
];

export function getDivisionBySlug(slug: string): Division | undefined {
  return DIVISIONS.find((d) => d.slug === slug);
}
