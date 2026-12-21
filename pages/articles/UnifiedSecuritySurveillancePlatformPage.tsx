import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  Building2,
  Camera,
  Check,
  ClipboardList,
  Cpu,
  Database,
  Eye,
  Factory,
  FileText,
  Globe,
  HardDrive,
  Info,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lock,
  Mail,
  MapPin,
  Network,
  Navigation,
  Plane,
  Plug,
  Radio,
  Route,
  Search,
  Server,
  ShieldCheck,
  Ship,
  Timer,
  Users,
  Warehouse,
  Waves,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import UnifiedPlatformArchitectureIllustration from '../../components/articles/UnifiedPlatformArchitectureIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'introduction', label: 'Introduction to unified security surveillance' },
  { id: 'standalone-to-integrated', label: 'From standalone systems to integrated operations' },
  { id: 'unified-platform-concept', label: 'Understanding the unified platform concept' },
  { id: 'core-components', label: 'Core platform components' },
  { id: 'architecture-overview', label: 'Platform architecture overview' },
  { id: 'multi-client', label: 'Multi-client and multi-location management' },
  { id: 'centralised-operations', label: 'Centralised security operations' },
  { id: 'interoperability', label: 'Interoperability and third-party integration' },
  { id: 'data-reporting', label: 'Data management and operational reporting' },
  { id: 'governance', label: 'Security, privacy and platform governance' },
  { id: 'png-applications', label: 'Applications in Papua New Guinea' },
  { id: 'implementation-strategy', label: 'Implementation strategy' },
  { id: 'conclusion', label: 'Conclusion' },
];

const standaloneLimitations = [
  'Separate logins and vendor portals for GPS, CCTV, alarms, sensors and maritime systems.',
  'Duplicate records for the same site, vehicle, vessel or incident.',
  'Manual correlation between a camera event, a sensor activation and a response team report.',
  'Inconsistent user permissions across different systems and clients.',
  'Limited operational reporting across sites, fleets and technology types.',
  'Dependence on individual operators to remember how each system works.',
];

const integrationValue: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Connect',
    description: 'Bring information from supported devices and systems into one operating environment.',
    icon: Plug,
  },
  {
    title: 'Correlate',
    description: 'Relate events, locations, assets and people so operators can understand context.',
    icon: Network,
  },
  {
    title: 'Act',
    description: 'Support notification, assignment, response tracking and a shared incident record.',
    icon: ShieldCheck,
  },
];

const platformFlow = [
  { title: 'Ingest', detail: 'Receive data and events from connected sources.', icon: Radio },
  { title: 'Normalise', detail: 'Translate different formats into a consistent operational model.', icon: Workflow },
  { title: 'Relate', detail: 'Link events to sites, assets, vehicles, vessels and incidents.', icon: MapPin },
  { title: 'Present', detail: 'Show the right information to the right role.', icon: LayoutDashboard },
  { title: 'Record', detail: 'Keep an operational history for review and reporting.', icon: FileText },
];

const coreComponents: { title: string; description: string; icon: LucideIcon; to: string; linkLabel: string }[] = [
  {
    title: 'GPS and fleet tracking',
    description: 'Vehicle location, movement history, geofences and fleet events where supported.',
    icon: Navigation,
    to: '/articles/gps-fleet-vehicle-tracking',
    linkLabel: 'Topic 04',
  },
  {
    title: 'Boat and vessel tracking',
    description: 'Vessel position, movement and maritime monitoring information where available.',
    icon: Ship,
    to: '/articles/boat-vessel-maritime-tracking',
    linkLabel: 'Topic 05',
  },
  {
    title: 'Coastal surveillance',
    description: 'Coastal and sea monitoring sources that can add context to maritime operations.',
    icon: Waves,
    to: '/articles/coastal-sea-surveillance',
    linkLabel: 'Topic 06',
  },
  {
    title: 'CCTV and IP cameras',
    description: 'Camera feeds, events and health information through supported interfaces.',
    icon: Camera,
    to: '/articles/cctv-ip-camera-integration',
    linkLabel: 'Topic 07',
  },
  {
    title: 'Smart sensors and alarms',
    description: 'Intrusion, environmental and alarm events from connected devices and panels.',
    icon: Radio,
    to: '/articles/smart-sensors-alarms-access-control',
    linkLabel: 'Topic 08',
  },
  {
    title: 'Access control',
    description: 'Door, gate and access events linked to sites, people and incident records.',
    icon: Lock,
    to: '/articles/smart-sensors-alarms-access-control',
    linkLabel: 'Topic 08',
  },
  {
    title: 'Drone surveillance',
    description: 'Aerial observation, available video and mission information where supported.',
    icon: Plane,
    to: '/articles/drone-surveillance-aerial-monitoring',
    linkLabel: 'Topic 09',
  },
  {
    title: 'Incident management',
    description: 'Alert intake, assignment, escalation, response tracking and closure.',
    icon: ClipboardList,
    to: '/articles/real-time-alerts-incident-management',
    linkLabel: 'Topic 10',
  },
  {
    title: 'Centralised dashboards',
    description: 'Role-based operational views across sites, assets, alerts and incidents.',
    icon: LayoutDashboard,
    to: '/connected-solutions/wasman',
    linkLabel: 'WasMan overview',
  },
];

const architectureLayers: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Device and hardware layer',
    description: 'Cameras, sensors, alarm panels, trackers, access controllers, drones and other field equipment.',
    icon: HardDrive,
  },
  {
    title: 'Communication and connectivity layer',
    description: 'Networks, links, gateways and message transport that carry data from the field.',
    icon: Network,
  },
  {
    title: 'Integration and API layer',
    description: 'Connectors, protocols, APIs and SDKs that allow systems to exchange information.',
    icon: Plug,
  },
  {
    title: 'Data processing layer',
    description: 'Normalisation, rules, event correlation, alert generation and operational logic.',
    icon: Cpu,
  },
  {
    title: 'Database and storage layer',
    description: 'Operational records, media references, configuration and retention controls.',
    icon: Database,
  },
  {
    title: 'Application and dashboard layer',
    description: 'Operator views, client access, mobile workflows, maps, alerts and reports.',
    icon: LayoutDashboard,
  },
  {
    title: 'Security and access management layer',
    description: 'Authentication, authorisation, audit logging, tenant isolation and platform governance.',
    icon: ShieldCheck,
  },
];

const tenantHierarchy = [
  { level: 'Platform operator', detail: 'Manages the platform, tenants, integrations and service levels.', icon: Server },
  { level: 'Client account', detail: 'Represents a security customer or business unit with its own users and data scope.', icon: Building2 },
  { level: 'Site or location', detail: 'Groups devices, assets and operational rules for a specific property or area.', icon: MapPin },
  { level: 'Device or asset', detail: 'Cameras, sensors, trackers, panels, vessels, vehicles and drones.', icon: Camera },
  { level: 'User and role', detail: 'Defines what a person can view, action or administer.', icon: Users },
];

const roleViews: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Control room operator',
    description: 'Live alerts, incident queue, camera views and response actions for the current shift.',
    icon: Bell,
  },
  {
    title: 'Supervisor',
    description: 'Open incidents, escalations, response progress, team workload and operational exceptions.',
    icon: Eye,
  },
  {
    title: 'Client user',
    description: 'Relevant sites, incidents, reports and status information scoped to their account.',
    icon: Building2,
  },
  {
    title: 'Management',
    description: 'Trends, response performance, device health and cross-site reporting where authorised.',
    icon: BarChart3,
  },
];

const protocols: { name: string; description: string; icon: LucideIcon }[] = [
  {
    name: 'ONVIF',
    description: 'A common standard for IP camera discovery, configuration and control where supported.',
    icon: Camera,
  },
  {
    name: 'RTSP',
    description: 'A streaming protocol often used to retrieve live video from IP cameras and encoders.',
    icon: Activity,
  },
  {
    name: 'MQTT',
    description: 'A lightweight messaging pattern used by some sensors, gateways and telemetry systems.',
    icon: Radio,
  },
  {
    name: 'REST APIs',
    description: 'HTTP-based interfaces for exchanging data with supported platforms and services.',
    icon: Plug,
  },
  {
    name: 'GPS protocols',
    description: 'Device and vendor protocols used to report position, movement and telemetry.',
    icon: Navigation,
  },
  {
    name: 'SDKs and webhooks',
    description: 'Vendor software libraries or event callbacks where the manufacturer provides them.',
    icon: Workflow,
  },
];

const reportingOutcomes: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Operational visibility',
    description: 'Open incidents, device status, fleet activity and site activity in one view.',
    icon: Eye,
  },
  {
    title: 'Response performance',
    description: 'Acknowledgement, assignment and closure patterns across teams and sites.',
    icon: Timer,
  },
  {
    title: 'Device health',
    description: 'Offline cameras, sensors or trackers that may need maintenance attention.',
    icon: Activity,
  },
  {
    title: 'Client reporting',
    description: 'Consistent summaries of activity, incidents and outcomes for each account.',
    icon: FileText,
  },
];

const governanceControls: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Authentication',
    description: 'Strong sign-in controls, including multi-factor authentication where supported.',
    icon: KeyRound,
  },
  {
    title: 'Role-based access',
    description: 'Permissions based on role, client, site and operational need.',
    icon: Users,
  },
  {
    title: 'Encryption',
    description: 'Protection of data in transit and at rest where the platform and devices support it.',
    icon: Lock,
  },
  {
    title: 'Audit logging',
    description: 'A record of significant user and system actions for review.',
    icon: FileText,
  },
  {
    title: 'Tenant isolation',
    description: 'Separation of client data, users and operational views.',
    icon: Layers,
  },
  {
    title: 'Data protection',
    description: 'Retention, access review and responsible handling of operational information.',
    icon: ShieldCheck,
  },
];

const pngApplications: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Private security companies',
    description: 'Coordinate guards, patrols, client sites and monitoring services from a shared operational view.',
    icon: ShieldCheck,
  },
  {
    title: 'Mining and petroleum operators',
    description: 'Bring dispersed sites, access roads, assets and response teams into a consistent monitoring model.',
    icon: Factory,
  },
  {
    title: 'Commercial properties',
    description: 'Connect cameras, alarms, access control and incident records across buildings and tenants.',
    icon: Building2,
  },
  {
    title: 'Construction projects',
    description: 'Adapt monitoring as sites change, with device groups, temporary assets and incident reporting.',
    icon: Warehouse,
  },
  {
    title: 'Transport and logistics',
    description: 'Combine fleet tracking, site security and incident response across routes and depots.',
    icon: Route,
  },
  {
    title: 'Maritime operators',
    description: 'Bring vessel tracking, coastal information and port or wharf security into one context.',
    icon: Ship,
  },
  {
    title: 'Government facilities',
    description: 'Support role-based access, auditability and coordinated monitoring across locations.',
    icon: Globe,
  },
  {
    title: 'Remote infrastructure',
    description: 'Monitor difficult-to-reach assets with fallback procedures for limited connectivity.',
    icon: Radio,
  },
];

const implementationPhases: { phase: string; title: string; description: string; icon: LucideIcon }[] = [
  {
    phase: 'Phase 1',
    title: 'Platform foundation and user management',
    description: 'Define tenants, sites, users, roles, data ownership and the initial operating model.',
    icon: KeyRound,
  },
  {
    phase: 'Phase 2',
    title: 'GPS and device integration',
    description: 'Connect supported trackers and establish location, movement and geofence data flows.',
    icon: Navigation,
  },
  {
    phase: 'Phase 3',
    title: 'CCTV and video integration',
    description: 'Add supported cameras and video sources, then confirm access, playback and health visibility.',
    icon: Camera,
  },
  {
    phase: 'Phase 4',
    title: 'Sensors, alarms and access control',
    description: 'Bring supported sensor, alarm and access events into the operational workflow.',
    icon: Radio,
  },
  {
    phase: 'Phase 5',
    title: 'Drone and maritime integrations',
    description: 'Extend the platform to supported aerial and vessel information where requirements justify it.',
    icon: Plane,
  },
  {
    phase: 'Phase 6',
    title: 'Incident management and operational analytics',
    description: 'Mature response workflows, reporting, dashboards and continuous improvement.',
    icon: BarChart3,
  },
];

const relatedReading = [
  { label: 'Topic 01 — Introducing a Unified Security & Surveillance Platform', to: '/articles/introducing-unified-security-surveillance-platform' },
  { label: 'Topic 02 — The Problem of Fragmented Security Systems', to: '/articles/the-problem-of-fragmented-security-systems' },
  { label: 'Topic 03 — Unified Security Operations', to: '/articles/unified-security-operations' },
  { label: 'Topic 07 — CCTV & IP Camera Integration', to: '/articles/cctv-ip-camera-integration' },
  { label: 'Topic 08 — Smart Sensors, Alarms & Access Control', to: '/articles/smart-sensors-alarms-access-control' },
  { label: 'Topic 10 — Real-Time Alerts & Incident Management', to: '/articles/real-time-alerts-incident-management' },
];

const Checklist: React.FC<{
  title: string;
  icon: LucideIcon;
  items: string[];
  note: string;
}> = ({ title, icon: Icon, items, note }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
    <div className="mb-3 flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
        <Icon className="h-4 w-4" />
      </span>
      <h3 className="text-base font-bold text-gray-900 dark:text-white">{title}</h3>
    </div>
    <ul className="grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
    <p className="mt-4 text-xs leading-relaxed text-gray-500 dark:text-slate-400">{note}</p>
  </div>
);

const ArticleSection: React.FC<{
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}> = ({ id, number, eyebrow, title, children }) => (
  <section id={id} className="scroll-mt-28 border-b border-gray-100 py-10 first:pt-0 last:border-0 dark:border-white/10">
    <div className="mb-3 flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1e6bb8]/10 text-xs font-extrabold text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
        {number}
      </span>
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1e6bb8] dark:text-sky-300">{eyebrow}</p>
    </div>
    <h2 className="font-montserrat text-2xl font-bold leading-tight text-gray-900 dark:text-white md:text-3xl">{title}</h2>
    <div className="mt-5 space-y-5 text-base leading-relaxed text-gray-600 dark:text-slate-300">{children}</div>
  </section>
);

const UnifiedSecuritySurveillancePlatformPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 2 — Connecting the technologies"
    topicLabel="Part 2 · Topic 01"
    title="Unified Security Surveillance Platform – Connecting the Technologies"
    subtitle="Understanding how multiple security technologies can be integrated into one centralised monitoring and management environment."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<UnifiedPlatformArchitectureIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/real-time-alerts-incident-management"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 10
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Real-Time Alerts &amp; Incident Management
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How connected monitoring, intelligent notifications and coordinated incident management can improve security response and
            accountability.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/system-architecture-connectivity-data-integration"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Next · Topic 2.2
            </span>
            <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            System Architecture, Connectivity &amp; Data Integration
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            Understanding the architecture that connects devices, communications, applications and information into one unified security
            environment.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read Topic 2.2 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'Unified Security Surveillance Platform – Connecting the Technologies | WasMan',
      description:
        'Understand how GPS, CCTV, sensors, alarms, access control, maritime and drone technologies can be integrated into one centralised security monitoring and management environment in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/unified-security-surveillance-platform-connecting-technologies',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Unified Security Surveillance Platform – Connecting the Technologies',
        description:
          'Understand how GPS, CCTV, sensors, alarms, access control, maritime and drone technologies can be integrated into one centralised security monitoring and management environment in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/unified-security-surveillance-platform-connecting-technologies',
        about: ['Unified security platform', 'Systems integration', 'Security architecture', 'Centralised monitoring', 'Papua New Guinea'],
        articleSection: 'Part 2 — Connecting the technologies',
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'WasMan Product Knowledge',
        },
      },
    }}
  >
    <ArticleSection
      id="introduction"
      number="A"
      eyebrow="Introduction"
      title="A unified platform is an operating environment, not another device"
    >
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          The value of a unified platform comes from connecting information, not from replacing every system with one product.
        </p>
      </div>
      <p>
        Security operations often depend on several technologies: GPS trackers, CCTV cameras, alarm panels, sensors, access control,
        vessel monitoring and, increasingly, drones. Each technology can be useful on its own. The difficulty appears when they operate
        as separate islands.
      </p>
      <p>
        A unified security surveillance platform is a centralised environment that brings supported information from those systems
        together. It provides a shared place to view events, understand location and asset context, coordinate a response and keep an
        operational record.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {integrationValue.map((value) => {
          const ValueIcon = value.icon;
          return (
            <div key={value.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:text-sky-300">
                <ValueIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{value.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{value.description}</p>
            </div>
          );
        })}
      </div>
      <p>
        This article describes the platform concept and the integration opportunity. It does not claim that every technology,
        manufacturer or protocol is already supported. Capability is confirmed during solution design and testing.
      </p>
    </ArticleSection>

    <ArticleSection
      id="standalone-to-integrated"
      number="B"
      eyebrow="The problem"
      title="Standalone systems create operational friction"
    >
      <p>
        Operating GPS, CCTV, alarms, sensors, vessel monitoring and drone surveillance independently can work for a small operation. As
        the number of sites, clients and devices grows, the gaps between systems become harder to manage.
      </p>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Common limitations</h3>
        </div>
        <ul className="space-y-2">
          {standaloneLimitations.map((limitation) => (
            <li key={limitation} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>{limitation}</span>
            </li>
          ))}
        </ul>
      </div>
      <p>
        Consider a simple example. A gate alarm activates, a nearby camera records movement, a vehicle tracker shows a unit leaving the
        area and a guard reports the event by radio. In separate systems, those facts are difficult to connect quickly. In a unified
        environment, they can be related to the same site, time and incident.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Workflow className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">The integration objective</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Reduce the effort required to find, understand and act on information that already exists across different systems. The source
          systems can remain in place; the platform provides a shared operational layer where supported.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="unified-platform-concept"
      number="C"
      eyebrow="The concept"
      title="Different technologies contribute to one operational picture"
    >
      <p>
        A unified platform does not need to own every device or replace every vendor application. It needs to receive useful information,
        normalise it and present it in a consistent way. That can include location, events, video references, device status and incident
        records.
      </p>
      <div className="grid gap-3 sm:grid-cols-5">
        {platformFlow.map(({ title, detail, icon: Icon }) => (
          <div key={title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
              <Icon className="h-5 w-5" />
            </span>
            <p className="text-sm font-bold text-gray-900 dark:text-white">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{detail}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Shared operational context</h3>
          </div>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            Sites, assets, vehicles, vessels, users and incidents provide the common language that links different technologies.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <Server className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Source systems remain distinct</h3>
          </div>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            Integration does not require every system to be replaced. It requires agreed data access and clear ownership.
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Concept, not a capability claim</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          The platform concept describes an intended operating model. Not every data type, device or third-party system is available
          today. Each integration is assessed against the manufacturer, interface, data ownership and operational requirement.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="core-components"
      number="D"
      eyebrow="Capability areas"
      title="Core components of the platform"
    >
      <p>
        The platform concept brings together several capability areas. Each can be adopted in phases, depending on the operation and the
        systems already in place.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coreComponents.map((component) => {
          const ComponentIcon = component.icon;
          return (
            <Link
              key={component.title}
              to={component.to}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <ComponentIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
                {component.title}
              </h3>
              <p className="mb-4 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">{component.description}</p>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
                {component.linkLabel} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </div>
      <p>
        The components are more useful together than apart. A camera event can be linked to a site, a sensor can create an incident, a
        vehicle can be assigned to a response, and the resulting record can be reviewed later.
      </p>
    </ArticleSection>

    <ArticleSection
      id="architecture-overview"
      number="E"
      eyebrow="Architecture"
      title="The platform can be understood in layers"
    >
      <p>
        A layered view helps separate concerns. Devices collect information, connectivity transports it, integration translates it, data
        processing gives it meaning, storage preserves it, and applications present it. Security and access management apply across every
        layer.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {architectureLayers.map((layer, index) => {
          const LayerIcon = layer.icon;
          return (
            <article key={layer.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                  <LayerIcon className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-gray-300 dark:text-slate-600">0{index + 1}</span>
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{layer.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{layer.description}</p>
            </article>
          );
        })}
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Security is cross-cutting</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Authentication, permissions, audit logging and data protection should not be treated as an afterthought. They apply to every
          layer, from device onboarding to reporting and support access.
        </p>
      </div>
      <p>
        Deployment can be cloud, on-premises or hybrid, depending on connectivity, data residency, client requirements and the systems
        involved. The architecture should be agreed before integrations are built.
      </p>
    </ArticleSection>

    <ArticleSection
      id="multi-client"
      number="F"
      eyebrow="Operating model"
      title="Multi-client and multi-location management"
    >
      <p>
        A security company may serve several clients, each with its own sites, devices, users and reporting expectations. The platform
        needs a clear structure so information does not leak between accounts and operators only see what they are authorised to see.
      </p>
      <div className="space-y-2">
        {tenantHierarchy.map(({ level, detail, icon: Icon }, index) => (
          <div key={level} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
              <Icon className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                {index + 1}. {level}
              </p>
              <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">{detail}</p>
            </div>
          </div>
        ))}
      </div>
      <Checklist
        title="Multi-client design considerations"
        icon={Users}
        items={[
          'A consistent naming structure for clients, sites, devices and users.',
          'Clear data ownership and responsibility for each client account.',
          'Role and permission rules that follow operational need.',
          'Separate reporting and escalation paths where required.',
          'Device onboarding and offboarding procedures.',
          'Support access that is logged and time-bound where possible.',
        ]}
        note="Tenant isolation and access rules should be tested before client data is loaded. Commercial and privacy obligations should be agreed in writing."
      />
    </ArticleSection>

    <ArticleSection
      id="centralised-operations"
      number="G"
      eyebrow="Operations"
      title="Centralised operations means the right view for each role"
    >
      <p>
        A unified dashboard is not one screen that shows everything to everyone. It is a set of role-based views that give each user the
        information they need without exposing data they should not see.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {roleViews.map((role) => {
          const RoleIcon = role.icon;
          return (
            <article key={role.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <RoleIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{role.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{role.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        Centralised operations also depend on clear procedures. A shared view helps, but response still depends on people knowing what to
        do, who owns the next action and when to escalate.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The centralised operations proposition</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “The right information, for the right role, at the moment it is needed.”
            </p>
          </div>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="interoperability"
      number="H"
      eyebrow="Interoperability"
      title="Compatibility depends on the device, protocol and manufacturer"
    >
      <p>
        Interoperability is the practical work of getting different systems to exchange useful information. Common methods include
        ONVIF, RTSP, MQTT, APIs, SDKs and vendor-specific protocols. Support varies by device, firmware, licence and manufacturer.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {protocols.map((protocol) => {
          const ProtocolIcon = protocol.icon;
          return (
            <article key={protocol.name} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <ProtocolIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{protocol.name}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{protocol.description}</p>
            </article>
          );
        })}
      </div>
      <Checklist
        title="Integration assessment questions"
        icon={Search}
        items={[
          'What data or events does the device or system expose?',
          'Which interface, protocol or API is available?',
          'Does the manufacturer require a licence, SDK or partnership?',
          'What firmware versions and device models are supported?',
          'How is authentication and data access managed?',
          'What happens when the connection is unavailable?',
        ]}
        note="A protocol name alone does not guarantee compatibility. The specific device, firmware, configuration and data model must be tested."
      />
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">No blanket compatibility claim</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          ONVIF, RTSP, MQTT, APIs and GPS protocols are examples of integration approaches. They do not mean every device or platform is
          supported. Compatibility is confirmed per device and per deployment.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="data-reporting"
      number="I"
      eyebrow="Data and reporting"
      title="Consolidated information supports better decisions"
    >
      <p>
        A unified platform can consolidate location, events, device status and incident records. The aim is not to collect everything. It
        is to create a reliable operational history that supports decisions and reporting.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {reportingOutcomes.map((outcome) => {
          const OutcomeIcon = outcome.icon;
          return (
            <article key={outcome.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <OutcomeIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{outcome.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{outcome.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        Data quality matters more than dashboard volume. Consistent timestamps, site names, device identifiers and incident categories
        make reporting useful. Without that discipline, a unified dashboard can simply display the same confusion in one place.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Database className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Data governance questions</p>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            'Who owns each data set?',
            'How long should records and media be retained?',
            'Which users can view or export information?',
            'How are corrections and deletions handled?',
            'What reporting does each client expect?',
            'How is data quality monitored over time?',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-gray-600 dark:text-slate-300">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {item}
            </li>
          ))}
        </ul>
      </div>
    </ArticleSection>

    <ArticleSection
      id="governance"
      number="J"
      eyebrow="Governance"
      title="Security, privacy and platform governance"
    >
      <p>
        A platform that connects multiple clients and technologies holds sensitive operational information. Security and governance must
        be designed into the platform, not added after deployment.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {governanceControls.map((control) => {
          const ControlIcon = control.icon;
          return (
            <article key={control.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                <ControlIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{control.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{control.description}</p>
            </article>
          );
        })}
      </div>
      <Checklist
        title="Platform governance checklist"
        icon={ShieldCheck}
        items={[
          'Role definitions and access reviews.',
          'Strong authentication for privileged accounts.',
          'Tenant isolation testing before onboarding clients.',
          'Audit logs for significant actions and support access.',
          'Retention and deletion rules for records and media.',
          'A documented response plan for security incidents.',
        ]}
        note="Privacy and data protection obligations depend on the client, the data and the jurisdiction. Legal advice should be obtained for specific deployments."
      />
      <p>
        Governance also includes the commercial and operational side: service levels, support responsibilities, data ownership, change
        control and exit arrangements. These should be agreed before integration work begins.
      </p>
    </ArticleSection>

    <ArticleSection
      id="png-applications"
      number="K"
      eyebrow="PNG industry context"
      title="Applications in Papua New Guinea"
    >
      <p>
        The examples below are potential application areas. They are not claims about the current systems or experiences of every PNG
        organisation. Each operation will have different sites, infrastructure, connectivity and security requirements.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {pngApplications.map((application) => {
          const ApplicationIcon = application.icon;
          return (
            <article key={application.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <ApplicationIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{application.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{application.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        PNG conditions shape what is practical. Terrain, weather, mobile coverage, internet reliability, power and distance between sites
        can affect device connectivity and response times. A phased approach and realistic fallback procedures are usually more useful
        than a large single deployment.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1e6bb8] dark:text-sky-300">Industry context</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “Integration is most valuable where dispersed operations need a consistent view without abandoning the systems already in use.”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
          This is general industry context, not a statement about every PNG security company.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="implementation-strategy"
      number="L"
      eyebrow="Implementation"
      title="A phased implementation reduces risk"
    >
      <p>
        A unified platform is best introduced in phases. Each phase should deliver a usable capability, prove the integration approach
        and prepare the next step. The phases below are a planning model, not a rigid sequence.
      </p>
      <div className="space-y-3">
        {implementationPhases.map(({ phase, title, description, icon: Icon }) => (
          <div key={phase} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">{phase}</p>
              <p className="text-sm font-bold text-gray-900 dark:text-white">{title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{description}</p>
            </div>
          </div>
        ))}
      </div>
      <Checklist
        title="Implementation principles"
        icon={Route}
        items={[
          'Start with a defined operational problem, not a product list.',
          'Confirm device and protocol compatibility before committing.',
          'Pilot with a representative site or client.',
          'Define data ownership, access and retention early.',
          'Train users on the new process, not only the software.',
          'Review performance and adjust the next phase.',
        ]}
        note="Phases can overlap or change order. The important point is to test assumptions before expanding scope."
      />
      <p>
        A phased approach also makes budgeting and change management easier. It gives the operation time to adapt procedures, train staff
        and measure whether the platform is delivering the intended outcome.
      </p>
    </ArticleSection>

    <ArticleSection
      id="conclusion"
      number="M"
      eyebrow="Conclusion"
      title="Integrated operations are a long-term capability, not a one-off installation"
    >
      <p>
        A unified security surveillance platform is an opportunity to connect the technologies a security operation already uses, or
        plans to use, into a more coherent operating environment. The goal is not to replace every system. It is to make information
        easier to find, understand and act on.
      </p>
      <p>
        For PNG security companies, the practical path is to start with a clear operational need, confirm what each device and system can
        actually provide, and build in phases. Data ownership, access control and response procedures should be agreed before
        integrations expand.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Capability status</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          This article presents the unified platform as a technology concept and development opportunity associated with the WasMan
          knowledge series. It does not confirm that all described integrations, devices, protocols or third-party services are currently
          operational, certified or available. Capability status is confirmed during solution design.
        </p>
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">LinkedIn engagement question</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “Which security technologies in your operation would deliver more value if they shared one operational view?”
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          We invite security companies, industrial operators and technology partners to share their experience.
        </p>
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-sm font-semibold text-[#0b3a6f] dark:text-sky-100">For enquiries:</p>
        <a
          href="mailto:wokman@dspng.tech"
          className="mt-1 inline-flex items-center gap-2 text-lg font-extrabold text-[#1e6bb8] transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          <Mail className="h-5 w-5" /> wokman@dspng.tech
        </a>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Contact Deeps Systems to discuss a platform architecture review, demonstration or pilot project.
        </p>
        <Link
          to="/contact"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1e6bb8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0b3a6f]"
        >
          Contact Deeps Systems <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Related reading</p>
        <ul className="space-y-2">
          {relatedReading.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-[#1e6bb8] dark:text-slate-300 dark:hover:text-sky-300"
              >
                <ArrowRight className="h-3.5 w-3.5 text-[#1e6bb8] dark:text-sky-300" /> {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        {['Security companies', 'Mining and industrial operators', 'Commercial properties', 'Maritime operators', 'Technology partners'].map(
          (tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 dark:bg-white/5 dark:text-slate-300"
            >
              <Check className="h-3.5 w-3.5 text-emerald-500" /> {tag}
            </span>
          ),
        )}
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        {[
          '#WasMan',
          '#UnifiedSecurity',
          '#SecurityPlatform',
          '#SystemsIntegration',
          '#SecurityTechnology',
          '#CentralisedMonitoring',
          '#Interoperability',
          '#SecurityArchitecture',
          '#PapuaNewGuinea',
          '#PNGTechnology',
          '#DigitalTransformation',
        ].map((hashtag) => (
          <span
            key={hashtag}
            className="rounded-full bg-[#1e6bb8]/10 px-3 py-1.5 text-xs font-semibold text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300"
          >
            {hashtag}
          </span>
        ))}
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-2 flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Next in Part 2</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-gray-900 dark:text-white">
          System Architecture, Connectivity &amp; Data Integration
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Continue to Topic 2.2 to examine the device, connectivity, integration, data, application and access layers that connect a
          unified security platform.
        </p>
        <Link
          to="/articles/system-architecture-connectivity-data-integration"
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          Read Topic 2.2 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default UnifiedSecuritySurveillancePlatformPage;
