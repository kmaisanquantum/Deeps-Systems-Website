import type { ComponentType } from 'react';
import {
  Activity, BarChart3, Building2, Camera, ClipboardList, Cloud, FileSearch,
  Headset, Landmark, Lock, MapPin, Route, Scale, Shield, ShieldCheck, Sprout,
  Truck, Users, Workflow, Zap,
} from 'lucide-react';

export type SectorCapability = {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
};

export type SectorStep = {
  title: string;
  detail: string;
  icon: ComponentType<{ className?: string }>;
};

export type Sector = {
  slug: string;
  id: string;
  name: string;
  tagline: string;
  intro: string;
  details: string;
  items: string[];
  capabilities: SectorCapability[];
  steps: SectorStep[];
  cta: string;
  icon: ComponentType<{ className?: string }>;
};

export const sectors: Sector[] = [
  {
    slug: 'managed-it-support',
    id: 'details-managed-it',
    name: 'Managed IT Support',
    tagline: 'Your digital backbone, managed.',
    intro: 'Deeps Systems keeps your devices, users and business systems running with proactive support, clear service levels and practical reporting.',
    details: 'Proactive monitoring, incident response and operational uptime for growing organisations. We manage the day-to-day technology burden so your teams can focus on the business.',
    items: ['24/7 Monitoring', 'Incident Response', 'Device Management', 'Service Desk', 'SLA Reporting'],
    icon: Headset,
    capabilities: [
      { title: '24/7 Monitoring', description: 'Identify device and system issues before they interrupt work.', icon: Activity },
      { title: 'Incident Response', description: 'A clear path for logging, prioritising and resolving support issues.', icon: Headset },
      { title: 'Device Management', description: 'Keep laptops, desktops, networks and peripherals visible and maintained.', icon: Users },
      { title: 'Service Desk', description: 'Give users a straightforward way to request help and track progress.', icon: ClipboardList },
      { title: 'SLA Reporting', description: 'Measure response times, resolution performance and service trends.', icon: BarChart3 },
    ],
    steps: [
      { title: 'Assess your environment', detail: 'We review your devices, users, systems and current support pressures.', icon: ClipboardList },
      { title: 'Set the service model', detail: 'We agree response paths, service levels and reporting that fit your operation.', icon: Route },
      { title: 'Run and improve', detail: 'We manage day-to-day support and use the data to reduce repeat issues.', icon: BarChart3 },
    ],
    cta: 'Discuss your managed IT support requirements',
  },
  {
    slug: 'digital-compliance',
    id: 'details-compliance',
    name: 'Digital Compliance',
    tagline: 'Make compliance part of how you work.',
    intro: 'Deeps Systems helps organisations organise obligations, controls, policies and evidence so compliance work is visible, repeatable and audit-ready.',
    details: 'Secure data protection and regulatory alignment for organisations that need clear governance without unnecessary complexity.',
    items: ['Obligations Register', 'Controls & Policy', 'Evidence Management', 'Risk Monitoring', 'Audit Readiness'],
    icon: ShieldCheck,
    capabilities: [
      { title: 'Obligations Register', description: 'Bring regulatory and contractual obligations into one visible register.', icon: Scale },
      { title: 'Controls & Policy', description: 'Map controls and policies to the obligations they address.', icon: ShieldCheck },
      { title: 'Evidence Management', description: 'Keep the evidence that supports your compliance position organised.', icon: ClipboardList },
      { title: 'Risk Monitoring', description: 'Track gaps, actions and risk owners in a consistent way.', icon: Lock },
      { title: 'Audit Readiness', description: 'Give auditors and managers a clear view of status and evidence.', icon: FileSearch },
    ],
    steps: [
      { title: 'Map your obligations', detail: 'We identify the obligations that apply to your organisation and sector.', icon: ClipboardList },
      { title: 'Connect controls and evidence', detail: 'We organise policies, controls and evidence around those obligations.', icon: Route },
      { title: 'Maintain readiness', detail: 'We help you keep the register current and audit-ready.', icon: ShieldCheck },
    ],
    cta: 'Discuss your compliance requirements',
  },
  {
    slug: 'cloud-automation',
    id: 'details-automation',
    name: 'Cloud & Automation',
    tagline: 'Simplify the work behind the work.',
    intro: 'Deeps Systems helps organisations move manual processes into reliable cloud workflows, with automation that improves speed and visibility.',
    details: 'Streamlined digital workflows, cloud operations and cost optimisation for teams that need to do more without adding operational sprawl.',
    items: ['Workflow Automation', 'Cloud Operations', 'Integrations', 'Approvals', 'Cost Visibility'],
    icon: Workflow,
    capabilities: [
      { title: 'Workflow Automation', description: 'Replace repetitive manual steps with reliable, observable workflows.', icon: Workflow },
      { title: 'Cloud Operations', description: 'Operate cloud environments with clear ownership and practical controls.', icon: Cloud },
      { title: 'Integrations', description: 'Connect the systems that need to exchange information.', icon: Zap },
      { title: 'Approvals', description: 'Make approval paths visible and consistent.', icon: ClipboardList },
      { title: 'Cost Visibility', description: 'Understand cloud and operating costs so decisions are informed.', icon: BarChart3 },
    ],
    steps: [
      { title: 'Find the friction', detail: 'We identify manual, slow or error-prone processes.', icon: FileSearch },
      { title: 'Design the workflow', detail: 'We map a practical automated flow around your existing systems.', icon: Route },
      { title: 'Launch and refine', detail: 'We implement, monitor and improve the workflow over time.', icon: Workflow },
    ],
    cta: 'Discuss your automation priorities',
  },
  {
    slug: 'ict-advisory',
    id: 'details-advisory',
    name: 'ICT Advisory',
    tagline: 'A clearer path for technology decisions.',
    intro: 'Deeps Systems works with leadership teams to assess technology maturity, prioritise investments and build practical digital roadmaps.',
    details: 'Strategic technology planning, digital roadmaps and architecture modernisation for organisations that need direction before investment.',
    items: ['Maturity Assessment', 'Digital Roadmap', 'Architecture Review', 'Investment Prioritisation', 'Advisory Reporting'],
    icon: FileSearch,
    capabilities: [
      { title: 'Maturity Assessment', description: 'Understand where your current technology and operating model stand.', icon: FileSearch },
      { title: 'Digital Roadmap', description: 'Turn priorities into a sequenced, practical plan.', icon: Route },
      { title: 'Architecture Review', description: 'Identify risks, dependencies and modernisation options.', icon: Building2 },
      { title: 'Investment Prioritisation', description: 'Focus spending on the changes that matter most.', icon: BarChart3 },
      { title: 'Advisory Reporting', description: 'Give leadership a clear view of decisions, risks and progress.', icon: ClipboardList },
    ],
    steps: [
      { title: 'Understand the current state', detail: 'We review your systems, capabilities and business priorities.', icon: FileSearch },
      { title: 'Agree the direction', detail: 'We turn findings into a prioritised roadmap and decision points.', icon: Route },
      { title: 'Support delivery', detail: 'We stay involved as the roadmap moves into implementation.', icon: BarChart3 },
    ],
    cta: 'Discuss your ICT roadmap',
  },
  {
    slug: 'financial-institutions',
    id: 'details-financial',
    name: 'Financial Institutions',
    tagline: 'Practical financial services for local growth.',
    intro: 'Deeps Systems helps financial institutions and SMEs improve service delivery with practical digital operations, reporting and controls.',
    details: 'SME-in-a-box SaaS, Kina-based subscriptions and fraud detection for financial institutions that need to serve local markets efficiently.',
    items: ['Accounts & KYC', 'Transactions', 'Fraud Alerts', 'SME Service Delivery', 'Reporting'],
    icon: Landmark,
    capabilities: [
      { title: 'Accounts & KYC', description: 'Organise customer accounts and onboarding information.', icon: Users },
      { title: 'Transactions', description: 'Support clear, traceable transaction workflows.', icon: Landmark },
      { title: 'Fraud Alerts', description: 'Surface unusual activity for review.', icon: Activity },
      { title: 'SME Service Delivery', description: 'Give smaller businesses a practical route to financial services.', icon: Building2 },
      { title: 'Reporting', description: 'Provide management and regulatory reporting from consistent data.', icon: BarChart3 },
    ],
    steps: [
      { title: 'Review the service model', detail: 'We map your customers, products and operating constraints.', icon: ClipboardList },
      { title: 'Design the workflow', detail: 'We shape a practical digital process around your controls.', icon: Route },
      { title: 'Operate and report', detail: 'We support delivery and improve visibility over time.', icon: BarChart3 },
    ],
    cta: 'Discuss your financial services requirements',
  },
  {
    slug: 'energy-logistics',
    id: 'details-logistics',
    name: 'Energy & Logistics',
    tagline: 'Visibility across fleets, fuel and field operations.',
    intro: 'Deeps Systems helps energy and logistics operators improve route planning, asset visibility, maintenance and field reporting.',
    details: 'Route optimisation, predictive maintenance and fleet visibility for operators working across difficult terrain and long distances.',
    items: ['Fleet Visibility', 'Route Planning', 'Fuel Management', 'Predictive Maintenance', 'Driver Reporting'],
    icon: Truck,
    capabilities: [
      { title: 'Fleet Visibility', description: 'See where vehicles and assets are and how they are being used.', icon: Truck },
      { title: 'Route Planning', description: 'Plan routes around operational priorities and terrain.', icon: Route },
      { title: 'Fuel Management', description: 'Track fuel use and identify anomalies.', icon: Zap },
      { title: 'Predictive Maintenance', description: 'Use operating data to plan maintenance before failures.', icon: Activity },
      { title: 'Driver Reporting', description: 'Give managers consistent visibility over driver and vehicle activity.', icon: MapPin },
    ],
    steps: [
      { title: 'Map your operations', detail: 'We review your routes, assets, fuel and maintenance priorities.', icon: MapPin },
      { title: 'Connect the data', detail: 'We bring vehicle, driver and operating data into one view.', icon: Route },
      { title: 'Improve performance', detail: 'We use the data to reduce cost and improve reliability.', icon: BarChart3 },
    ],
    cta: 'Discuss your logistics operations',
  },
  {
    slug: 'agribusiness',
    id: 'details-agribusiness',
    name: 'Agribusiness',
    tagline: 'From farm gate to export market.',
    intro: 'Deeps Systems helps agribusinesses improve traceability, cold-chain visibility and export readiness with practical digital records.',
    details: 'Traceability, export readiness and cold-chain telemetry for PNG producers who need reliable records from farm gate to market.',
    items: ['Farmer & Plot Registry', 'Batch Traceability', 'Cold-Chain Telemetry', 'Buyer Portal', 'Export Records'],
    icon: Sprout,
    capabilities: [
      { title: 'Farmer & Plot Registry', description: 'Keep producer, plot and supply information organised.', icon: Users },
      { title: 'Batch Traceability', description: 'Follow batches through the supply chain with clear records.', icon: ClipboardList },
      { title: 'Cold-Chain Telemetry', description: 'Monitor conditions where product quality depends on them.', icon: MapPin },
      { title: 'Buyer Portal', description: 'Give buyers a restricted view of the information they need.', icon: Building2 },
      { title: 'Export Records', description: 'Bring export documentation and traceability data together.', icon: FileSearch },
    ],
    steps: [
      { title: 'Map the supply chain', detail: 'We review producers, batches, handling and export requirements.', icon: MapPin },
      { title: 'Connect the records', detail: 'We organise traceability and cold-chain data around your process.', icon: Route },
      { title: 'Support market access', detail: 'We help you produce consistent records for buyers and regulators.', icon: ClipboardList },
    ],
    cta: 'Discuss your agribusiness requirements',
  },
  {
    slug: 'security-solutions',
    id: 'details-security',
    name: 'Security Solutions',
    tagline: 'Integrated security operations for security companies.',
    intro: 'Deeps Systems helps security companies and organisations coordinate guards, patrols, sites, incidents and client reporting from one operational view.',
    details: 'Integrated security operations for guard firms and security companies. Bring guards, patrols, incidents, CCTV and client reporting together in one operational model.',
    items: ['Guard Management', 'Patrol Tracking', 'CCTV Integration', 'Incident Management', 'Client Reporting'],
    icon: Shield,
    capabilities: [
      { title: 'Guard Management', description: 'Organise guard profiles, assignments and deployment details.', icon: ShieldCheck },
      { title: 'Patrol Tracking', description: 'Plan patrols and maintain clear checkpoint records.', icon: MapPin },
      { title: 'CCTV Integration', description: 'Bring camera monitoring into the security workflow.', icon: Camera },
      { title: 'Incident Management', description: 'Capture incidents, response actions and outcomes.', icon: Activity },
      { title: 'Client Reporting', description: 'Give clients a restricted view of relevant service information.', icon: Building2 },
    ],
    steps: [
      { title: 'Assess your security operations', detail: 'We review your sites, teams, patrols and reporting requirements.', icon: ClipboardList },
      { title: 'Connect the functions', detail: 'We bring guards, patrols, CCTV, incidents and client reporting into one view.', icon: Route },
      { title: 'Improve visibility', detail: 'We help managers and clients work from consistent records.', icon: BarChart3 },
    ],
    cta: 'Discuss your security operations',
  },
];

export const sectorBySlug = (slug: string) => sectors.find((sector) => sector.slug === slug);
