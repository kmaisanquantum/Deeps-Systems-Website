import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Anchor,
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  FileText,
  Info,
  Mail,
  Navigation,
  Radio,
  Ship,
  Timer,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import MaritimeTrackingIllustration from '../../components/articles/MaritimeTrackingIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'commercial-shipping', label: 'Commercial shipping' },
  { id: 'fishing-operations', label: 'Fishing operations' },
  { id: 'inter-island-transport', label: 'Inter-island transport' },
  { id: 'offshore-operations', label: 'Offshore and marine operations' },
  { id: 'challenges', label: 'Operational challenges and business consequence' },
  { id: 'technology-opportunity', label: 'The technology opportunity' },
  { id: 'png-context', label: 'PNG industry context and conclusion' },
];

const commercialShipping = [
  'Commercial shipping movements.',
  'Port and harbour operations.',
  'Cargo transportation.',
  'Marine logistics.',
];

const fishingOperations = [
  'Commercial fishing vessels.',
  'Vessel movement monitoring.',
  'Fishing operational activities.',
  'Maritime surveillance.',
];

const interIslandTransport = [
  'Passenger boats.',
  'Commercial transport vessels.',
  'Inter-island routes.',
  'Coastal transportation.',
];

const offshoreOperations = [
  'Private and commercial boats.',
  'Offshore operations.',
  'Marine logistics.',
  'Coastal and maritime activities.',
];

const challenges = [
  'Limited visibility of vessel movements.',
  'Difficulty consolidating vessel location information.',
  'Monitoring vessels operating across different routes.',
  'Separate tracking arrangements for different vessels.',
  'Difficulty obtaining a consolidated picture of maritime activities.',
];

const technologyItems = [
  'Automatic Identification System (AIS).',
  'Vessel tracking solutions.',
  'Vessel location monitoring.',
  'Vessel movement history.',
  'Centralised maritime monitoring.',
];

const consequences: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Operational oversight',
    description: 'Managers may need to check several sources before understanding where vessels are and what they are doing.',
    icon: Eye,
  },
  {
    title: 'Surveillance coordination',
    description: 'Coastal, fishing and shipping activity can be harder to coordinate when each vessel group uses a separate view.',
    icon: Radio,
  },
  {
    title: 'Movement verification',
    description: 'A vessel’s previous route and timing may be difficult to confirm without a consolidated movement record.',
    icon: FileText,
  },
  {
    title: 'Response planning',
    description: 'Response teams may have less information for deciding which vessel or coastal resource is closest to an event.',
    icon: Navigation,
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

const BoatVesselMaritimeTrackingPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 5 — Topic 05"
    title="Boat, Vessel & Maritime Tracking – Do You Know Where Your Vessels Are?"
    subtitle="How available vessel tracking information can support maritime visibility, movement history and centralised monitoring in Papua New Guinea."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<MaritimeTrackingIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/gps-fleet-vehicle-tracking"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 04
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            GPS Fleet &amp; Vehicle Tracking
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How real-time vehicle visibility, movement history and operational accountability can support security fleets.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/coastal-sea-surveillance"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Next · Topic 06
            </span>
            <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            Coastal &amp; Sea Surveillance
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            The challenges of monitoring extensive coastal and maritime areas, and why wider surveillance matters.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'Boat, Vessel & Maritime Tracking | WasMan',
      description:
        'Explore how boat, vessel and maritime tracking can improve maritime visibility, movement history and centralised monitoring for operators in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/boat-vessel-maritime-tracking',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Boat, Vessel & Maritime Tracking – Do You Know Where Your Vessels Are?',
        description:
          'Explore how boat, vessel and maritime tracking can improve maritime visibility, movement history and centralised monitoring for operators in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/boat-vessel-maritime-tracking',
        about: ['Maritime tracking', 'Vessel tracking', 'AIS', 'Maritime surveillance', 'Papua New Guinea'],
        articleSection: 'Part 1 — PNG-specific pain points and marketing angles',
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'WasMan Product Knowledge',
        },
      },
    }}
  >
    <ArticleSection
      id="commercial-shipping"
      number="A"
      eyebrow="Maritime operational environments"
      title="Commercial shipping"
    >
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          Papua New Guinea is a maritime nation.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Our economy, communities, transportation networks and industries depend heavily on the movement of vessels across our waters.
        </p>
        <p className="mt-3 text-sm font-semibold leading-relaxed text-[#0b3a6f] dark:text-sky-100">
          But how effectively are vessels being monitored across our maritime environment?
        </p>
      </div>
      <p>
        Maritime operations are not a single activity. They include commercial shipping, fishing, inter-island transport and offshore
        operations. Each environment has different vessel types, routes and operational priorities.
      </p>
      <Checklist
        title="Commercial shipping"
        icon={Ship}
        items={commercialShipping}
        note="Commercial shipping can involve scheduled movements, port calls, cargo operations and marine logistics. Visibility depends on the information available from vessels, operators and port systems."
      />
      <p>
        A shipping operator may need to know when a vessel is approaching a port, whether it has departed and how its movement relates
        to cargo or logistics schedules. A security team may need the same information when coordinating port or coastal activity.
      </p>
    </ArticleSection>

    <ArticleSection
      id="fishing-operations"
      number="B"
      eyebrow="Maritime operational environments"
      title="Fishing operations"
    >
      <p>
        Fishing operations cover commercial fishing vessels, coastal fishing activity and the movement of vessels between fishing areas,
        ports and processing locations.
      </p>
      <Checklist
        title="Fishing operations"
        icon={Waves}
        items={fishingOperations}
        note="Fishing activity may involve routine movement, operational areas and surveillance requirements. Available vessel information can help build a clearer picture, but it depends on what each vessel is equipped to report."
      />
      <p>
        Vessel movement monitoring can support operational awareness, while maritime surveillance can help identify activity that may
        require attention. The value comes from bringing available information together, not from assuming that every vessel is visible.
      </p>
    </ArticleSection>

    <ArticleSection
      id="inter-island-transport"
      number="C"
      eyebrow="Maritime operational environments"
      title="Inter-island transport"
    >
      <p>
        Inter-island transport connects communities, businesses and services across coastal and island routes. Passenger boats and
        commercial transport vessels may operate on regular schedules or respond to changing demand.
      </p>
      <Checklist
        title="Inter-island transport"
        icon={Navigation}
        items={interIslandTransport}
        note="Inter-island routes can span long distances and multiple stops. A consolidated view can help operators understand route activity and maintain a record of vessel movements."
      />
      <p>
        Coastal transportation may involve small operators, mixed vessel types and limited reporting infrastructure. A practical
        monitoring approach needs to account for those conditions rather than assuming a uniform level of equipment.
      </p>
    </ArticleSection>

    <ArticleSection
      id="offshore-operations"
      number="D"
      eyebrow="Maritime operational environments"
      title="Offshore and marine operations"
    >
      <p>
        Offshore and marine operations include private and commercial boats, offshore support activity, marine logistics and other
        coastal or maritime work.
      </p>
      <Checklist
        title="Offshore and marine operations"
        icon={Anchor}
        items={offshoreOperations}
        note="Offshore activity may involve vessels operating beyond routine coastal routes. Visibility can depend on vessel equipment, communications coverage and the information shared by operators."
      />
      <p>
        These operations can involve multiple vessels, sites and schedules. A centralised view can help management see how available
        vessel information relates to the wider maritime operation.
      </p>
    </ArticleSection>

    <ArticleSection
      id="challenges"
      number="E"
      eyebrow="Operational challenges and business consequence"
      title="Fragmented vessel information limits the maritime picture"
    >
      <p>
        Maritime visibility is not only a question of whether a vessel can be tracked. It is also a question of whether the available
        information can be consolidated and used by the people responsible for operations.
      </p>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Common operational challenges</h3>
        </div>
        <ul className="space-y-2">
          {challenges.map((challenge) => (
            <li key={challenge} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>{challenge}</span>
            </li>
          ))}
        </ul>
      </div>
      <h3 className="pt-2 font-montserrat text-xl font-bold text-gray-900 dark:text-white">The business consequence</h3>
      <p>
        Fragmented vessel tracking information can make it difficult for marine operators and security teams to obtain a consolidated
        picture of vessel movements. Information may be available, but not in one view that supports coordination, oversight and
        response.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {consequences.map((consequence) => {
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
      id="technology-opportunity"
      number="F"
      eyebrow="The technology opportunity"
      title="Available vessel information can come into one monitoring environment"
    >
      <p>
        Maritime visibility can be improved by bringing available vessel tracking information into one centralised monitoring
        environment. The objective is not to assume that every vessel can be seen, but to make the information that is available more
        useful.
      </p>
      <Checklist
        title="Vessel tracking information"
        icon={Radio}
        items={technologyItems}
        note="AIS and other vessel tracking sources can provide identity, location and movement information where the vessel is equipped, transmitting and within coverage."
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Radio className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">AIS</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Where a vessel is equipped and transmitting, AIS can provide identity and movement information.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Navigation className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Vessel tracking</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Available tracking sources can provide vessel location and movement data.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Waves className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Centralised monitoring</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Available vessel information can be viewed in one maritime monitoring environment.
          </p>
        </div>
      </div>
      <p>
        Not all vessels support AIS. AIS reception depends on equipment, transmission, coverage and data access. Not all tracking
        systems are compatible. The practical scope is confirmed during solution design.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The maritime visibility proposition</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “PNG is a maritime nation. Vessel visibility matters. Bring boat, vessel and maritime tracking information into a
              centralised monitoring environment.”
            </p>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on capability status</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          WasMan is a security and surveillance technology integration platform. This article describes the platform vision and intended
          maritime tracking capability. It does not confirm that every vessel, AIS source or tracking system is currently integrated,
          available or certified. Capability status is confirmed during solution design.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="png-context"
      number="G"
      eyebrow="PNG industry context and conclusion"
      title="Maritime visibility matters for PNG operators"
    >
      <p>
        Papua New Guinea’s maritime environment includes commercial shipping, fishing, inter-island transport and offshore operations.
        These activities are important to communities, businesses and security operations, but they are spread across extensive coastal
        and maritime areas.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1e6bb8] dark:text-sky-300">Industry context</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “The National Fisheries Authority (NFA) identifies vessel monitoring, surveillance coordination and reliable vessel movement
          intelligence as important operational requirements.”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
          This reference is presented as industry context. It does not imply that WasMan is endorsed by, affiliated with or certified by
          the National Fisheries Authority.
        </p>
      </div>
      <p>
        A consolidated maritime view can help operators and security teams see available vessel information in one place. It does not
        replace local knowledge, official systems or operational judgement. It gives decision-makers a clearer starting point.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">LinkedIn engagement question</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “How does your organisation currently monitor and track its vessels? Are you using separate tracking systems or a centralised
          monitoring platform?”
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          We invite maritime operators, shipping companies, fishing businesses and security professionals to share their experience.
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
        {['Maritime operators', 'Shipping companies', 'Fishing businesses', 'Security professionals'].map((tag) => (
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
          '#MaritimeSecurity',
          '#VesselTracking',
          '#AIS',
          '#MarineTechnology',
          '#MaritimeSurveillance',
          '#FleetTracking',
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
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          In our next topic, we will explore Coastal &amp; Sea Surveillance and the challenges of monitoring extensive coastal and
          maritime areas.
        </p>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default BoatVesselMaritimeTrackingPage;
