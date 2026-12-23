import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  FileText,
  Fuel,
  Gauge,
  Info,
  Mail,
  MapPin,
  Navigation,
  Radio,
  Route,
  ShieldCheck,
  Timer,
  Truck,
  Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import GpsFleetIllustration from '../../components/articles/GpsFleetIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'vehicle-visibility', label: 'Vehicle visibility' },
  { id: 'movement-history', label: 'Movement and trip history' },
  { id: 'operational-accountability', label: 'Operational accountability' },
  { id: 'fuel-costs', label: 'Fuel and operational costs' },
  { id: 'png-context', label: 'PNG context and business consequence' },
  { id: 'technology-solution', label: 'The technology solution' },
  { id: 'conclusion', label: 'Conclusion and next topic' },
];

const visibilityItems = [
  'Real-time vehicle locations.',
  'Assigned vehicle locations.',
  'Operational vehicle movements.',
];

const tripHistoryItems = [
  'Historical vehicle movements.',
  'Previous trip records.',
  'Vehicle utilisation.',
];

const accountabilityItems = [
  'Authorised vehicle usage.',
  'Vehicle deployment.',
  'Movement verification.',
];

const fuelItems = [
  'Vehicle utilisation.',
  'Unusual vehicle movements.',
  'Fuel management information.',
];

const pngExamples = [
  'Security patrol vehicles travelling between client sites.',
  'Vehicles transporting security personnel.',
  'Supervisors attending incidents.',
  'Vehicles operating across multiple provinces.',
  'Difficulty verifying vehicle movements and trip history.',
];

const consequences: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Accountability',
    description: 'It becomes harder to verify who used a vehicle, where it went and whether the movement was authorised.',
    icon: ShieldCheck,
  },
  {
    title: 'Vehicle utilisation',
    description: 'Managers may not see which vehicles are underused, overused or repeatedly assigned to the same routes.',
    icon: Gauge,
  },
  {
    title: 'Response coordination',
    description: 'A supervisor may not know which vehicle is closest or available when an incident requires a response.',
    icon: Radio,
  },
  {
    title: 'Operating costs',
    description: 'Fuel, maintenance and unauthorised movement can be harder to identify without a reliable trip record.',
    icon: Wallet,
  },
];

const solutionSteps: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Vehicle tracking device',
    description: 'A compatible tracker reports the vehicle’s location and movement.',
    icon: Truck,
  },
  {
    title: 'Connectivity',
    description: 'The tracker sends data over a mobile or network connection.',
    icon: Radio,
  },
  {
    title: 'Central monitoring platform',
    description: 'Authorised users view locations, trips and operational information in one place.',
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

const GpsFleetVehicleTrackingPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 4 — Topic 04"
    title="GPS Fleet & Vehicle Tracking – Do You Know Where Your Security Vehicles Are?"
    subtitle="Real-time vehicle visibility, movement history and operational accountability for security fleets in Papua New Guinea."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<GpsFleetIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/unified-security-operations"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 03
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Unified Security Operations
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How land, marine and aerial security activities can come together in one operational view.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/boat-vessel-maritime-tracking"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Next · Topic 05
            </span>
            <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            Boat, Vessel &amp; Maritime Tracking
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            The importance of monitoring maritime movements and extending operational visibility beyond the land fleet.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'GPS Fleet & Vehicle Tracking | WasMan',
      description:
        'Explore how GPS fleet and vehicle tracking can improve vehicle visibility, movement history and operational accountability for security fleets in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/gps-fleet-vehicle-tracking',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'GPS Fleet & Vehicle Tracking – Do You Know Where Your Security Vehicles Are?',
        description:
          'Explore how GPS fleet and vehicle tracking can improve vehicle visibility, movement history and operational accountability for security fleets in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/gps-fleet-vehicle-tracking',
        about: ['GPS fleet tracking', 'Vehicle tracking', 'Fleet management', 'Security operations', 'Papua New Guinea'],
        articleSection: 'Part 1 — PNG-specific pain points and marketing angles',
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'WasMan Platform Articles',
        },
      },
    }}
  >
    <ArticleSection
      id="vehicle-visibility"
      number="A"
      eyebrow="Vehicle visibility"
      title="Vehicle visibility starts with three practical questions"
    >
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          A security fleet is mobile by nature. Vehicles leave the depot, travel between client sites, collect personnel, respond to
          incidents and return. Management needs to know where those vehicles are and how they are being used.
        </p>
      </div>
      <p>
        Vehicle visibility starts with three practical questions: Where is the vehicle now? Which site or task is it assigned to? How
        did it move between locations?
      </p>
      <Checklist
        title="Vehicle visibility"
        icon={MapPin}
        items={visibilityItems}
        note="A live location is useful. A location connected to an assignment and a movement record is more useful for day-to-day operations."
      />
      <p>
        Real-time vehicle locations help a supervisor answer the first question. Assigned vehicle locations connect the vehicle to a
        site, patrol or task. Operational vehicle movements show how the vehicle moves between assignments.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">The operational question</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Where is the vehicle, which site is it supporting and when did it arrive or leave? These are simple questions, but they can be
          difficult to answer when the information is held in different places.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="movement-history"
      number="B"
      eyebrow="Movement and trip history"
      title="Movement history turns a location into a record"
    >
      <p>
        A location at a single point in time is useful. A record of movement over time is more useful for accountability.
      </p>
      <Checklist
        title="Movement and trip history"
        icon={Route}
        items={tripHistoryItems}
        note="Trip records can show when a vehicle left a site, where it travelled and how long it stayed. That record supports review after an incident or a client query."
      />
      <p>
        Historical vehicle movements and previous trip records can show when a vehicle left a site, which route it took, when it arrived
        and how long it stayed. This supports verification after an incident or client query.
      </p>
      <p>
        Vehicle utilisation becomes easier to review when trips can be compared over time. Managers can identify vehicles that are
        underused, overused or repeatedly assigned to the same routes.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">From location to record</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          A live map shows where a vehicle is now. A trip history shows how it got there, how long it stayed and whether the movement
          matched the assignment.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="operational-accountability"
      number="C"
      eyebrow="Operational accountability"
      title="Operational accountability is more than tracking"
    >
      <p>
        Fleet visibility is not only about tracking. It is about accountability. A vehicle is a business asset, and its use should be
        connected to an assignment, a site and a responsible person.
      </p>
      <Checklist
        title="Operational accountability"
        icon={ShieldCheck}
        items={accountabilityItems}
        note="Accountability improves when authorised use, deployment and movement can be checked against a record instead of relying only on memory or informal updates."
      />
      <p>
        Authorised vehicle usage means a vehicle is used for the task it was assigned to. Vehicle deployment shows which vehicle was
        sent to which site. Movement verification allows a supervisor to confirm that the vehicle actually travelled where the record
        says it did.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          Accountability is easier when the movement record is available, consistent and connected to the operational assignment.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="fuel-costs"
      number="D"
      eyebrow="Fuel and operational costs"
      title="Fuel and operating costs follow vehicle use"
    >
      <p>
        Fuel and vehicle costs are operational costs. They are affected by how vehicles are used, how far they travel, how long they
        idle and whether movements are authorised.
      </p>
      <Checklist
        title="Fuel and operational costs"
        icon={Fuel}
        items={fuelItems}
        note="Utilisation data can help management ask better questions about fuel, maintenance and vehicle assignment. It does not replace fuel records, maintenance checks or financial controls."
      />
      <p>
        Vehicle utilisation can reveal patterns such as repeated long trips, excessive idle time or vehicles that are rarely used.
        Unusual vehicle movements can prompt a review. Where fuel management information is available, it can be considered alongside
        trip records.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A practical note</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Fuel data is one part of the picture. It is most useful when it can be reviewed alongside vehicle activity, trip records and
          the operating context.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="png-context"
      number="E"
      eyebrow="PNG context and business consequence"
      title="PNG fleets operate across distance and dispersed locations"
    >
      <p>
        In Papua New Guinea, security fleets often operate across long distances, varied road conditions and multiple provinces. A
        vehicle may leave one province, travel to a client site and return the same day, or support an operation in a remote location
        for several days.
      </p>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <Truck className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Practical PNG examples</h3>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {pngExamples.map((example) => (
            <li key={example} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{example}</span>
            </li>
          ))}
        </ul>
      </div>
      <p>
        These conditions make manual verification difficult. A supervisor may rely on radio calls, messages or paper trip sheets to
        understand where a vehicle has been. When those records are incomplete, it becomes harder to verify movement, compare
        utilisation or respond to a client question.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1e6bb8] dark:text-sky-300">Source reference</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “The RPNGC 2024 annual report identifies outdated systems, limited real-time fleet tracking, asset accountability, fuel
          management and geographically dispersed vehicle management as challenges.”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
          This reference is included as operational context, not as a claim about every security organisation.
        </p>
      </div>

      <h3 className="pt-2 font-montserrat text-xl font-bold text-gray-900 dark:text-white">The business consequence</h3>
      <p>
        Poor fleet visibility can affect accountability, vehicle utilisation, response coordination and operating costs. The effect is
        not only administrative. It can change how quickly a supervisor can verify a movement, assign a vehicle or explain an
        operational decision.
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
      id="technology-solution"
      number="F"
      eyebrow="The technology solution"
      title="GPS fleet tracking brings the fleet into one operational view"
    >
      <p>
        GPS fleet tracking provides geographical visibility of vehicles, movement history and operational information through a
        centralised monitoring platform.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {solutionSteps.map((step) => {
          const StepIcon = step.icon;
          return (
            <div key={step.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                <StepIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{step.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{step.description}</p>
            </div>
          );
        })}
      </div>
      <p>
        The objective is not simply to install trackers. It is to turn vehicle location data into operational information that
        supervisors and management can use. That includes live location, movement history, assigned sites and utilisation review in one
        operational view.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The fleet visibility proposition</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “Your security fleet is a business asset. Know where your vehicles are, monitor their movements and improve operational
              accountability through real-time GPS fleet tracking.”
            </p>
          </div>
        </div>
      </div>
      <p>
        GPS fleet tracking can support dispatch, patrol coordination, utilisation review and incident response. The practical scope
        depends on compatible trackers, installation, connectivity, data access and the agreed operating model.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A note on capability status</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          WasMan is a security and surveillance technology integration platform. This article describes the platform vision and intended
          GPS fleet tracking capability. It does not confirm that every integration is currently available, certified or deployed.
          Capability status is confirmed during solution design.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="conclusion"
      number="G"
      eyebrow="Conclusion and next topic"
      title="Fleet visibility is an operational capability"
    >
      <p>
        Fleet visibility is a practical operational capability. It helps management answer where vehicles are, how they are being used
        and whether movements match the assignment.
      </p>
      <p>
        For a security organisation, the value is not only in the map. It is in the record, the review and the ability to coordinate a
        response with better information.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">LinkedIn engagement question</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “What is the biggest challenge your organisation faces when managing operational vehicles?”
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          We welcome feedback, ideas and industry discussions.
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
        {['Security companies', 'Corporate security teams', 'Technology providers'].map((tag) => (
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
          '#GPSFleetTracking',
          '#VehicleTracking',
          '#FleetManagement',
          '#SecurityTechnology',
          '#SecurityManagement',
          '#TechnologyIntegration',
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
          In our next topic, we will explore Boat, Vessel &amp; Maritime Tracking and the importance of monitoring maritime movements in
          Papua New Guinea.
        </p>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default GpsFleetVehicleTrackingPage;
