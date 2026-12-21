import {
  Activity,
  BarChart3,
  Camera,
  Cpu,
  DownloadCloud,
  Eye,
  Globe,
  HardDrive,
  LayoutDashboard,
  Lock,
  MapPin,
  Network,
  Navigation,
  Plane,
  Plug,
  Radio,
  Search,
  Ship,
  Smartphone,
  Wrench,
  Workflow,
} from 'lucide-react';
import { bullets, callout, cards, checklist, p, section } from './types';
import type { Part2Article } from './types';

const topic22: Part2Article = {
  slug: 'system-architecture-connectivity-data-integration',
  topic: '2.2',
  cardLabel: 'Part 2 · Topic 02',
  cardTitle: 'System Architecture, Connectivity & Data Integration',
  cardSummary:
    'Understanding the architecture that connects devices, communications, applications and information into one unified security environment.',
  title: 'System Architecture, Connectivity & Data Integration',
  subtitle:
    'Understanding the architecture that connects devices, communications, applications and information into one unified security environment.',
  seoTitle: 'System Architecture, Connectivity & Data Integration | WasMan',
  seoDescription:
    'Explore the architecture behind a unified security platform: device, connectivity, integration, data, application and access layers, with practical considerations for Papua New Guinea.',
  visual: {
    label: 'Architecture & integration',
    title: 'From field devices to a coordinated operating view',
    stages: [
      { label: 'Devices', detail: 'Cameras, sensors, trackers and panels', icon: HardDrive },
      { label: 'Connectivity', detail: 'Networks, links and gateways', icon: Network },
      { label: 'Integration', detail: 'APIs, protocols and normalisation', icon: Plug },
      { label: 'Applications', detail: 'Dashboards, alerts and records', icon: LayoutDashboard },
    ],
    connections: [
      { label: 'CCTV', icon: Camera },
      { label: 'GPS', icon: Navigation },
      { label: 'Sensors', icon: Radio },
      { label: 'Access control', icon: Lock },
      { label: 'Vessels', icon: Ship },
      { label: 'Drones', icon: Plane },
    ],
    outputs: ['Role-based views', 'Shared data model', 'Audit-ready records'],
    note: 'Device and protocol support depends on the manufacturer, firmware and available interface. Each integration is confirmed during design and testing.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'Architecture is the structure that makes integration possible', [
      p(`A unified security platform is not created by placing several applications side by side. It depends on an architecture that defines how devices connect, how information moves, how data is stored and how authorised people access it.`),
      p(`This article explains the main architectural layers in practical terms. It is intended for security operators, technical teams and decision-makers who need to understand what sits behind a centralised monitoring environment.`),
      cards([
        { title: 'Connect', description: 'Bring supported devices and systems into a governed environment.', icon: Plug },
        { title: 'Normalise', description: 'Turn different formats into a consistent operational model.', icon: Workflow },
        { title: 'Operate', description: 'Give each role the information and actions it needs.', icon: LayoutDashboard },
      ], 3),
    ]),
    section('why-architecture-matters', 'B', 'Why it matters', 'Good architecture supports reliability, security and growth', [
      p(`Architecture decisions affect more than the first deployment. They influence how easily a platform can add a new site, connect a different camera brand, support another client or recover from a failure.`),
      bullets([
        'Reliability: clear failure boundaries and fallback paths.',
        'Security: controlled access, protected data and auditable actions.',
        'Scalability: repeatable onboarding for clients, sites and devices.',
        'Maintainability: documented interfaces instead of fragile point-to-point links.',
        'Commercial flexibility: the ability to support different service models.',
      ]),
    ]),
    section('disconnected-technologies', 'C', 'The challenge', 'Disconnected technologies create fragile operations', [
      p(`When each technology is integrated directly with every other system, the number of connections grows quickly. A camera may need one link for video, another for events and a third for health status. A vehicle tracker may use a different vendor portal from the control room.`),
      p(`This creates duplicated effort, inconsistent timestamps and gaps in the operational record. It also makes change risky, because a vendor update can affect several undocumented connections.`),
      callout('Architecture before connectors', 'A shared data model and a clear integration layer reduce the number of one-off links. The aim is to integrate once and reuse the result across dashboards, alerts and reports.', 'warning'),
    ]),
    section('managing-sites-clients', 'D', 'Operations', 'Managing technologies across sites and clients', [
      p(`A security company may support several clients, each with different sites, devices and reporting expectations. The architecture needs a consistent way to separate client information while sharing common services.`),
      p(`A multi-tenant model usually separates records, users and configuration by client, while common integration, monitoring and reporting services are operated centrally. The boundary must be enforced in the application and data layer, not only in the interface.`),
      cards([
        { title: 'Client separation', description: 'Keep client records, users and configuration distinct.', icon: Lock },
        { title: 'Site hierarchy', description: 'Organise devices and events by site, zone and area.', icon: MapPin },
        { title: 'Shared services', description: 'Reuse integration, alerting and reporting services.', icon: Network },
        { title: 'Role-based views', description: 'Show each user only the information they need.', icon: LayoutDashboard },
      ]),
    ]),
    section('device-layer', 'E', 'Layer 1', 'Device and hardware layer', [
      p(`This layer includes cameras, sensors, alarm panels, access controllers, GPS trackers, vessel equipment, drones and supporting network hardware. Devices differ in power requirements, connectivity, firmware, storage and the data they expose.`),
      cards([
        { title: 'Selection', description: 'Choose devices for the environment, not only the datasheet.', icon: Search },
        { title: 'Placement', description: 'Mounting, coverage, power and network access affect performance.', icon: MapPin },
        { title: 'Edge capability', description: 'Some devices can buffer, filter or process data locally.', icon: Cpu },
        { title: 'Lifecycle', description: 'Plan firmware, replacement and spare-device handling.', icon: Wrench },
      ]),
    ]),
    section('connectivity-layer', 'F', 'Layer 2', 'Communication and connectivity layer', [
      p(`Connectivity carries data from the field to the platform. A site may use fibre, Ethernet, Wi-Fi, mobile data, radio or satellite. Each option has different cost, latency, bandwidth and availability characteristics.`),
      bullets([
        'Fixed broadband or fibre where available and economically practical.',
        '4G or 5G mobile links for sites without fixed infrastructure.',
        'Satellite links for remote locations with limited terrestrial coverage.',
        'Radio or local networks for short-range sensors and gateways.',
        'Store-and-forward gateways where intermittent connectivity is expected.',
      ]),
      p(`The design should assume that links will fail from time to time. Local buffering, retry logic and clear offline behaviour are part of the architecture, not optional extras.`),
    ]),
    section('integration-layer', 'G', 'Layer 3', 'Integration and API layer', [
      p(`The integration layer translates between the platform and external systems. Common approaches include HTTP APIs, MQTT messaging, ONVIF for supported cameras, RTSP for video streams, SDKs and webhooks.`),
      cards([
        { title: 'HTTP APIs', description: 'Request-response interfaces for supported platform data and actions.', icon: Globe },
        { title: 'MQTT', description: 'Lightweight publish-subscribe messaging for some sensors and gateways.', icon: Radio },
        { title: 'ONVIF', description: 'A common camera interoperability standard where the device supports it.', icon: Camera },
        { title: 'RTSP', description: 'A streaming protocol used by many IP cameras and video encoders.', icon: Activity },
      ]),
      callout('Compatibility is specific', 'A protocol name does not guarantee that every feature is available. Device model, firmware, licensing and vendor cooperation all affect what can be integrated.', 'warning'),
    ]),
    section('data-layer', 'H', 'Layer 4', 'Data processing and storage', [
      p(`Raw device data is rarely ready for an operator. It may need validation, time synchronisation, location enrichment, duplicate removal and conversion into a common event format.`),
      p(`Storage also needs separation. Operational records, event logs, configuration and video references have different retention and access requirements. A practical design documents what is stored where, for how long and who can retrieve it.`),
      bullets([
        'Event and alarm records for operational review.',
        'Asset, site and device configuration data.',
        'Time-series location and telemetry information where needed.',
        'Video references or media storage, depending on the deployment.',
        'Audit logs for user and system actions.',
      ]),
    ]),
    section('reliability-scalability-hosting', 'I', 'Design', 'Reliability, scalability and hosting choices', [
      p(`The architecture must remain dependable as sites, devices and clients are added. Reliability comes from redundancy, clear failure behaviour and tested recovery. Scalability comes from repeatable onboarding and capacity planning.`),
      cards([
        { title: 'Cloud hosting', description: 'Elastic capacity and managed services, with connectivity and cost considerations.', icon: Globe },
        { title: 'On-premises', description: 'Local control and data residency, with power, space and support requirements.', icon: HardDrive },
        { title: 'Hybrid', description: 'Local processing or recording with central coordination.', icon: Network },
        { title: 'Redundancy', description: 'Fallback links, local buffering and recovery procedures.', icon: Activity },
      ]),
      p(`Cloud, on-premises and hybrid models each have trade-offs. The right choice depends on connectivity, data residency, budget and the organisation’s ability to support the environment. Topic 2.9 examines infrastructure in more detail.`),
    ]),
    section('application-layer', 'J', 'Layer 5', 'Application and dashboard layer', [
      p(`The application layer is what users see. It should present information by role rather than exposing every data source to every user. A control room operator, supervisor, client and manager need different views.`),
      cards([
        { title: 'Operational dashboards', description: 'Live alerts, incidents, maps and device status.', icon: LayoutDashboard },
        { title: 'Video views', description: 'Camera groups, live monitoring and playback where supported.', icon: Eye },
        { title: 'Reports', description: 'Incident, response, device health and site summaries.', icon: BarChart3 },
        { title: 'Mobile access', description: 'Field updates and notifications where the platform supports them.', icon: Smartphone },
      ]),
    ]),
    section('user-access', 'K', 'Layer 6', 'User access and security', [
      p(`Access management applies across every layer. Strong authentication, role-based permissions, tenant separation and audit logging protect both the platform and client information.`),
      checklist('Architecture security checklist', [
        'Authentication for every user and administrative interface.',
        'Least-privilege roles scoped to client, site and function.',
        'Encryption for data in transit and at rest where supported.',
        'Network segmentation between devices, servers and users.',
        'Audit logs for configuration, access and evidence handling.',
        'Documented backup and recovery procedures.',
      ], 'Security controls should be tested before client data and production devices are connected.'),
    ]),
    section('png-connectivity', 'L', 'PNG context', 'Connectivity challenges in Papua New Guinea', [
      p(`PNG operations often combine urban sites with remote locations, islands, mine sites and road corridors. Fixed connectivity may be unavailable, expensive or unreliable. Power quality and physical security can also affect device uptime.`),
      bullets([
        'Mobile coverage varies significantly between locations.',
        'Satellite links can be useful but introduce latency and cost considerations.',
        'Power interruptions may require local battery or solar backup.',
        'Remote sites may need local storage and delayed synchronisation.',
        'Field support may be limited by distance, weather and road access.',
      ]),
    ]),
    section('communication-technologies', 'M', 'Design options', 'Supporting different communication technologies', [
      p(`A practical architecture supports more than one connectivity method. It does not assume that every site has the same link, and it does not require every device to use the same protocol.`),
      cards([
        { title: 'Hybrid links', description: 'Combine fixed, mobile and satellite connectivity by site.', icon: Network },
        { title: 'Local gateways', description: 'Aggregate sensors and buffer data during outages.', icon: HardDrive },
        { title: 'Compression', description: 'Reduce bandwidth for video and telemetry where appropriate.', icon: DownloadCloud },
        { title: 'Fallback channels', description: 'Use SMS, radio or phone procedures when data links fail.', icon: Radio },
      ]),
    ]),
    section('adaptable-architecture', 'N', 'Design principles', 'Building an adaptable architecture', [
      p(`An adaptable architecture is modular, documented and testable. It separates device concerns from application concerns and avoids hard-coding a single vendor into every part of the platform.`),
      checklist('Architecture design principles', [
        'Define a common data and event model.',
        'Use documented interfaces and version them.',
        'Keep device-specific logic inside adapters or connectors.',
        'Design for intermittent connectivity from the start.',
        'Test failure, recovery and duplicate-event behaviour.',
        'Record architecture decisions and integration limits.',
      ], 'The goal is not to eliminate vendor differences. It is to contain them so they do not spread through the whole platform.'),
    ]),
    section('opportunities', 'O', 'Outlook', 'Technology opportunities', [
      p(`The architecture can evolve as integrations and operating experience grow. Potential directions include:`),
      bullets([
        'More standard APIs and documented connectors to reduce one-off integration work.',
        'Edge processing at sites with limited bandwidth or intermittent connectivity.',
        'Better observability across devices, network links and platform services.',
        'Reusable onboarding templates for new clients, sites and device types.',
        'Stronger data governance as the number of connected sources increases.',
      ]),
    ]),
    section('conclusion', 'P', 'Conclusion', 'Architecture turns separate technologies into an operating environment', [
      p(`A unified security platform depends on a clear architecture. Devices, connectivity, integration, data, applications and access controls must be designed together. When they are, the platform can support new sites and technologies without rebuilding the entire operating model.`),
      p(`For PNG deployments, the architecture should reflect local connectivity, power and support realities. A modular, documented and phased approach is usually more durable than a tightly coupled design that assumes perfect conditions.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.1 — Unified Security Surveillance Platform', to: '/articles/unified-security-surveillance-platform-connecting-technologies' },
    { label: 'Topic 2.3 — Device Management & IoT Communication', to: '/articles/device-management-iot-communication' },
    { label: 'Topic 2.9 — Cloud Infrastructure, Hosting & Scalability', to: '/articles/cloud-infrastructure-hosting-scalability' },
    { label: 'Topic 07 — CCTV & IP Camera Integration', to: '/articles/cctv-ip-camera-integration' },
    { label: 'Topic 08 — Smart Sensors, Alarms & Access Control', to: '/articles/smart-sensors-alarms-access-control' },
  ],
};

export default topic22;
