import React from 'react';
import { Link } from 'react-router-dom';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  Bell,
  Boxes,
  Building2,
  Camera,
  Check,
  Eye,
  Factory,
  FileText,
  Info,
  Layers,
  Link2,
  Mail,
  MapPin,
  MapPinned,
  Network,
  Radio,
  ShieldCheck,
  Ship,
  Timer,
  Unplug,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import FragmentedSecurityIllustration from '../../components/articles/FragmentedSecurityIllustration';
import FragmentedVsUnifiedComparison from '../../components/articles/FragmentedVsUnifiedComparison';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'opening', label: 'The hidden problem' },
  { id: 'fragmented-systems', label: 'Understanding fragmentation' },
  { id: 'operational-challenges', label: 'Five operational challenges' },
  { id: 'papua-new-guinea', label: 'The Papua New Guinea context' },
  { id: 'integration-opportunity', label: 'The integration opportunity' },
  { id: 'where-wasman-fits', label: 'Where WasMan fits' },
  { id: 'conclusion', label: 'Conclusion and call to action' },
];

const scenarioSystems: { label: string; detail: string; icon: LucideIcon; accent: string }[] = [
  {
    label: 'GPS vehicle tracking',
    detail: 'One application for vehicle locations, patrol routes and geofence events.',
    icon: MapPin,
    accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-300',
  },
  {
    label: 'CCTV monitoring',
    detail: 'Another system for camera feeds, recordings and site observation.',
    icon: Camera,
    accent: 'bg-violet-500/10 text-violet-600 dark:text-violet-300',
  },
  {
    label: 'Access control',
    detail: 'Door, gate and restricted-area events managed independently.',
    icon: ShieldCheck,
    accent: 'bg-amber-500/10 text-amber-600 dark:text-amber-300',
  },
  {
    label: 'Alarms',
    detail: 'Intrusion and perimeter alerts arriving through separate notification channels.',
    icon: Bell,
    accent: 'bg-rose-500/10 text-rose-600 dark:text-rose-300',
  },
  {
    label: 'Incident reports',
    detail: 'Reports kept in spreadsheets, email threads or messaging applications.',
    icon: FileText,
    accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  },
];

const challenges: {
  number: string;
  title: string;
  icon: LucideIcon;
  body: string[];
}[] = [
  {
    number: '1',
    title: 'Disconnected information',
    icon: Unplug,
    body: [
      'Information is spread across different systems. A manager may know that a vehicle moved, a camera recorded an event and a guard responded, but those facts live in different places.',
      'Without a shared operational picture, assembling the full story can depend on manual checks, phone calls and copied updates.',
    ],
  },
  {
    number: '2',
    title: 'Limited operational visibility',
    icon: Eye,
    body: [
      'Managers may need to switch between applications to understand what is happening across different locations. Visibility becomes a task of assembling screens rather than reading one view.',
      'When a team is responsible for several sites, this can make it harder to compare activity, spot patterns and decide where attention is needed.',
    ],
  },
  {
    number: '3',
    title: 'Slower coordination',
    icon: Timer,
    body: [
      'Responding to an incident may involve contacting multiple people and checking several systems. The control room may see an alarm, the fleet supervisor may see the vehicle location, and the site team may have the camera view.',
      'Coordinating those inputs takes time. In a time-sensitive situation, every extra step between noticing an event and acting on it matters.',
    ],
  },
  {
    number: '4',
    title: 'Difficult reporting and analysis',
    icon: Layers,
    body: [
      'Consolidating information from GPS, CCTV, alarms and incident reports can require manual effort. Reports may be assembled from exports, messages and spreadsheets.',
      'That can make trends, repeat issues and response times harder to see. It can also make it more difficult to give clients or management a clear account of what happened.',
    ],
  },
  {
    number: '5',
    title: 'Increasing operational complexity',
    icon: Network,
    body: [
      'As security operations expand across more locations, vehicles and technologies, managing separate systems can become increasingly demanding. Each new site or device can add another login, alert channel and record to reconcile.',
      'The challenge is not only the number of tools. It is the operational overhead of keeping them aligned as the organisation grows.',
    ],
  },
];

const pngEnvironments: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Commercial properties',
    description:
      'Multiple entrances, cameras, access control and guard posts. Separate systems can make it harder to see a single event across the premises and coordinate a response.',
    icon: Building2,
  },
  {
    title: 'Warehouses and logistics operations',
    description:
      'Gate activity, vehicle movements, camera coverage and incident records. Integration can help connect yard activity with fleet and security information.',
    icon: Boxes,
  },
  {
    title: 'Ports and maritime facilities',
    description:
      'Vessels, coastal approaches and site security. Maritime tracking and coastal surveillance may depend on compatible data sources, camera coverage and site infrastructure.',
    icon: Anchor,
  },
  {
    title: 'Industrial and mining sites',
    description:
      'Large perimeters, remote assets, access control and sensor coverage. Integrated alerts and incident records can support coordination across dispersed teams.',
    icon: Factory,
  },
  {
    title: 'Remote project locations',
    description:
      'Limited connectivity and long distances. Remote video, sensors and alerts can help, but connectivity and site readiness are practical constraints.',
    icon: MapPinned,
  },
  {
    title: 'Geographically dispersed operations',
    description:
      'Multiple branches, sites or regions. A centralised view can help management compare activity and coordinate resources, while local teams retain operational control.',
    icon: Network,
  },
];

const statusStyles = {
  designed: {
    label: 'Designed to support',
    className: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  intended: {
    label: 'Intended to integrate',
    className: 'border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  potential: {
    label: 'Potential integration',
    className: 'border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
} as const;

type TechnologyStatus = keyof typeof statusStyles;

const technologyAreas: {
  title: string;
  description: string;
  icon: LucideIcon;
  status: TechnologyStatus;
}[] = [
  {
    title: 'GPS fleet and vehicle tracking',
    description:
      'Designed to support location, movement and geofence information for patrol vehicles and field assets, so vehicle activity can be considered alongside other security events.',
    icon: MapPin,
    status: 'designed',
  },
  {
    title: 'CCTV and IP cameras',
    description:
      'Intended to integrate compatible camera and recorder feeds into a shared monitoring view, subject to camera, recorder and network compatibility.',
    icon: Camera,
    status: 'intended',
  },
  {
    title: 'Boat and vessel tracking',
    description:
      'Potential integration with compatible vessel tracking or AIS data sources, subject to data availability, vendor access and operational requirements.',
    icon: Ship,
    status: 'potential',
  },
  {
    title: 'Maritime and coastal surveillance',
    description:
      'Potential integration of camera and sensor coverage for coastlines, harbours and approaches, subject to site infrastructure and connectivity.',
    icon: Waves,
    status: 'potential',
  },
  {
    title: 'Smart sensors and alarms',
    description:
      'Intended to connect compatible intrusion, perimeter and environmental sensors so that events can arrive in a more consistent operational view.',
    icon: Radio,
    status: 'intended',
  },
  {
    title: 'Access control',
    description:
      'Intended to integrate compatible door, gate and restricted-area events, subject to vendor access, system compatibility and agreed workflows.',
    icon: ShieldCheck,
    status: 'intended',
  },
  {
    title: 'Incident management and alerts',
    description:
      'Designed to support alert routing, incident records and response coordination in a shared operational environment.',
    icon: Bell,
    status: 'designed',
  },
];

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

const FragmentedSecuritySystemsPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 2 — Topic 02"
    title="The Problem of Fragmented Security Systems"
    subtitle="Why owning several security technologies is not the same as operating one connected security environment."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<FragmentedSecurityIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/introducing-unified-security-surveillance-platform"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 01
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Introducing a Unified Security &amp; Surveillance Platform
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            The vision behind WasMan and why modern security operations need more than a collection of separate systems.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read Topic 01 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/unified-security-operations"
          className="group flex flex-col rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl dark:border-emerald-500/20 dark:bg-emerald-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              Next · Topic 03
            </span>
            <ArrowRight className="h-4 w-4 text-emerald-600 transition group-hover:translate-x-1 dark:text-emerald-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
            Unified Security Operations
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How land, marine and aerial security activities can come together in one operational view, and why a consolidated picture
            matters for management.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
            Read Topic 03 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'The Problem of Fragmented Security Systems | WasMan',
      description:
        'Discover how fragmented GPS, CCTV, alarms and access control systems can affect security operations, and why technology integration matters in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/the-problem-of-fragmented-security-systems',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Problem of Fragmented Security Systems',
        description:
          'Discover how fragmented GPS, CCTV, alarms and access control systems can affect security operations, and why technology integration matters in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/the-problem-of-fragmented-security-systems',
        about: ['Fragmented security systems', 'Security operations', 'Security technology integration', 'Papua New Guinea'],
        articleSection: 'Part 1 — PNG-specific pain points and marketing angles',
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'WasMan Product Knowledge',
        },
      },
    }}
  >
    <ArticleSection id="opening" number="A" eyebrow="The hidden problem" title="The hidden problem in modern security operations">
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-amber-100">
          “You can have cameras, GPS trackers, alarms and access control systems — but do they work together?”
        </p>
      </div>
      <p>
        Many organisations invest in security technology one requirement at a time. Cameras are added for a site, a tracking system is
        introduced for the fleet, an alarm system is installed for a warehouse and access control is managed at the gate. Each decision may
        make sense on its own.
      </p>
      <p>
        The operational challenge appears when those systems continue to work as separate applications and monitoring environments. The
        technology may be present, but the information is not connected. Managers and security teams can end up assembling the operational
        picture manually.
      </p>
      <p>
        This article follows{' '}
        <Link
          to="/articles/introducing-unified-security-surveillance-platform"
          className="font-semibold text-[#1e6bb8] underline decoration-[#1e6bb8]/30 underline-offset-2 transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          Topic 01, which introduced the unified security and surveillance platform concept
        </Link>
        . It looks at the problem that makes integration relevant: fragmented security systems.
      </p>
    </ArticleSection>

    <ArticleSection id="fragmented-systems" number="B" eyebrow="Understanding fragmentation" title="What fragmented security systems mean">
      <p>
        Fragmented security systems are environments where different security technologies, information sources and operational processes
        work independently rather than sharing information through an integrated environment.
      </p>
      <p>
        Fragmentation is not usually a single decision. It can develop gradually as technology is added by different teams, at different
        times, for different sites. The result may be a set of tools that each perform a useful function but do not provide a shared
        operational view.
      </p>
      <p>
        Consider an illustrative security company managing five common technology areas. This is a scenario for discussion, not a claim about
        every security company in Papua New Guinea.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {scenarioSystems.map((system) => {
          const SystemIcon = system.icon;
          return (
            <div key={system.label} className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${system.accent}`}>
                <SystemIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">{system.label}</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{system.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          <strong className="text-gray-900 dark:text-white">A note on the scenario:</strong> this is an illustrative example. Some
          organisations may have fewer systems, some may have more, and some may already have partial integration. The purpose is to show
          how separate tools can create separate operational views, not to assume that every security company operates this way.
        </p>
      </div>
      <p>
        Fragmentation can also exist within one technology area. A company may use one camera platform at head office and another at a
        remote site, or one tracking platform for cars and a different one for vessels. Even when the same category of technology is used,
        the information may not be available in one place.
      </p>
    </ArticleSection>

    <ArticleSection id="operational-challenges" number="C" eyebrow="Five operational challenges" title="What fragmentation can look like day to day">
      <p>
        Fragmentation is not only a technical issue. It can affect how quickly a team understands an event, coordinates a response and
        records what happened. The five challenges below are common patterns to assess against your own environment.
      </p>
      <div className="space-y-3">
        {challenges.map((challenge) => {
          const ChallengeIcon = challenge.icon;
          return (
            <article key={challenge.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1e6bb8]/10 text-sm font-extrabold text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                  {challenge.number}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <ChallengeIcon className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">{challenge.title}</h3>
                  </div>
                  {challenge.body.map((paragraph, index) => (
                    <p key={`${challenge.title}-${index}`} className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A practical check</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          These challenges are not a checklist of failures. They are questions to ask when reviewing an operation: Where does the
          information live? Who can see it? How is an incident coordinated? What record is kept? Which systems already exist, and what can
          realistically be connected?
        </p>
      </div>
    </ArticleSection>

    <ArticleSection id="papua-new-guinea" number="D" eyebrow="The Papua New Guinea context" title="Different environments, different technology mixes">
      <p>
        Security operations in PNG can span very different environments. A single organisation may be responsible for a commercial office, a
        warehouse, a fleet, a coastal facility and a remote project location. Each environment can have its own constraints, equipment and
        operational priorities.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {pngEnvironments.map((environment) => {
          const EnvironmentIcon = environment.icon;
          return (
            <article key={environment.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                <EnvironmentIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{environment.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{environment.description}</p>
            </article>
          );
        })}
      </div>
      <p>
        Different environments may reasonably use different technologies. A port may depend on vessel tracking and coastal camera coverage.
        A warehouse may depend on access control, yard cameras and vehicle movement. A remote project site may depend on sensors, alerts and
        limited connectivity. The integration question is not whether every site should use the same tools. It is whether compatible
        systems can share information in a way that helps the organisation operate.
      </p>
      <p>
        Geography, connectivity, mixed equipment and vendor diversity are practical considerations in PNG. An integration approach should
        start with what is already in place, what is realistic to connect and what the operational team actually needs to see.
      </p>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          <strong className="text-gray-900 dark:text-white">Note:</strong> these are operational examples, not claims about every
          organisation in Papua New Guinea. The appropriate technology mix depends on the site, the risk profile and the agreed operating
          model.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection id="integration-opportunity" number="E" eyebrow="The integration opportunity" title="Owning several systems is not the same as operating one">
      <p>
        A security company can own several technologies and still operate them as separate environments. Integration is the difference
        between having the tools and having a shared way to use the information they produce.
      </p>
      <FragmentedVsUnifiedComparison />
      <p>
        In a fragmented environment, GPS tracking, CCTV monitoring, alarms and incident reports each lead to a separate application,
        channel or record. In an integrated vision, compatible technologies and information sources feed a centralised monitoring
        environment. The operational team can view events, coordinate a response and keep a record in one place.
      </p>
      <p>
        Integration does not mean every system must be replaced. It can mean connecting compatible existing systems, adding new capability
        where it is needed and designing a workflow that helps people use the information. The practical scope depends on the equipment,
        the network, vendor access, data formats and the operating model.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Link2 className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">The integration question</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Can compatible systems share the information that matters, in a form the operational team can use, without adding unnecessary
          complexity? That is the question WasMan is designed around.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection id="where-wasman-fits" number="F" eyebrow="Where WasMan fits" title="A platform approach to connecting compatible technologies">
      <p>
        WasMan is a security and surveillance technology integration platform. Its vision is to connect compatible security technologies and
        information sources and consolidate operational information into a centralised monitoring environment.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The platform vision</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              Connect compatible systems, consolidate operational information and improve visibility for security management.
            </p>
          </div>
        </div>
      </div>
      <p>
        The technology areas below describe where WasMan is intended to fit. They are a guide to the integration conversation, not a
        statement that every capability is available today. Availability depends on compatible equipment, site readiness, vendor access and
        the agreed solution design.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {technologyAreas.map((area) => {
          const AreaIcon = area.icon;
          const status = statusStyles[area.status];
          return (
            <article key={area.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                  <AreaIcon className="h-5 w-5" />
                </span>
                <span className={`rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] ${status.className}`}>
                  {status.label}
                </span>
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{area.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{area.description}</p>
            </article>
          );
        })}
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on capability status</p>
        </div>
        <ul className="space-y-2 text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          <li>This article distinguishes the platform vision from confirmed, deployed capability.</li>
          <li>It does not claim that every integration area is currently operational, certified or deployed.</li>
          <li>It does not claim customer deployments, performance results or certifications.</li>
          <li>Integration scope is confirmed during solution design and depends on compatible systems and site readiness.</li>
        </ul>
      </div>
      <Link
        to="/connected-solutions/wasman"
        className="inline-flex items-center gap-2 rounded-full bg-[#1e6bb8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0b3a6f]"
      >
        Explore the WasMan platform <ArrowRight className="h-4 w-4" />
      </Link>
    </ArticleSection>

    <ArticleSection id="conclusion" number="G" eyebrow="Conclusion and call to action" title="Integration matters">
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <p className="font-montserrat text-xl font-extrabold leading-snug md:text-2xl">
          “The objective is not simply to add more security technology. It is to make compatible existing and future technologies work better
          together.”
        </p>
      </div>
      <p>
        Fragmented systems can be useful individually, but they can also create extra work for the people responsible for security. The
        opportunity is to reduce the distance between the alert, the evidence, the response and the record.
      </p>
      <p>
        WasMan is positioned around that opportunity: a platform vision for connecting compatible technologies and consolidating operational
        information. It is not a claim that every system can be connected overnight. It is an invitation to assess what is already in place
        and what could work better together.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#1e6bb8]">The WasMan tagline</p>
        <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug text-[#0b3a6f] dark:text-sky-100">
          One Platform. One Dashboard. Complete Security Visibility.
        </p>
      </div>
      <p>
        We invite security companies, corporate security teams and technology providers to share their experiences. What challenges do you
        face when managing multiple security systems? Which systems would you like to see working together? What would a useful operational
        view look like for your team?
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-sm font-semibold text-[#0b3a6f] dark:text-sky-100">For feedback, partnerships and enquiries:</p>
        <a
          href="mailto:wokman@dspng.tech"
          className="mt-1 inline-flex items-center gap-2 text-lg font-extrabold text-[#1e6bb8] transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          <Mail className="h-5 w-5" /> wokman@dspng.tech
        </a>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Contact Deeps Systems to discuss a demonstration, pilot deployment or partnership.
        </p>
        <Link
          to="/contact"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1e6bb8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0b3a6f]"
        >
          Contact Deeps Systems <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 dark:bg-white/5 dark:text-slate-300">
          <Check className="h-3.5 w-3.5 text-emerald-500" /> Security companies
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 dark:bg-white/5 dark:text-slate-300">
          <Check className="h-3.5 w-3.5 text-emerald-500" /> Corporate security teams
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600 dark:bg-white/5 dark:text-slate-300">
          <Check className="h-3.5 w-3.5 text-emerald-500" /> Technology providers
        </span>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default FragmentedSecuritySystemsPage;
