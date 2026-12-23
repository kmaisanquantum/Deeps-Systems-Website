import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Database,
  Eye,
  Factory,
  FileText,
  Info,
  Layers,
  ListChecks,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Network,
  Plane,
  Radio,
  Route,
  Search,
  ShieldAlert,
  ShieldCheck,
  Ship,
  Smartphone,
  Timer,
  UserCheck,
  Users,
  Warehouse,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import RealTimeAlertsIllustration from '../../components/articles/RealTimeAlertsIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'traditional-challenges', label: 'Challenges of traditional incident management' },
  { id: 'alert-management', label: 'Real-time alert management' },
  { id: 'incident-dashboard', label: 'Centralised incident dashboard' },
  { id: 'assignment-response', label: 'Incident assignment and response' },
  { id: 'technology-integration', label: 'Integration with surveillance technologies' },
  { id: 'notifications', label: 'Notifications and communication' },
  { id: 'incident-records', label: 'Incident records and reporting' },
  { id: 'accountability', label: 'Accountability and audit trails' },
  { id: 'png-applications', label: 'Practical PNG applications' },
  { id: 'future', label: 'The future of incident management' },
  { id: 'conclusion', label: 'Conclusion and opportunities' },
];

const traditionalChallenges = [
  'Delayed incident reporting after the event has already developed.',
  'Manual phone calls, messages and paper notes that are easy to miss.',
  'Fragmented monitoring systems with no shared operational picture.',
  'Poor incident visibility for supervisors and clients.',
  'Limited coordination between control rooms, patrols and response teams.',
  'Incomplete incident records that are difficult to review or report.',
];

const challengeConsequences: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Slower response',
    description: 'Time is lost while information is passed between people and systems.',
    icon: Timer,
  },
  {
    title: 'Unclear ownership',
    description: 'Without an assigned owner, an incident can sit between teams.',
    icon: Users,
  },
  {
    title: 'Weak evidence',
    description: 'Missing timestamps, notes or attachments make later review harder.',
    icon: FileText,
  },
  {
    title: 'Limited oversight',
    description: 'Supervisors may not know what is open, overdue or awaiting action.',
    icon: Eye,
  },
];

const alertSources: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'GPS tracking alerts',
    description: 'Geofence entry or exit, unusual movement, speed events and vehicle status where supported.',
    icon: Navigation,
  },
  {
    title: 'CCTV-related events',
    description: 'Motion, camera health, video analytics and operator-triggered events where available.',
    icon: Camera,
  },
  {
    title: 'Intrusion detection',
    description: 'Perimeter, motion and intrusion sensor events from connected systems.',
    icon: ShieldAlert,
  },
  {
    title: 'Smart sensors',
    description: 'Door, window, environmental and device status events where interfaces exist.',
    icon: Radio,
  },
  {
    title: 'Alarm activations',
    description: 'Alarm panel and zone activations passed through supported integrations.',
    icon: Bell,
  },
  {
    title: 'Vehicle and vessel events',
    description: 'Movement, route, geofence and monitoring events from tracked assets.',
    icon: Ship,
  },
  {
    title: 'Environmental alerts',
    description: 'Smoke, temperature, water or other monitored conditions where sensors support them.',
    icon: Activity,
  },
  {
    title: 'Operator reports',
    description: 'Manual incidents created by control room staff, supervisors or field teams.',
    icon: ClipboardList,
  },
];

const dashboardFeatures: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Incident list',
    description: 'A shared queue of open, acknowledged and closed incidents.',
    icon: ListChecks,
  },
  {
    title: 'Categories',
    description: 'Grouping by type such as alarm, camera, vehicle, vessel or sensor event.',
    icon: Layers,
  },
  {
    title: 'Priority levels',
    description: 'A consistent way to separate urgent events from routine notifications.',
    icon: AlertTriangle,
  },
  {
    title: 'Location information',
    description: 'Site, zone, route or geographic context for each incident.',
    icon: MapPin,
  },
  {
    title: 'Event timestamps',
    description: 'A clear record of when an event occurred and when it was actioned.',
    icon: Clock,
  },
  {
    title: 'Incident status',
    description: 'Current state such as new, acknowledged, assigned, responding or closed.',
    icon: Activity,
  },
  {
    title: 'Assigned personnel',
    description: 'The operator, supervisor or response team responsible for action.',
    icon: UserCheck,
  },
  {
    title: 'Response progress',
    description: 'A visible history of updates, actions and outstanding tasks.',
    icon: Route,
  },
];

const integrationAreas: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'CCTV and IP cameras',
    description: 'Camera events and available video can add context to an incident record.',
    icon: Camera,
  },
  {
    title: 'GPS fleet tracking',
    description: 'Vehicle location and movement can support dispatch and response decisions.',
    icon: Navigation,
  },
  {
    title: 'Boat and vessel tracking',
    description: 'Maritime position and movement information can support coastal response coordination.',
    icon: Ship,
  },
  {
    title: 'Coastal surveillance',
    description: 'Coastal monitoring information can add context to maritime incidents where available.',
    icon: Radio,
  },
  {
    title: 'Smart sensors',
    description: 'Sensor events can create or update incidents based on agreed rules.',
    icon: Activity,
  },
  {
    title: 'Access control',
    description: 'Door, gate and access events can be linked to site incidents and records.',
    icon: Lock,
  },
  {
    title: 'Drone surveillance',
    description: 'Aerial observations and available footage can support verification and response.',
    icon: Plane,
  },
  {
    title: 'GIS and location mapping',
    description: 'Sites, routes, assets and incidents can be viewed in geographic context.',
    icon: MapPin,
  },
];

const notificationChannels: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'In-platform notifications',
    description: 'Alerts inside the monitoring dashboard for operators who are already signed in.',
    icon: Bell,
  },
  {
    title: 'Email',
    description: 'A recordable channel for summaries, reports and less urgent notifications.',
    icon: Mail,
  },
  {
    title: 'SMS',
    description: 'A direct channel for urgent alerts where mobile coverage and agreements support it.',
    icon: MessageSquare,
  },
  {
    title: 'Mobile push',
    description: 'App notifications for response teams and supervisors on the move.',
    icon: Smartphone,
  },
];

const recordItems = [
  'Incident reference, category and priority.',
  'Date, time and location of the event.',
  'Source system or person who reported it.',
  'Actions taken, assigned personnel and status changes.',
  'Available images, video, documents or notes.',
  'Outcome, closure reason and follow-up actions.',
];

const accountabilityItems = [
  'Who acknowledged the incident and when.',
  'Who assigned it and to which team or person.',
  'Every status change and escalation.',
  'Which evidence or video was viewed or attached.',
  'When the incident was closed and by whom.',
  'What follow-up action remains outstanding.',
];

const pngApplications: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Security companies',
    description: 'Control rooms can coordinate guards, patrols and client sites from a shared incident queue.',
    icon: ShieldCheck,
  },
  {
    title: 'Mining and industrial sites',
    description: 'Dispersed assets and access points can generate incidents that need clear ownership and escalation.',
    icon: Factory,
  },
  {
    title: 'Ports, wharves and logistics',
    description: 'Vehicle, vessel and gate events can be coordinated with response teams and site operators.',
    icon: Ship,
  },
  {
    title: 'Warehouses and commercial properties',
    description: 'Alarm, camera and access events can be verified and assigned without losing the operational history.',
    icon: Warehouse,
  },
  {
    title: 'Remote infrastructure',
    description: 'Sites with limited connectivity need clear escalation and fallback procedures when systems are unavailable.',
    icon: Radio,
  },
  {
    title: 'Construction and large projects',
    description: 'Changing sites and multiple contractors benefit from consistent incident categories and records.',
    icon: Building2,
  },
];

const futureOpportunities: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Event correlation',
    description: 'Related alerts from cameras, sensors and tracking systems could be grouped into one incident.',
    icon: Network,
  },
  {
    title: 'Assisted triage',
    description: 'Rules or analytics could help prioritise events, subject to testing and operational approval.',
    icon: Search,
  },
  {
    title: 'Mobile response workflows',
    description: 'Field teams could receive, update and close assignments from a mobile device.',
    icon: Smartphone,
  },
  {
    title: 'Deeper reporting',
    description: 'Response times, recurring causes and outcomes could be reviewed across sites and clients.',
    icon: Database,
  },
];

const relatedReading = [
  { label: 'Topic 05 — Boat, Vessel & Maritime Tracking', to: '/articles/boat-vessel-maritime-tracking' },
  { label: 'Topic 06 — Coastal & Sea Surveillance', to: '/articles/coastal-sea-surveillance' },
  { label: 'Topic 07 — CCTV & IP Camera Integration', to: '/articles/cctv-ip-camera-integration' },
  { label: 'Topic 08 — Smart Sensors, Alarms & Access Control', to: '/articles/smart-sensors-alarms-access-control' },
  { label: 'Topic 09 — Drone Surveillance & Aerial Monitoring', to: '/articles/drone-surveillance-aerial-monitoring' },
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

const RealTimeAlertsIncidentManagementPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 10 — Topic 10"
    title="Real-Time Alerts &amp; Incident Management"
    subtitle="How connected monitoring technologies, intelligent notifications and coordinated incident management can improve security response, operational visibility and accountability."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<RealTimeAlertsIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/drone-surveillance-aerial-monitoring"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 09
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Drone Surveillance &amp; Aerial Monitoring
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How aerial surveillance can extend visibility, support remote inspections and improve monitoring across large or difficult
            environments.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/unified-security-surveillance-platform-connecting-technologies"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Part 2 begins · Topic 2.1
            </span>
            <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            Unified Security Surveillance Platform – Connecting the Technologies
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How multiple security technologies can be integrated into one centralised monitoring and management environment.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'Real-Time Alerts & Incident Management | WasMan',
      description:
        'Explore how real-time alerts, centralised incident dashboards, response coordination and incident records can improve security visibility and accountability in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/real-time-alerts-incident-management',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Real-Time Alerts & Incident Management',
        description:
          'Explore how real-time alerts, centralised incident dashboards, response coordination and incident records can improve security visibility and accountability in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/real-time-alerts-incident-management',
        about: ['Real-time alerts', 'Incident management', 'Security operations', 'Response coordination', 'Papua New Guinea'],
        articleSection: 'Part 1 — PNG-specific pain points and marketing angles',
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'WasMan Platform Articles',
        },
      },
    }}
  >
    <ArticleSection
      id="introduction"
      number="A"
      eyebrow="Introduction"
      title="Detection is only the start of an effective response"
    >
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          A security event becomes useful only when the right person knows about it, understands what it means and can act.
        </p>
      </div>
      <p>
        Modern security operations depend on timely information. A camera, sensor, tracker or alarm can detect something, but detection
        alone does not protect a site. The event must be communicated, assessed, assigned and resolved.
      </p>
      <p>
        Real-time alerts and incident management connect those steps. They help an operations team move from “something happened” to
        “who is responding, what have they done and what is the record?”
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-300">
            <Bell className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Detect</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            A connected system or person identifies an event that may need attention.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:text-sky-300">
            <Users className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Notify</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            The right operator or response team receives the alert through an agreed channel.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Respond</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            The incident is assigned, actioned, updated and closed with a record.
          </p>
        </div>
      </div>
      <p>
        This article examines the operational case for real-time alerts and incident management, the challenges of traditional
        processes and the integration opportunities across a unified security platform. It distinguishes existing capabilities from
        proposed integrations and future opportunities.
      </p>
    </ArticleSection>

    <ArticleSection
      id="traditional-challenges"
      number="B"
      eyebrow="The problem"
      title="Traditional incident management breaks down under pressure"
    >
      <p>
        Many security operations still depend on a mixture of phone calls, radio messages, paper logs and separate monitoring systems.
        These methods can work for a small, stable operation. They become harder to sustain when sites, teams and alert sources grow.
      </p>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Common challenges</h3>
        </div>
        <ul className="space-y-2">
          {traditionalChallenges.map((challenge) => (
            <li key={challenge} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>{challenge}</span>
            </li>
          ))}
        </ul>
      </div>
      <p>
        The problem is not that people are careless. It is that information is spread across too many places and depends on manual
        handoffs. When an incident moves between systems or shifts, context is easily lost.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {challengeConsequences.map((consequence) => {
          const ConsequenceIcon = consequence.icon;
          return (
            <article key={consequence.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <ConsequenceIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{consequence.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{consequence.description}</p>
            </article>
          );
        })}
      </div>
    </ArticleSection>

    <ArticleSection
      id="alert-management"
      number="C"
      eyebrow="Alerting"
      title="Real-time alert management brings events into one operational flow"
    >
      <p>
        A monitoring platform can receive alerts from connected systems where an interface exists and has been configured. The aim is
        not to collect every possible notification. It is to surface the events that require attention and give them enough context to
        act.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {alertSources.map((source) => {
          const SourceIcon = source.icon;
          return (
            <article key={source.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <SourceIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{source.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{source.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        Alert volume is a practical risk. Too many low-value notifications can cause operators to miss the important ones. A workable
        design uses clear categories, priorities, deduplication and rules agreed with the operation.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-300">
            <ShieldAlert className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Priority</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Severity, asset criticality and risk should shape the response path.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:text-sky-300">
            <MapPin className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Context</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Site, asset, location and time help an operator understand the event.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Action</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Every alert should lead to a clear next step, not just a notification.
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on alert sources</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Alert availability depends on the device, manufacturer, API, protocol and configuration. Not every camera, sensor, tracker or
          alarm panel exposes every event type. Integration scope is confirmed during solution design.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="incident-dashboard"
      number="D"
      eyebrow="The operating view"
      title="A centralised incident dashboard gives operators one place to work"
    >
      <p>
        A centralised incident dashboard brings reported incidents into a shared list. It helps operators see what is open, what is
        urgent and who is responsible without checking several systems.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {dashboardFeatures.map((feature) => {
          const FeatureIcon = feature.icon;
          return (
            <article key={feature.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <FeatureIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{feature.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        The dashboard should answer practical questions quickly: What happened? Where? How urgent is it? Who owns it? What has been
        done? What still needs to happen? A clear layout matters more than a large number of panels.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The incident visibility proposition</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “One queue, clear priorities and a shared record help teams act with less confusion.”
            </p>
          </div>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="assignment-response"
      number="E"
      eyebrow="Response coordination"
      title="Incident assignment turns awareness into accountable action"
    >
      <p>
        An incident needs an owner. Assignment makes it clear which operator, supervisor or response team is responsible, and what is
        expected next. Escalation provides a path when the first responder cannot resolve it or does not respond in time.
      </p>
      <div className="grid gap-3 sm:grid-cols-5">
        {[
          { label: 'Acknowledge', icon: CheckCircle2 },
          { label: 'Assign', icon: UserCheck },
          { label: 'Escalate', icon: ArrowRight },
          { label: 'Track', icon: Activity },
          { label: 'Close', icon: Lock },
        ].map(({ label, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-gray-200 bg-white p-4 text-center dark:border-white/10 dark:bg-white/[0.03]">
            <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
              <Icon className="h-5 w-5" />
            </span>
            <p className="text-xs font-bold text-gray-900 dark:text-white">{label}</p>
          </div>
        ))}
      </div>
      <Checklist
        title="Response coordination considerations"
        icon={ClipboardList}
        items={[
          'Clear acknowledgement rules and response time expectations.',
          'Assignment based on role, location, availability and authority.',
          'Escalation paths for urgent, overdue or unresolved incidents.',
          'Status updates that supervisors and clients can understand.',
          'Closure rules that require an outcome and any follow-up action.',
          'Fallback procedures when a team or communication channel is unavailable.',
        ]}
        note="The operating model should be agreed before deployment. Technology supports the process, but it does not replace clear responsibilities."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <Timer className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Response tracking</h3>
          </div>
          <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Timestamps and status changes show how quickly an incident moved from alert to action.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <ArrowRight className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Escalation</h3>
          </div>
          <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            A defined escalation path prevents an incident from waiting indefinitely for one person.
          </p>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="technology-integration"
      number="F"
      eyebrow="Connected operations"
      title="Integration with other surveillance technologies"
    >
      <p>
        Incident management becomes more useful when it connects to the systems that detect and verify events. The following are
        integration opportunities for a unified security platform, not statements that every combination is already available.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {integrationAreas.map((area) => {
          const AreaIcon = area.icon;
          return (
            <article key={area.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <AreaIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{area.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{area.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        Each integration depends on the systems involved, available interfaces and agreed data access. A connected incident record is
        more useful when it links to the evidence and people involved, not when it simply copies a notification.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Network className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">One incident, multiple sources</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          A camera event, a sensor activation, a vehicle location and a ground team report may all describe the same situation. Linking
          them to one incident helps teams understand the event and reduces duplicate work.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="notifications"
      number="G"
      eyebrow="Communication"
      title="Notifications must reach the right person through the right channel"
    >
      <p>
        A notification is only useful if it reaches someone who can act. Different channels suit different levels of urgency, different
        roles and different operating conditions.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {notificationChannels.map((channel) => {
          const ChannelIcon = channel.icon;
          return (
            <article key={channel.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <ChannelIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{channel.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{channel.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        Channel choice should reflect urgency and reliability. An urgent alarm may need an in-platform alert plus SMS or mobile push. A
        routine report may be better by email. Operational procedures should also include a fallback such as a phone call or radio when
        a digital channel fails.
      </p>
      <Checklist
        title="Notification design considerations"
        icon={Bell}
        items={[
          'Who needs to know, and how quickly?',
          'Which channel is reliable in the operating environment?',
          'What happens if delivery fails or is not acknowledged?',
          'How are duplicate alerts reduced?',
          'Are quiet hours or non-urgent routing needed?',
          'Is there a clear escalation path for unanswered alerts?',
        ]}
        note="Notification rules should be tested with the people who will use them. A channel that works in the office may not work in the field."
      />
    </ArticleSection>

    <ArticleSection
      id="incident-records"
      number="H"
      eyebrow="Records and reporting"
      title="Incident records preserve what happened and what was done"
    >
      <p>
        An incident record is more than a log entry. It is the operational memory of the event. A useful record helps supervisors review
        response, helps clients understand what happened and supports later investigation or improvement.
      </p>
      <Checklist
        title="What a useful incident record can include"
        icon={FileText}
        items={recordItems}
        note="The exact fields depend on the operation and the systems involved. The record should be practical to complete during an incident, not only afterwards."
      />
      <p>
        Reporting turns individual records into operational insight. Teams can review response times, recurring incident types, busy
        sites and outstanding actions. The quality of that reporting depends on consistent categories and disciplined updates.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <ClipboardList className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Consistency</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Shared categories and fields make records easier to compare and report.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Search className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Review</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Supervisors can examine response quality and identify recurring issues.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <Database className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Retention</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Retention and access rules should be agreed before records are shared.
          </p>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="accountability"
      number="I"
      eyebrow="Governance"
      title="Accountability depends on a clear audit trail"
    >
      <p>
        Incident management involves decisions that may later be reviewed by supervisors, clients, insurers or authorities. An audit
        trail helps show who did what, when and with what information.
      </p>
      <Checklist
        title="Audit trail considerations"
        icon={ShieldCheck}
        items={accountabilityItems}
        note="Audit logs should be protected from unauthorised changes. Access to incident records and evidence should follow role-based permissions."
      />
      <p>
        Accountability is not only about identifying mistakes. It also helps recognise good response, support training and improve
        procedures. A clear record protects the operator, the client and the organisation.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on capability status</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          WasMan is a security and surveillance technology integration platform. This article describes the platform vision and intended
          incident management capability. It does not confirm that every alert source, notification channel or third-party system is
          currently integrated, available or certified. Capability status is confirmed during solution design.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="png-applications"
      number="J"
      eyebrow="PNG industry context"
      title="Practical applications in PNG security operations"
    >
      <p>
        The examples below are application areas where real-time alerts and incident management can be considered. They are not claims
        about the current systems or experiences of every PNG security company.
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
        PNG operating conditions shape what is practical. Mobile coverage, internet reliability, power, road access and the distance
        between sites can all affect notification delivery and response time. A good design includes fallback procedures, not just an
        assumption that every channel will always be available.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1e6bb8] dark:text-sky-300">Industry context</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “A clear incident process helps teams respond consistently across dispersed sites and mixed communication conditions.”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
          This is general industry context. It is not a claim about the current experience of every PNG security company.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="future"
      number="K"
      eyebrow="Future opportunity"
      title="The future of integrated incident management"
    >
      <p>
        Incident management is moving toward a more connected operational picture. Alerts, evidence, people and records can increasingly
        be viewed together, provided the underlying systems support the integration.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {futureOpportunities.map((opportunity) => {
          const OpportunityIcon = opportunity.icon;
          return (
            <div key={opportunity.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <OpportunityIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{opportunity.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{opportunity.description}</p>
            </div>
          );
        })}
      </div>
      <p>
        These are future opportunities, not commitments. Event correlation, assisted triage and mobile workflows depend on data quality,
        integration support, testing and the operating procedures around them.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Part of a wider ecosystem</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Incident management sits alongside land and fleet monitoring, marine and vessel tracking, CCTV, smart sensors, alarms, access
          control and aerial monitoring. The value comes from a shared operational picture and a consistent response process.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="conclusion"
      number="L"
      eyebrow="Conclusion and opportunities"
      title="Real-time response is built on clear information and accountable action"
    >
      <p>
        Real-time alerts and incident management help security teams move from detection to response with less confusion. The goal is not
        more notifications. It is the right notification, to the right person, with enough context to act and a record of what happened.
      </p>
      <p>
        For PNG security companies, a practical starting point is to review the incidents that matter most, define clear categories and
        priorities, and agree who owns each response. Integration with monitoring systems can then follow the operating model rather
        than replace it.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on capability status</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          WasMan is a security and surveillance technology integration platform. This article describes the platform vision and intended
          alert and incident management integration areas. It does not confirm that every alert source, notification channel or
          third-party system is currently integrated, available or certified. Capability status is confirmed during solution design.
        </p>
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">LinkedIn engagement question</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “When an incident occurs, how quickly can your team confirm who is responding, what has been done and what happens next?”
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          We invite security companies, control room teams and technology partners to share their experience.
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
          Contact Deeps Systems to discuss an incident management review, demonstration or pilot project.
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
        {['Security companies', 'Control room teams', 'Industrial operators', 'Facilities teams', 'Technology partners'].map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 dark:bg-white/5 dark:text-slate-300"
          >
            <Check className="h-3.5 w-3.5 text-emerald-500" /> {tag}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        {[
          '#WasMan',
          '#RealTimeAlerts',
          '#IncidentManagement',
          '#SecurityOperations',
          '#IncidentResponse',
          '#AlertManagement',
          '#SecurityTechnology',
          '#OperationalVisibility',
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
          <Timer className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Continue to Part 2</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-gray-900 dark:text-white">
          Part 2 · Topic 2.1 | Unified Security Surveillance Platform – Connecting the Technologies
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Part 1 is complete. Part 2 begins with the platform architecture that connects devices, data, integrations and operational
          dashboards.
        </p>
        <Link
          to="/articles/unified-security-surveillance-platform-connecting-technologies"
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          Read Topic 2.1 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default RealTimeAlertsIncidentManagementPage;
