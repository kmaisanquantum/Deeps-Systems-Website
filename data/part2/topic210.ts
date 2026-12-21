import {
  Activity,
  BarChart3,
  Boxes,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileText,
  Globe,
  HardDrive,
  MapPin,
  Network,
  Package,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Timer,
  Users,
  Wrench,
} from 'lucide-react';
import { bullets, callout, cards, checklist, p, phases, section } from './types';
import type { Part2Article } from './types';

const topic210: Part2Article = {
  slug: 'deployment-operations-commercial-applications',
  topic: '2.10',
  cardLabel: 'Part 2 · Topic 10',
  cardTitle: 'Deployment, Operations & Commercial Applications',
  cardSummary:
    'Moving from platform design to practical implementation, ongoing support and sustainable commercial services.',
  title: 'Deployment, Operations & Commercial Applications',
  subtitle:
    'Moving from platform design to practical implementation, ongoing support and sustainable commercial services.',
  seoTitle: 'Deployment, Operations & Commercial Applications | WasMan',
  seoDescription:
    'Plan security platform deployment, integration, testing, training, support and commercial service models, with practical considerations for Papua New Guinea security companies.',
  visual: {
    label: 'Deployment & operations',
    title: 'A platform creates value only when it is operated and supported',
    stages: [
      { label: 'Assess', detail: 'Sites, devices and requirements', icon: Search },
      { label: 'Deploy', detail: 'Integrate, configure and test', icon: Wrench },
      { label: 'Operate', detail: 'Train, monitor and support', icon: Users },
      { label: 'Improve', detail: 'Review, maintain and scale', icon: BarChart3 },
    ],
    connections: [
      { label: 'Security company', icon: Building2 },
      { label: 'Client sites', icon: MapPin },
      { label: 'Field teams', icon: Users },
      { label: 'Control room', icon: ClipboardList },
      { label: 'Hosting', icon: Server },
      { label: 'Support', icon: RefreshCw },
    ],
    outputs: ['Deployment plan', 'Service model', 'Long-term support'],
    note: 'Commercial and support arrangements are agreed per engagement. This article describes delivery models and considerations, not a standard price, service level or commitment.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'Implementation is where the platform meets reality', [
      p(`A platform design becomes useful only when it is deployed, operated and supported. Implementation involves site assessment, integration, testing, training and a clear commercial model.`),
      p(`This final Part 2 article explains the practical path from design to an ongoing security service.`),
    ]),
    section('client-requirements', 'B', 'Requirements', 'Understanding client requirements', [
      p(`Start with the outcome the client needs, not a list of devices. A client may want fewer losses, faster response, better evidence, remote visibility or a stronger reporting process.`),
      cards([
        { title: 'Risk', description: 'What the client is trying to protect and why.', icon: ShieldCheck },
        { title: 'Operations', description: 'How the client works and who responds.', icon: Users },
        { title: 'Sites', description: 'Locations, access, power and connectivity.', icon: MapPin },
        { title: 'Reporting', description: 'What the client needs to see and prove.', icon: FileText },
      ]),
    ]),
    section('site-assessment', 'C', 'Assessment', 'Site and infrastructure assessment', [
      p(`A site assessment identifies the practical constraints that a desktop design will miss. Camera views, power, network, mounting, lighting and physical access all affect the outcome.`),
      bullets([
        'Available power and backup arrangements.',
        'Network links, bandwidth and coverage.',
        'Device mounting and environmental exposure.',
        'Existing CCTV, alarms, access control and trackers.',
        'Site access, security and escort requirements.',
        'Local contacts and response arrangements.',
      ]),
    ]),
    section('system-integration', 'D', 'Integration', 'Device and system integration', [
      p(`Integration should be tested against the functions the operation will use. A camera that streams video may not provide events, PTZ control or analytics through the same interface.`),
      callout('Test before commitment', 'Compatibility, licensing and data mapping should be confirmed on representative devices and systems before a rollout is scheduled.', 'warning'),
    ]),
    section('deployment-planning', 'E', 'Planning', 'Deployment planning', [
      p(`A deployment plan defines scope, phases, responsibilities, dependencies and acceptance criteria. It should also define what happens if a site is not ready or a device does not integrate as expected.`),
      phases([
        { phase: '01', title: 'Discovery', description: 'Confirm requirements, sites and constraints.', icon: Search },
        { phase: '02', title: 'Design', description: 'Define architecture, devices and integrations.', icon: Network },
        { phase: '03', title: 'Build', description: 'Configure platform and integrate supported systems.', icon: Wrench },
        { phase: '04', title: 'Test', description: 'Verify functions, security and recovery.', icon: CheckCircle2 },
        { phase: '05', title: 'Deploy', description: 'Install, commission and hand over.', icon: Server },
        { phase: '06', title: 'Support', description: 'Monitor, maintain and improve.', icon: RefreshCw },
      ]),
    ]),
    section('configuration-testing', 'F', 'Testing', 'Configuration and testing', [
      p(`Testing should cover normal operation, failure conditions and the procedures operators will use. A demonstration of a live camera view is not an acceptance test.`),
      checklist('Acceptance testing checklist', [
        'Device registration and health reporting.',
        'Camera, sensor and alarm event delivery.',
        'User roles and client separation.',
        'Alert routing and escalation.',
        'Video playback and evidence export where supported.',
        'Backup, restore and failover behaviour.',
        'Performance under expected load.',
      ], 'Acceptance criteria should be agreed before deployment and recorded with the results.'),
    ]),
    section('training', 'G', 'Training', 'Operator and administrator training', [
      p(`Training should be role-based. Operators need event handling and video review; administrators need user, device and configuration management; supervisors need escalation and reporting.`),
      bullets([
        'Hands-on training with realistic scenarios.',
        'Written procedures for common and urgent events.',
        'Practice of fallback channels when systems are unavailable.',
        'Administrator training for user and device changes.',
        'Refresher training after major changes.',
        'A clear support contact and escalation path.',
      ]),
    ]),
    section('support-maintenance', 'H', 'Support', 'Technical support and maintenance', [
      p(`Ongoing support keeps the platform reliable. It includes monitoring, incident response, firmware and software updates, device maintenance and spare management.`),
      cards([
        { title: 'Remote support', description: 'Diagnose and resolve issues without a site visit where possible.', icon: Globe },
        { title: 'Preventive maintenance', description: 'Check devices, storage, backups and configurations.', icon: Wrench },
        { title: 'Spares', description: 'Hold critical replacement equipment.', icon: Package },
        { title: 'Updates', description: 'Plan and test software and firmware changes.', icon: RefreshCw },
      ]),
    ]),
    section('performance-reviews', 'I', 'Review', 'Operational performance reviews', [
      p(`A service should be reviewed against agreed measures. The measures should reflect the client’s operational goals, not only platform uptime.`),
      cards([
        { title: 'Availability', description: 'Platform, device and camera uptime.', icon: Activity },
        { title: 'Response', description: 'Alert acknowledgement and response times.', icon: Timer },
        { title: 'Incidents', description: 'Volume, type, outcome and repeat issues.', icon: ClipboardList },
        { title: 'Improvement', description: 'Actions completed after reviews.', icon: BarChart3 },
      ]),
    ]),
    section('commercial-models', 'J', 'Commercial', 'Commercial delivery models', [
      p(`Different clients need different commercial structures. The model should match the scope of responsibility, the asset ownership and the client’s budget cycle.`),
      cards([
        { title: 'Project delivery', description: 'One-time design, supply and installation.', icon: Boxes },
        { title: 'Subscription', description: 'Recurring platform, monitoring and support services.', icon: RefreshCw },
        { title: 'Managed service', description: 'End-to-end operational responsibility within an agreed scope.', icon: ShieldCheck },
        { title: 'Hybrid', description: 'Client-owned equipment with managed platform and support.', icon: Building2 },
      ]),
    ]),
    section('project-implementation', 'K', 'Implementation', 'Project implementation', [
      p(`A clear implementation method reduces surprises. The client should know what is being delivered, what is excluded and what is required from their side.`),
      bullets([
        'Written scope and responsibilities.',
        'Site readiness checklist.',
        'Integration and acceptance criteria.',
        'Training and handover plan.',
        'Support and escalation arrangements.',
        'Change control for scope variations.',
      ]),
    ]),
    section('subscription-managed', 'L', 'Managed services', 'Subscription and managed services', [
      p(`Subscription and managed services can make security technology more accessible, especially for clients without technical staff. The scope must be explicit.`),
      p(`A managed service may include hosting, monitoring, maintenance, support and reporting. It should state what is included, what is excluded and how performance is measured.`),
      callout('Define the boundary', 'Monitoring a device is different from guaranteeing a response. Service descriptions should make the responsibility boundary clear to both parties.', 'info'),
    ]),
    section('equipment-leasing', 'M', 'Equipment', 'Equipment leasing and support arrangements', [
      p(`Equipment leasing or hardware-as-a-service can reduce upfront cost and align maintenance with a recurring service. It also requires clear terms for damage, loss, replacement and end-of-term handling.`),
      bullets([
        'Asset ownership and registration.',
        'Maintenance and replacement responsibility.',
        'Fault reporting and response expectations.',
        'Damage, theft and insurance arrangements.',
        'End-of-term return or renewal.',
        'Data removal and device decommissioning.',
      ]),
    ]),
    section('png-applications', 'N', 'PNG context', 'Potential PNG industry applications', [
      p(`The same platform concept can support different sectors, but each has different risks, sites and response models.`),
      cards([
        { title: 'Security companies', description: 'Multi-client monitoring, patrols and reporting.', icon: ShieldCheck },
        { title: 'Mining and industry', description: 'Remote sites, assets, access and environmental monitoring.', icon: Building2 },
        { title: 'Commercial property', description: 'CCTV, alarms, access control and after-hours response.', icon: Building2 },
        { title: 'Logistics and maritime', description: 'Fleet, cargo, vessel and route visibility.', icon: Network },
        { title: 'Construction', description: 'Temporary sites, plant, materials and worker access.', icon: HardDrive },
        { title: 'Government and utilities', description: 'Distributed assets, facilities and public safety.', icon: Globe },
      ], 3),
    ]),
    section('sustainability', 'O', 'Sustainability', 'Long-term sustainability', [
      p(`A security service is sustainable when the technology, people and commercial model continue to work after the initial project.`),
      checklist('Sustainability checklist', [
        'Local skills and knowledge transfer.',
        'Documented procedures and system configuration.',
        'Realistic maintenance and spares budget.',
        'Clear ownership of devices and platform.',
        'Regular service and security reviews.',
        'A roadmap for upgrades and new sites.',
      ], 'Sustainability should be considered during design, not only after handover.'),
    ]),
    section('opportunities', 'P', 'Outlook', 'Technology opportunities', [
      p(`Deployment and service delivery can improve through repeatable processes and better operational feedback.`) ,
      bullets([
        'Standardised site onboarding and acceptance testing.',
        'Service performance dashboards for availability and response.',
        'Remote diagnostics and preventive maintenance planning.',
        'Packaged managed-service options for different client needs.',
        'Phased upgrade paths as sites and requirements grow.',
      ]),
    ]),
    section('conclusion', 'Q', 'Conclusion', 'Implementation turns a platform concept into a service', [
      p(`Deployment, operations and commercial design determine whether a unified security platform delivers lasting value. The technical architecture must be matched by site readiness, training, support and a clear service boundary.`),
      p(`For PNG security companies, a phased and well-documented approach is usually more sustainable than a large, complex rollout that outruns local support capacity.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.1 — Unified Security Surveillance Platform', to: '/articles/unified-security-surveillance-platform-connecting-technologies' },
    { label: 'Topic 2.2 — System Architecture, Connectivity & Data Integration', to: '/articles/system-architecture-connectivity-data-integration' },
    { label: 'Topic 2.4 — Centralised Monitoring & Control Room Operations', to: '/articles/centralised-monitoring-control-room-operations' },
    { label: 'Topic 2.9 — Cloud Infrastructure, Hosting & Scalability', to: '/articles/cloud-infrastructure-hosting-scalability' },
  ],
};

export default topic210;
