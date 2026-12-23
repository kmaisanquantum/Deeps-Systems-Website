import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Battery,
  Bell,
  Building2,
  Camera,
  Check,
  ClipboardList,
  Clock,
  DoorOpen,
  Eye,
  Factory,
  FileText,
  Fingerprint,
  Flame,
  Info,
  KeyRound,
  Layers,
  Lock,
  Mail,
  MapPin,
  Network,
  Radio,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Thermometer,
  Timer,
  UserCheck,
  Warehouse,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import SmartSensorsIllustration from '../../components/articles/SmartSensorsIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'introduction', label: 'Introduction to intelligent monitoring' },
  { id: 'traditional-limitations', label: 'Traditional monitoring limitations' },
  { id: 'intrusion-sensors', label: 'Smart intrusion and motion sensors' },
  { id: 'door-window', label: 'Door and window monitoring' },
  { id: 'access-control', label: 'Access control systems' },
  { id: 'access-technologies', label: 'RFID, biometric and electronic access' },
  { id: 'perimeter', label: 'Perimeter intrusion detection' },
  { id: 'environmental', label: 'Smoke, temperature and environment' },
  { id: 'alarm-escalation', label: 'Alarm notifications and escalation' },
  { id: 'cctv-integration', label: 'Integration with CCTV' },
  { id: 'centralised-incidents', label: 'Centralised monitoring and incidents' },
  { id: 'png-applications', label: 'Practical PNG applications' },
  { id: 'integrated-opportunity', label: 'Opportunities for integration' },
  { id: 'conclusion', label: 'Conclusion and opportunities' },
];

const traditionalLimitations = [
  'Standalone alarms that only sound a local siren.',
  'Access control records held in separate systems.',
  'False or nuisance alarms that are hard to verify.',
  'No shared record of what happened and who responded.',
  'Devices that are not monitored for health or tampering.',
  'Reliance on manual phone calls and paper logs.',
];

const limitationConsequences: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Delayed verification',
    description: 'Operators may not know whether an alarm is genuine until someone reaches the site.',
    icon: Eye,
  },
  {
    title: 'Unclear escalation',
    description: 'Without agreed rules, important events can wait while routine events receive attention.',
    icon: Bell,
  },
  {
    title: 'Weak records',
    description: 'Access events, alarms and responses may sit in different systems and cannot be reviewed together.',
    icon: FileText,
  },
  {
    title: 'Unnoticed failures',
    description: 'A sensor, door contact or reader can fail without anyone noticing until it is needed.',
    icon: ShieldAlert,
  },
];

const intrusionSensors = [
  'Passive infrared (PIR) motion detection.',
  'Microwave and dual-technology sensors.',
  'Vibration and shock sensors.',
  'Active infrared or beam detectors.',
  'Curtain and area coverage for specific zones.',
  'Sensor analytics that help filter nuisance events.',
];

const doorWindowPoints = [
  'Monitoring door open and closed status.',
  'Detecting forced entry or unusual opening.',
  'Identifying doors left open after hours.',
  'Linking door events to access control records.',
  'Watching selected windows and service openings.',
  'Supporting guard patrol checks and site closing procedures.',
];

const accessControlFunctions = [
  'Managing who may enter which area and when.',
  'Recording entries, exits and denied attempts.',
  'Applying time schedules and access levels.',
  'Supporting visitor and contractor management.',
  'Coordinating egress and emergency release.',
  'Providing an audit trail of access activity.',
];

const accessTechnologies: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'RFID cards and fobs',
    description: 'Common proximity credentials for staff and contractors. Lost or shared cards need clear revocation procedures.',
    icon: KeyRound,
  },
  {
    title: 'PIN and keypad entry',
    description: 'A simple option where shared codes are controlled and changed regularly. Codes can be shared more easily than cards.',
    icon: Lock,
  },
  {
    title: 'Biometric readers',
    description: 'Fingerprint or other biometric methods can strengthen identity checks, subject to enrolment, privacy and hygiene considerations.',
    icon: Fingerprint,
  },
  {
    title: 'Mobile and electronic credentials',
    description: 'Phones or electronic tokens can act as credentials where the access system supports them and users can manage them securely.',
    icon: ScanLine,
  },
];

const perimeterTechnologies = [
  'Fence-mounted vibration or tension sensors.',
  'Infrared beam barriers and tripwires.',
  'Buried or surface cable detection.',
  'Radar and thermal detection for open areas.',
  'Video analytics for selected perimeter zones.',
  'Zoned alarms that identify where activity occurred.',
];

const environmentalSensors = [
  'Smoke and heat detection for early warning.',
  'Temperature monitoring for rooms and equipment.',
  'Humidity and water-leak detection.',
  'Power and backup supply status.',
  'Fuel, gas or other site-specific hazards.',
  'Equipment room and cabinet conditions.',
];

const escalationRules = [
  'Severity levels that reflect operational impact.',
  'Routing to the right operator, supervisor or client contact.',
  'Acknowledgement requirements before an alarm is closed.',
  'Escalation timers when an event is not accepted.',
  'On-call and after-hours procedures.',
  'A record of notifications, actions and outcomes.',
];

const cctvIntegrationBenefits = [
  'Triggering a camera view when an alarm occurs.',
  'Reviewing video before and after the event.',
  'Helping operators verify whether an alarm is genuine.',
  'Attaching available clips to the incident record.',
  'Reducing unnecessary dispatch through better context.',
  'Supporting evidence review after an incident.',
];

const pngApplications: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Commercial buildings',
    description: 'Entrances, offices, car parks and after-hours access can be monitored together.',
    icon: Building2,
  },
  {
    title: 'Industrial and mining compounds',
    description: 'Perimeter zones, stores, plant areas and access points may need layered monitoring.',
    icon: Factory,
  },
  {
    title: 'Warehouses and logistics',
    description: 'Loading areas, doors, yards and high-value storage can benefit from sensors and access records.',
    icon: Warehouse,
  },
  {
    title: 'Retail, banking and utilities',
    description: 'Public areas, strongrooms, service rooms and remote equipment sites may require different controls.',
    icon: Zap,
  },
];

const integrationOpportunities: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Audit devices and systems',
    description: 'Record sensors, readers, panels, controllers, firmware and current operating condition.',
    icon: ClipboardList,
  },
  {
    title: 'Standardise where it helps',
    description: 'Use common device families or protocols where practical, without replacing working equipment unnecessarily.',
    icon: Layers,
  },
  {
    title: 'Connect supported systems',
    description: 'Bring alarms, access events and sensor status into a central monitoring view where interfaces allow.',
    icon: Network,
  },
  {
    title: 'Phase the rollout',
    description: 'Start with high-value areas, prove the operating model and expand as confidence grows.',
    icon: Activity,
  },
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

const SmartSensorsAlarmsAccessControlPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 8 — Topic 08"
    title="Smart Sensors, Alarms &amp; Access Control"
    subtitle="How connected sensors, security alarms and access control technologies can improve situational awareness, facility protection and incident response."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<SmartSensorsIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/cctv-ip-camera-integration"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 07
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            CCTV &amp; IP Camera Integration
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How existing CCTV infrastructure and IP cameras can be connected for centralised monitoring and remote visibility.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/drone-surveillance-aerial-monitoring"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Next · Topic 09
            </span>
            <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            Drone Surveillance &amp; Aerial Monitoring
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How aerial surveillance can extend visibility, support remote inspections and improve monitoring across large or difficult
            environments.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'Smart Sensors, Alarms & Access Control | WasMan',
      description:
        'Explore how connected sensors, security alarms, access control and environmental monitoring can improve situational awareness, facility protection and incident response in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/smart-sensors-alarms-access-control',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Smart Sensors, Alarms & Access Control',
        description:
          'Explore how connected sensors, security alarms, access control and environmental monitoring can improve situational awareness, facility protection and incident response in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/smart-sensors-alarms-access-control',
        about: ['Smart sensors', 'Security alarms', 'Access control', 'Perimeter detection', 'Environmental monitoring', 'Papua New Guinea'],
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
      title="Intelligent monitoring connects detection, verification and response"
    >
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          A sensor can detect an event. A connected monitoring environment can help people understand it, verify it and respond.
        </p>
      </div>
      <p>
        Sensors, alarms and access control are already common in PNG commercial and industrial environments. They may include door
        contacts, motion detectors, sirens, card readers, fence sensors and smoke detectors. Many were installed as separate systems,
        each serving a local purpose.
      </p>
      <p>
        Intelligent security monitoring is about bringing available device events and status information into a coordinated view. It
        supports guards, operators and managers; it does not replace judgement, site procedures or a trained response team.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Check className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Existing capability</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Many sites already have alarms, readers and sensors in operation.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:text-sky-300">
            <Network className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Proposed integration</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Supported devices may feed events and status into one monitoring environment.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <Clock className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Future opportunity</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Combined sensor, video and response data can support stronger incident management.
          </p>
        </div>
      </div>
      <p>
        This article separates what devices can generally do from what a connected platform may add, and from capabilities that remain
        future opportunities. It does not claim that every integration described here is already implemented in WasMan.
      </p>
    </ArticleSection>

    <ArticleSection
      id="traditional-limitations"
      number="B"
      eyebrow="The problem"
      title="Traditional security monitoring leaves information isolated"
    >
      <p>
        Traditional installations often work well for a single purpose. A local alarm deters intrusion. A card reader controls a door. A
        smoke detector warns people nearby. The limitation appears when these systems need to work together.
      </p>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Common limitations</h3>
        </div>
        <ul className="space-y-2">
          {traditionalLimitations.map((limitation) => (
            <li key={limitation} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>{limitation}</span>
            </li>
          ))}
        </ul>
      </div>
      <p>
        These limitations do not mean the devices are useless. They mean the information they produce is not being used as part of a
        wider operational picture.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {limitationConsequences.map((consequence) => {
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
      id="intrusion-sensors"
      number="C"
      eyebrow="Detection"
      title="Smart intrusion and motion sensors"
    >
      <p>
        Intrusion sensors detect activity in a defined area. They range from simple motion detectors to multi-technology devices designed
        to reduce false alarms. The choice depends on the environment, the threat and the consequences of a missed or nuisance event.
      </p>
      <Checklist
        title="Sensor types and functions"
        icon={ShieldAlert}
        items={intrusionSensors}
        note="Sensor performance depends on placement, sensitivity, environment and maintenance. A sensor is a detection tool, not a guarantee."
      />
      <p>
        Smart sensors may include local analytics or filtering to reduce nuisance alarms. That helps operators, but it does not remove
        the need for verification through video, a guard response or another source.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Placement and tuning matter</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Heat, dust, vegetation, animals and moving equipment can affect sensors. Installation and sensitivity settings should suit the
          site rather than being copied from another location.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="door-window"
      number="D"
      eyebrow="Detection"
      title="Door and window monitoring"
    >
      <p>
        Door and window contacts report whether an opening is closed or open. They are simple devices, but the events they produce can
        be valuable when combined with time schedules, access records and video.
      </p>
      <Checklist
        title="What door and window monitoring can support"
        icon={DoorOpen}
        items={doorWindowPoints}
        note="The usefulness of each event depends on context: the time of day, the area, the person’s role and the site procedure."
      />
      <p>
        A door opening during business hours may be routine. The same event after hours may deserve attention. Integrating access control
        records helps operators distinguish authorised activity from an exception.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <UserCheck className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Context reduces noise</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          When a door event is shown alongside the credential used and the camera view, an operator can decide faster whether the event
          is normal, an exception or something requiring a response.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="access-control"
      number="E"
      eyebrow="Access management"
      title="Access control systems"
    >
      <p>
        Access control determines who may enter an area, when and under what conditions. It can range from a single door reader to a
        multi-site system with zones, schedules and visitor management.
      </p>
      <Checklist
        title="Core access control functions"
        icon={Lock}
        items={accessControlFunctions}
        note="The right design depends on the site, the risk profile and the organisation’s policies. Emergency egress and power backup must be considered."
      />
      <p>
        Access control is both a security and a safety system. Doors must release appropriately in an emergency, backup power should be
        planned, and staff should understand what to do if a reader or controller fails.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Controlled access</h3>
          </div>
          <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Access levels and schedules help limit entry to authorised people at appropriate times.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Recorded activity</h3>
          </div>
          <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Access events provide a record of entries, exits and denied attempts for later review.
          </p>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="access-technologies"
      number="F"
      eyebrow="Access technologies"
      title="RFID, biometric and electronic access technologies"
    >
      <p>
        Access technologies differ in convenience, cost, security and privacy. No single option is best for every site. The choice should
        match the risk, the users and the operating environment.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {accessTechnologies.map((technology) => {
          const TechnologyIcon = technology.icon;
          return (
            <article key={technology.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <TechnologyIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{technology.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{technology.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        Stronger credentials are not automatically better if enrolment, revocation and support processes are weak. A lost card, a shared
        PIN or an unremoved leaver account can undermine an otherwise sound access design.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Privacy and process</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Biometric and electronic access systems involve personal data. Enrolment, storage, retention and access to that data should be
          governed by clear policy and applicable requirements.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="perimeter"
      number="G"
      eyebrow="Perimeter protection"
      title="Perimeter intrusion detection"
    >
      <p>
        Perimeter detection aims to identify activity before it reaches a building or a protected asset. It is most effective as part of
        layered security: deterrence, detection, verification and response.
      </p>
      <Checklist
        title="Perimeter detection options"
        icon={ShieldAlert}
        items={perimeterTechnologies}
        note="Perimeter sensors can be affected by weather, vegetation, animals and nearby activity. Zoning and tuning help operators interpret events."
      />
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { title: 'Deter', description: 'Visible measures can discourage casual intrusion.', icon: Eye },
          { title: 'Detect', description: 'Sensors identify activity in a defined zone.', icon: Radio },
          { title: 'Verify', description: 'Video or a patrol confirms what was detected.', icon: Camera },
        ].map((layer) => {
          const LayerIcon = layer.icon;
          return (
            <div key={layer.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <LayerIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{layer.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{layer.description}</p>
            </div>
          );
        })}
      </div>
      <p>
        Perimeter alarms without verification can create alert fatigue. Pairing detection with camera views or patrol checks helps
        operators decide whether a response is needed.
      </p>
    </ArticleSection>

    <ArticleSection
      id="environmental"
      number="H"
      eyebrow="Environmental awareness"
      title="Smoke, temperature and environmental monitoring"
    >
      <p>
        Security monitoring is not only about intrusion. Environmental and equipment conditions can also create operational risk,
        especially in stores, server rooms, fuel areas and temperature-sensitive facilities.
      </p>
      <Checklist
        title="Environmental signals"
        icon={Thermometer}
        items={environmentalSensors}
        note="Security monitoring can raise awareness of these conditions, but it does not replace certified fire detection, suppression or statutory maintenance."
      />
      <p>
        Environmental events can be routed to the same monitoring environment as security alarms, giving operators more context. They
        should still follow the site’s fire, safety and facilities procedures.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Flame className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Not a substitute for life-safety systems</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Security sensors and monitoring platforms do not replace compliant fire detection, alarms, suppression or emergency
          procedures. Integration should respect the certified systems and responsible authorities.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="alarm-escalation"
      number="I"
      eyebrow="Response workflow"
      title="Alarm notifications and escalation"
    >
      <p>
        An alarm is only useful if the right person receives it, understands its importance and knows what to do. Notification design is
        therefore as important as sensor selection.
      </p>
      <Checklist
        title="Escalation design considerations"
        icon={Bell}
        items={escalationRules}
        note="Escalation rules should be agreed with the client and tested before go-live. They should also cover communications failures."
      />
      <p>
        Too many notifications can be as harmful as too few. Alert fatigue leads operators to ignore or delay responses. Clear severity
        levels, verification steps and ownership help keep attention on events that matter.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Activity className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Detect</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            A device reports an event or a change in status.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:text-sky-300">
            <Eye className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Verify</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            An operator checks video, access records or another source.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <UserCheck className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Respond</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            The event is escalated, dispatched and recorded.
          </p>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="cctv-integration"
      number="J"
      eyebrow="Connected verification"
      title="Integration with CCTV and video surveillance"
    >
      <p>
        Sensors detect; cameras help verify. Connecting the two can turn a short alarm notification into a clearer operational event.
        This is one of the most practical integration opportunities for existing security infrastructure.
      </p>
      <Checklist
        title="How video can support alarms"
        icon={Camera}
        items={cctvIntegrationBenefits}
        note="The available behaviour depends on the alarm system, camera system and integration method. Not every device supports event linking or clip export."
      />
      <p>
        A motion alarm that automatically opens the nearest camera view can help an operator decide quickly. A door alarm shown with the
        credential record can distinguish authorised access from an exception.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The connected monitoring proposition</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “Detection becomes more useful when an operator can verify it and link it to a response.”
            </p>
          </div>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="centralised-incidents"
      number="K"
      eyebrow="Operations"
      title="Centralised monitoring and incident management"
    >
      <p>
        A centralised monitoring environment brings sensor events, alarms, access records and available video into a shared operational
        view. The objective is not to collect everything, but to help operators make sense of what matters.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { title: 'One event queue', description: 'Events from connected sites can be reviewed in a consistent way.', icon: Bell },
          { title: 'Site context', description: 'Operators can see the site, device, zone and available camera view.', icon: MapPin },
          { title: 'Response records', description: 'Actions, notifications and outcomes can be recorded together.', icon: FileText },
        ].map((item) => {
          const ItemIcon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <ItemIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{item.description}</p>
            </div>
          );
        })}
      </div>
      <p>
        Centralised monitoring also depends on people and procedures. Operators need clear standard operating procedures, escalation
        contacts, training and a way to hand over open incidents between shifts.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">From alerts to accountable response</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          An incident record should show what was detected, what was verified, who was notified, what action was taken and when the event
          was closed.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="png-applications"
      number="L"
      eyebrow="PNG industry context"
      title="Practical applications in PNG commercial and industrial environments"
    >
      <p>
        The application areas below are common security use cases, not claims about the current systems of every PNG organisation. Each
        site will have different infrastructure, risk priorities and operating constraints.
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
        Environmental and infrastructure conditions matter. Lightning, humidity, dust, heat, unstable power and limited connectivity can
        affect device reliability. Maintenance access and spare parts planning are part of the design, not an afterthought.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <Zap className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Power</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Backup power and surge protection affect device availability.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Network className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Connectivity</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Link quality shapes what can be monitored remotely.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Battery className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Maintenance</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Devices need inspection, cleaning, testing and replacement planning.
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1e6bb8] dark:text-sky-300">Industry context</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “Layered security works best when detection, verification and response are connected by clear procedures.”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
          This is general industry guidance. It is not a statement about the current capabilities or experiences of every PNG security
          company.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="integrated-opportunity"
      number="M"
      eyebrow="The opportunity"
      title="Opportunities for integrated security infrastructure"
    >
      <p>
        Integrated security infrastructure does not have to begin with a large replacement project. A more practical approach is to
        understand what exists, connect what is supportable and improve the operating model in phases.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {integrationOpportunities.map((opportunity) => {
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
      <Checklist
        title="A practical integration checklist"
        icon={ClipboardList}
        items={[
          'Identify the sites and assets that matter most.',
          'Record alarm panels, readers, sensors and controllers.',
          'Confirm which systems expose documented interfaces.',
          'Agree escalation rules and response responsibilities.',
          'Test device health, power and communications.',
          'Train operators and record the operating procedures.',
        ]}
        note="The aim is a workable operating model, not the largest possible list of devices. Capability and compatibility are confirmed during design."
      />
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on capability status</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          WasMan is a security and surveillance technology integration platform. This article describes the platform vision and intended
          sensor, alarm and access control integration areas. It does not confirm that every sensor, panel, reader, controller or
          third-party system is currently integrated, available or certified. Capability status is confirmed during solution design.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="conclusion"
      number="N"
      eyebrow="Conclusion and opportunities"
      title="Connected detection supports a more coordinated security operation"
    >
      <p>
        Smart sensors, alarms and access control can provide valuable awareness, but their value increases when events are connected to
        verification, escalation and response. The goal is a clearer operational picture, not simply more devices.
      </p>
      <p>
        For PNG commercial and industrial environments, a phased approach is often the most realistic. Start with the sites and assets
        that matter most, use supported equipment where possible, and build procedures that operators can follow consistently.
      </p>
      <div className="rounded-2xl border border-cyan-200 bg-cyan-50/50 p-5 dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">Continue the series</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-gray-900 dark:text-white">
          Part 2 — Connecting the technologies
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Explore how cameras, sensors, alarms, access control, GPS, maritime and drone technologies can come together in one
          unified security environment.
        </p>
        <Link
          to="/articles/unified-security-surveillance-platform-connecting-technologies"
          className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 transition hover:text-cyan-900 dark:text-cyan-300"
        >
          Read Part 2 · Topic 01 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">LinkedIn engagement question</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “When an alarm activates at one of your sites, how quickly can your team verify what happened and decide what to do?”
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          We invite security companies, facilities managers and technology partners to share their experience.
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
          Contact Deeps Systems to discuss a security integration review, demonstration or pilot deployment.
        </p>
        <Link
          to="/contact"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1e6bb8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0b3a6f]"
        >
          Contact Deeps Systems <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        {['Security companies', 'Facilities managers', 'Industrial operators', 'Technology partners'].map((tag) => (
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
          '#SmartSensors',
          '#SecurityAlarms',
          '#AccessControl',
          '#PerimeterSecurity',
          '#RFID',
          '#Biometrics',
          '#IncidentResponse',
          '#SecurityTechnology',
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
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Next topic</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-gray-900 dark:text-white">
          Next topic: #WasMan 1.9 | Drone Surveillance &amp; Aerial Monitoring
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          The series continues with aerial surveillance, remote inspections and how aerial information can support ground operations.
        </p>
        <Link
          to="/articles/drone-surveillance-aerial-monitoring"
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          Read Topic 09 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default SmartSensorsAlarmsAccessControlPage;
