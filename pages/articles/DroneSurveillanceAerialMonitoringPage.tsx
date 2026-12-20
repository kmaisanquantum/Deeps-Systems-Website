import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Battery,
  Building2,
  Camera,
  Check,
  ClipboardList,
  Clock,
  Crosshair,
  Eye,
  Factory,
  FileText,
  Info,
  Layers,
  Mail,
  MapPin,
  Mountain,
  Navigation,
  Network,
  Plane,
  Radio,
  Route,
  Satellite,
  ShieldCheck,
  Sprout,
  Timer,
  Truck,
  Users,
  Warehouse,
  Wifi,
  WifiOff,
  Wind,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import DroneSurveillanceIllustration from '../../components/articles/DroneSurveillanceIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'introduction', label: 'Introduction to drone surveillance' },
  { id: 'ground-limitations', label: 'Limitations of ground-based surveillance' },
  { id: 'drone-technology', label: 'Drone technology in security' },
  { id: 'centralised-monitoring', label: 'Centralised drone monitoring' },
  { id: 'security-integration', label: 'Integration with security infrastructure' },
  { id: 'png-applications', label: 'Mining, industrial and infrastructure' },
  { id: 'air-ground-coordination', label: 'Aerial and ground coordination' },
  { id: 'connectivity', label: 'Drone technology and connectivity' },
  { id: 'regulatory', label: 'Security, privacy and regulation' },
  { id: 'future', label: 'The future of aerial surveillance' },
  { id: 'conclusion', label: 'Conclusion and opportunities' },
];

const groundChallenges = [
  'Large properties and landholdings that cannot be watched from one point.',
  'Remote infrastructure with long travel times and limited access.',
  'Mining concessions, exploration areas and wide operational footprints.',
  'Agricultural plantations and rural properties with extensive boundaries.',
  'Construction projects that change shape as work progresses.',
  'Difficult terrain such as hills, rivers, swamps and dense vegetation.',
  'Extensive perimeter areas that are costly to patrol continuously.',
];

const groundConsequences: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Coverage gaps',
    description: 'Fixed cameras and patrols may only cover a fraction of a large site at any one time.',
    icon: Eye,
  },
  {
    title: 'Slow verification',
    description: 'A report from a remote area can take time to confirm without a view from above.',
    icon: Clock,
  },
  {
    title: 'Inspection effort',
    description: 'Routine checks of distant assets can consume significant travel and staff time.',
    icon: ClipboardList,
  },
  {
    title: 'Response uncertainty',
    description: 'Ground teams may arrive without a clear picture of access routes, activity or conditions.',
    icon: Navigation,
  },
];

const droneCapabilities = [
  'Aerial photography and visual observation.',
  'Live video transmission where connectivity supports it.',
  'Recorded aerial footage for later review.',
  'Remote visual inspections of assets and boundaries.',
  'Mapping and aerial observation of large areas.',
  'Thermal imaging where the payload and mission support it.',
  'Scheduled or repeatable surveillance missions where supported.',
];

const centralisedItems = [
  'Drone identification and registration details.',
  'Mission information such as purpose, area and timing.',
  'Video feed integration where the manufacturer or platform supports it.',
  'Location information for the aircraft and mission area.',
  'Flight and operational records.',
  'Aerial surveillance activity logs for review.',
];

const integrationAreas: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'CCTV and IP cameras',
    description: 'Aerial views can complement fixed cameras and help verify activity outside their field of view.',
    icon: Camera,
  },
  {
    title: 'GPS fleet tracking',
    description: 'Vehicle and team locations can be shown alongside the area being observed from the air.',
    icon: Navigation,
  },
  {
    title: 'Security personnel',
    description: 'Ground teams can receive clearer direction based on an aerial view of the site.',
    icon: Users,
  },
  {
    title: 'Smart sensors',
    description: 'Sensor events can indicate where an aerial check may be useful, where procedures allow.',
    icon: Radio,
  },
  {
    title: 'Alarm systems',
    description: 'Alarm information can add context to a mission or incident record.',
    icon: AlertTriangle,
  },
  {
    title: 'Incident management',
    description: 'Aerial footage and notes can be attached to an incident record for review and reporting.',
    icon: FileText,
  },
  {
    title: 'Geographic Information Systems',
    description: 'Site boundaries, access routes and assets can be viewed in geographic context.',
    icon: MapPin,
  },
  {
    title: 'Operational reporting',
    description: 'Mission records can support client updates, inspections and post-incident review.',
    icon: ClipboardList,
  },
];

const pngApplications: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Mining and petroleum project sites',
    description: 'Aerial observation can support perimeter checks, access route review and inspection of dispersed assets.',
    icon: Factory,
  },
  {
    title: 'Agricultural plantations',
    description: 'Large blocks, boundaries and remote areas can be observed without covering every kilometre on foot.',
    icon: Sprout,
  },
  {
    title: 'Construction projects',
    description: 'Changing sites can be documented from the air for progress, security and coordination purposes.',
    icon: Building2,
  },
  {
    title: 'Warehouses and logistics facilities',
    description: 'Yards, access roads and surrounding areas can be reviewed alongside fixed cameras.',
    icon: Warehouse,
  },
  {
    title: 'Industrial installations',
    description: 'Tanks, plant areas and perimeter zones can be inspected from a safer distance where missions are approved.',
    icon: Layers,
  },
  {
    title: 'Remote infrastructure',
    description: 'Sites that are difficult or time-consuming to reach can be observed and documented more regularly.',
    icon: Mountain,
  },
  {
    title: 'Large commercial properties',
    description: 'Broad sites with multiple buildings and access points can be reviewed as a whole.',
    icon: Building2,
  },
  {
    title: 'Transport and logistics routes',
    description: 'Routes, yards and interchange areas can be observed in context with fleet information.',
    icon: Truck,
  },
];

const coordinationSteps: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Observe',
    description: 'An approved mission captures an aerial view of an area, asset or event.',
    icon: Plane,
  },
  {
    title: 'Share',
    description: 'Available video, imagery or notes are passed to the relevant operator or supervisor.',
    icon: Radio,
  },
  {
    title: 'Coordinate',
    description: 'Ground teams receive clearer direction and can respond with better context.',
    icon: Users,
  },
];

const connectivityItems = [
  'Video transmission depends on link quality, distance and equipment.',
  'Network connectivity may be limited, intermittent or expensive in remote areas.',
  'Remote operating environments can affect launch, recovery and mission duration.',
  'Onboard or local storage may be needed when live transmission is not practical.',
  'Video retrieval should follow an agreed process for evidence and review.',
  'Communication limitations should be planned for, not discovered during an incident.',
];

const regulatoryItems = [
  'Aviation regulations and required approvals for the operation.',
  'Operational safety, including people, aircraft and site hazards.',
  'Privacy considerations for people and neighbouring properties.',
  'Authorised and trained drone operators.',
  'Data protection for imagery, video and mission records.',
  'Secure access to live and recorded aerial video.',
  'Responsible deployment aligned with site and client procedures.',
];

const futureOpportunities: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Scheduled missions',
    description: 'Repeatable inspection routes could become part of routine security operations where supported.',
    icon: Route,
  },
  {
    title: 'Docking and remote launch',
    description: 'Automated launch and recovery options may reduce the need for an operator at every site.',
    icon: Satellite,
  },
  {
    title: 'Edge and onboard processing',
    description: 'Some aircraft can process imagery close to the mission rather than sending everything to a control room.',
    icon: Layers,
  },
  {
    title: 'Deeper incident linkage',
    description: 'Aerial footage, location and mission notes could sit alongside other evidence in one incident record.',
    icon: FileText,
  },
];

const relatedReading = [
  { label: 'Topic 05 — Boat, Vessel & Maritime Tracking', to: '/articles/boat-vessel-maritime-tracking' },
  { label: 'Topic 06 — Coastal & Sea Surveillance', to: '/articles/coastal-sea-surveillance' },
  { label: 'Topic 07 — CCTV & IP Camera Integration', to: '/articles/cctv-ip-camera-integration' },
  { label: 'Topic 08 — Smart Sensors, Alarms & Access Control', to: '/articles/smart-sensors-alarms-access-control' },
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

const DroneSurveillanceAerialMonitoringPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 9 — Topic 09"
    title="Drone Surveillance &amp; Aerial Monitoring"
    subtitle="How aerial surveillance technologies can extend security visibility, support remote inspections and improve monitoring across large and difficult-to-access operational environments."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<DroneSurveillanceIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/smart-sensors-alarms-access-control"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 08
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Smart Sensors, Alarms &amp; Access Control
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How connected sensors, alarms and access control can improve situational awareness and incident response.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/real-time-alerts-incident-management"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Next · Topic 10
            </span>
            <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            Real-Time Alerts &amp; Incident Management
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How connected monitoring, intelligent notifications and coordinated incident management can improve security response and
            accountability.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'Drone Surveillance & Aerial Monitoring | WasMan',
      description:
        'Explore how drone surveillance and aerial monitoring can extend security visibility, support remote inspections and improve coordination across large or difficult-to-access environments in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/drone-surveillance-aerial-monitoring',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Drone Surveillance & Aerial Monitoring',
        description:
          'Explore how drone surveillance and aerial monitoring can extend security visibility, support remote inspections and improve coordination across large or difficult-to-access environments in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/drone-surveillance-aerial-monitoring',
        about: ['Drone surveillance', 'Aerial monitoring', 'Unmanned aerial systems', 'Security technology', 'Papua New Guinea'],
        articleSection: 'Part 1 — PNG-specific pain points and marketing angles',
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
      title="Aerial monitoring adds a different vantage point"
    >
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          A drone can see over a fence, across a yard or along a remote access road without putting a person in that position first.
        </p>
      </div>
      <p>
        Unmanned aerial systems (UAS), commonly called drones, are becoming a practical tool in security and surveillance operations.
        They can carry cameras, transmit video, record footage and observe areas that are difficult to reach from the ground.
      </p>
      <p>
        Aerial monitoring does not replace CCTV, physical patrols or security personnel. It adds another viewpoint. Fixed cameras are
        strong at watching a known area continuously. Patrols can inspect and intervene. A drone can move above the site and provide
        context that neither may have at that moment.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Check className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Existing capability</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Approved drone operations can already capture aerial imagery and video.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:text-sky-300">
            <Network className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Proposed integration</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Supported drone information could feed into a central monitoring environment.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <Clock className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Future opportunity</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Scheduled missions and deeper incident linkage may become practical as systems mature.
          </p>
        </div>
      </div>
      <p>
        This article explains where aerial monitoring can help, what integration may involve and what must be confirmed before a drone
        becomes part of a security service. It does not claim that every drone brand, payload or manufacturer platform is already
        supported by WasMan.
      </p>
    </ArticleSection>

    <ArticleSection
      id="ground-limitations"
      number="B"
      eyebrow="The problem"
      title="Ground-based surveillance has practical limits"
    >
      <p>
        Ground-based security works best when the area is known, accessible and reasonably sized. Many PNG operations do not fit that
        description. Sites can be large, dispersed or difficult to reach, and conditions can change quickly.
      </p>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Common ground-based challenges</h3>
        </div>
        <ul className="space-y-2">
          {groundChallenges.map((challenge) => (
            <li key={challenge} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>{challenge}</span>
            </li>
          ))}
        </ul>
      </div>
      <p>
        These conditions do not mean ground security is ineffective. They mean a single method may not provide enough awareness across
        the whole operation. Aerial observation can help fill some of the gaps, subject to approvals, weather and operating limits.
      </p>
      <h3 className="pt-2 font-montserrat text-xl font-bold text-gray-900 dark:text-white">The operational consequence</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {groundConsequences.map((consequence) => {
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
      id="drone-technology"
      number="C"
      eyebrow="Technology"
      title="What drones can contribute to security operations"
    >
      <p>
        Drone capability depends on the aircraft, the camera or sensor payload, the software and the operating conditions. A security
        drone is not defined by the aircraft alone; it is defined by what the mission needs to see, record and share.
      </p>
      <Checklist
        title="Relevant drone capabilities"
        icon={Plane}
        items={droneCapabilities}
        note="Not every aircraft or payload supports every capability. Thermal imaging, live transmission and scheduled missions depend on the specific equipment and approvals."
      />
      <p>
        A drone can support a targeted check, a routine inspection or a wider observation mission. The useful question is not simply
        whether a drone can fly, but whether it can provide the right view at the right time and share it with the people who need it.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Camera className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">See</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Visual and thermal payloads can provide an aerial view where supported.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Radio className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Share</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Live or recorded video can be shared where the link and platform allow.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <FileText className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Record</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Missions can leave imagery and records for later review and reporting.
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Mission limits are real</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Battery life, weather, wind, visibility, payload weight, airspace approvals and operator competence all affect what a drone
          can do. A capability described by a manufacturer is not the same as a capability proven in a specific PNG operation.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="centralised-monitoring"
      number="D"
      eyebrow="The integration objective"
      title="Centralised drone monitoring brings mission information into one view"
    >
      <p>
        A drone flight produces more than a video feed. It can also produce mission details, location information, timestamps and
        records. Centralised monitoring is about making the available information easier to find and use alongside other security
        information.
      </p>
      <Checklist
        title="What a centralised drone view could include"
        icon={Crosshair}
        items={centralisedItems}
        note="These are proposed integration areas. Actual availability depends on the drone manufacturer, software platform, APIs, SDKs, supported protocols and data access."
      />
      <p>
        The practical value is not a constant wall of aerial video. It is the ability to understand what mission was flown, where it
        happened, what was observed and how that information relates to an incident, a site or a response team.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Plane className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Aircraft</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Identity, registration and status details where available.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <MapPin className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Mission</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Purpose, area, timing and location information.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <FileText className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Record</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Flight logs and aerial activity records for review.
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on compatibility</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Drone compatibility depends on manufacturer APIs, SDKs, supported protocols, cloud services and permission models. Some
          aircraft provide open interfaces; others are more closed. Capability is confirmed during solution design, not assumed from a
          product brochure.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="security-integration"
      number="E"
      eyebrow="Connected operations"
      title="Integration with existing security infrastructure"
    >
      <p>
        Aerial monitoring becomes more useful when it connects to the rest of the security operation. A drone view can add context to a
        camera event, a sensor alarm, a vehicle movement or a ground team report.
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
        These are integration opportunities for a connected security platform, not statements that every combination is already
        available. Each link depends on the systems involved, data access and agreed operating procedures.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The aerial integration proposition</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “Aerial monitoring is most useful when its information sits alongside cameras, sensors, vehicles and response teams.”
            </p>
          </div>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="png-applications"
      number="F"
      eyebrow="PNG industry context"
      title="Mining, industrial and infrastructure applications"
    >
      <p>
        The examples below are application areas where aerial observation can be considered. They are not claims about the current
        drone operations of every PNG organisation. Each site will have different approvals, infrastructure, weather and security
        requirements.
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
        PNG conditions shape what is practical. Steep terrain, dense vegetation, rivers, coastal weather, heat, dust and limited
        connectivity can affect missions. Site access, launch areas, local airspace and community considerations also matter.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1e6bb8] dark:text-sky-300">Industry context</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “Aerial observation can support security teams operating across dispersed sites, but it must be planned around approvals,
          terrain, weather and communications.”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
          This is general industry context. It is not a claim about the current experience of every PNG security company.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="air-ground-coordination"
      number="G"
      eyebrow="Operations"
      title="Aerial and ground security coordination"
    >
      <p>
        Aerial surveillance is most valuable when it improves what ground teams know and how they respond. A drone can provide an
        overview, but the response still depends on people, procedures and communications.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {coordinationSteps.map((step) => {
          const StepIcon = step.icon;
          return (
            <div key={step.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <StepIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{step.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{step.description}</p>
            </div>
          );
        })}
      </div>
      <p>
        An operator could use an aerial view to guide a patrol toward an access point, confirm whether a gate is open or help a
        supervisor understand activity across a large yard. The same view could add context to an incident record after the event.
      </p>
      <Checklist
        title="Coordination considerations"
        icon={Users}
        items={[
          'Clear communication between the drone operator and ground teams.',
          'Agreed procedures for requesting an aerial check.',
          'A shared view of the site, route and current activity.',
          'Defined roles for who directs the mission and who responds.',
          'A record of what was observed and what action followed.',
          'Fallback plans when the aircraft or link is unavailable.',
        ]}
        note="Aerial support should fit the existing command structure. It should not create a separate chain of information that ground teams cannot see."
      />
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Radio className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">One operational picture</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Aerial observations, fixed camera views, sensor events and ground reports can describe the same situation. A shared view
          helps teams connect those pieces instead of treating them as separate records.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="connectivity"
      number="H"
      eyebrow="Technology and connectivity"
      title="Drone technology and connectivity in remote environments"
    >
      <p>
        Drone operations depend on more than the aircraft. Video transmission, network coverage, storage and retrieval all affect what
        can be shared and when. In remote PNG locations, these are practical design constraints.
      </p>
      <Checklist
        title="Connectivity and data considerations"
        icon={Wifi}
        items={connectivityItems}
        note="The right approach depends on the mission, the site and the equipment. A mix of live transmission, local storage and later retrieval may be more reliable than assuming constant connectivity."
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Wifi className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Strong link</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Live video and remote mission oversight may be practical where supported.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <Wind className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Limited link</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Lower-resolution video, still images or later retrieval may be more reliable.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-300">
            <WifiOff className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">No live link</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Local recording and an agreed retrieval process remain important.
          </p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <Battery className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Mission endurance</h3>
          </div>
          <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Flight time, battery replacement and launch logistics shape how much area can be observed.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Video retrieval</h3>
          </div>
          <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            An agreed process helps ensure footage is available for review, evidence and client reporting.
          </p>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="regulatory"
      number="I"
      eyebrow="Governance"
      title="Security, privacy and regulatory considerations"
    >
      <p>
        Drone operations involve safety, privacy and regulatory obligations that do not apply in the same way to a fixed camera. A
        security use case does not remove those obligations.
      </p>
      <Checklist
        title="Operational and governance considerations"
        icon={ShieldCheck}
        items={regulatoryItems}
        note="Requirements vary by operation, location and client. The responsible aviation authority, site owner and legal advisers should be consulted before deployment."
      />
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Approvals before operations</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Drone operations should be conducted by authorised operators, with the required aviation approvals, site permissions and
          safety procedures in place. This article is general guidance, not legal or aviation advice.
        </p>
      </div>
      <p>
        Privacy and data protection also matter. Aerial imagery can capture people, neighbouring properties and sensitive operations.
        Access to live and recorded video should be limited to authorised users, and retention should follow an agreed policy.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Plane className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Safe operation</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            People, aircraft, airspace and site hazards come first.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Eye className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Privacy</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Imagery should be collected and used responsibly.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <FileText className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Records</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Mission and access records support accountability.
          </p>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="future"
      number="J"
      eyebrow="Future opportunity"
      title="The future of integrated aerial surveillance"
    >
      <p>
        Drone technology is changing quickly. Aircraft, payloads, software and connectivity options continue to develop. For a security
        platform, the opportunity is to treat aerial monitoring as another source of operational information rather than a separate
        world.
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
        These are future opportunities, not commitments. Automated missions, remote docking, onboard analytics and wider integration
        depend on the manufacturer, regulatory approvals, connectivity and the operating model.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Part of a wider ecosystem</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Aerial monitoring can sit alongside land and fleet monitoring, marine and vessel tracking, CCTV, smart sensors, alarms and
          incident management. The value comes from a shared operational picture, not from another isolated dashboard.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="conclusion"
      number="K"
      eyebrow="Conclusion and opportunities"
      title="Aerial surveillance is an opportunity to extend the security picture"
    >
      <p>
        Drone surveillance can extend visibility across large, remote or difficult-to-access environments. It can support inspections,
        add context to ground operations and help security teams understand a site from a different perspective.
      </p>
      <p>
        For PNG security companies, the practical path is to start with a clear operational need, confirm the approvals and operating
        conditions, and test what a specific aircraft and payload can actually deliver. Integration with a central platform should
        follow evidence, not assumptions.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on capability status</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          WasMan is a security and surveillance technology integration platform. This article describes the platform vision and intended
          aerial monitoring integration area. It does not confirm that every drone brand, aircraft, payload, manufacturer API or
          third-party service is currently integrated, available or certified. Capability status is confirmed during solution design.
        </p>
      </div>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">LinkedIn engagement question</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “Which parts of your operation are hardest to see from the ground, and would an aerial view change how you respond?”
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
          Contact Deeps Systems to discuss an aerial monitoring review, demonstration or pilot project.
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
        {['Security companies', 'Mining and industrial operators', 'Facilities teams', 'Technology partners'].map((tag) => (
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
          '#DroneSurveillance',
          '#AerialMonitoring',
          '#UAS',
          '#DroneTechnology',
          '#SecurityTechnology',
          '#RemoteInspection',
          '#IncidentResponse',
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
          Next topic: #WasMan 1.10 | Real-Time Alerts &amp; Incident Management
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          The final article in Part 1 brings alerts, notifications, response coordination and incident records into one operational view.
        </p>
        <Link
          to="/articles/real-time-alerts-incident-management"
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          Read Topic 10 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default DroneSurveillanceAerialMonitoringPage;
