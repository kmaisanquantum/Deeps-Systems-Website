import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  Eye,
  FileText,
  Info,
  Mail,
  MapPin,
  Navigation,
  Radar,
  Radio,
  Timer,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import CoastalSurveillanceIllustration from '../../components/articles/CoastalSurveillanceIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'coastal-scale', label: 'The coastal monitoring problem' },
  { id: 'designated-locations', label: 'Monitoring designated locations' },
  { id: 'remote-visibility', label: 'Remote areas and unusual activity' },
  { id: 'coordination', label: 'Coordination and information sharing' },
  { id: 'nfa-context', label: 'NFA context and business consequence' },
  { id: 'technology-opportunity', label: 'The technology opportunity' },
  { id: 'conclusion', label: 'Conclusion and next topic' },
];

const scaleFactors: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Extensive coastline',
    description: 'Long coastlines, islands, bays and landing points create many possible areas of activity.',
    icon: Waves,
  },
  {
    title: 'Maritime boundaries',
    description: 'A large Exclusive Economic Zone and areas of maritime interest extend far beyond the shoreline.',
    icon: Navigation,
  },
  {
    title: 'Dispersed operations',
    description: 'Monitoring teams, patrols and partner organisations may be based in different locations.',
    icon: MapPin,
  },
];

const designatedLocations = [
  'Monitoring designated coastal locations.',
  'Port and harbour approaches.',
  'Remote bays and landing points.',
  'Island and coastal routes.',
];

const remoteChallenges = [
  'Limited visibility of activity in remote areas.',
  'Identifying unusual activity from available surveillance sources.',
  'Gaps in coverage across large coastal areas.',
  'Reliance on manual reports and isolated observations.',
];

const coordinationItems = [
  'Coordinating available surveillance information.',
  'Sharing information between monitoring teams.',
  'Maintaining a common operational picture.',
  'Directing patrols or response teams.',
];

const consequences: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Access to information',
    description: 'Teams may need to check separate sources before they can understand what is happening in an area.',
    icon: Eye,
  },
  {
    title: 'Coordination',
    description: 'Monitoring teams and partner organisations may not be working from the same operational picture.',
    icon: Radio,
  },
  {
    title: 'Coverage confidence',
    description: 'It is harder to know which areas are being watched and which depend on occasional patrols or reports.',
    icon: Radar,
  },
  {
    title: 'Response planning',
    description: 'Available patrols and response resources may be directed with less information than they could have.',
    icon: Navigation,
  },
];

const technologySources = [
  'Coastal cameras and remote video.',
  'Radar and vessel tracking, where available.',
  'Sensors and alarms.',
  'Patrol and incident reports.',
  'Partner or community information.',
];

const technologySteps: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Collect available sources',
    description: 'Use the surveillance information that is available for each location.',
    icon: Camera,
  },
  {
    title: 'Bring it into one view',
    description: 'Consolidate available information in a centralised monitoring environment.',
    icon: Radar,
  },
  {
    title: 'Coordinate the response',
    description: 'Share the operational picture with monitoring teams and response personnel.',
    icon: Radio,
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

const CoastalSeaSurveillancePage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 6 — Topic 06"
    title="Coastal & Sea Surveillance – How Well Can You Monitor Your Coastline?"
    subtitle="How available surveillance sources can improve visibility, coordination and coverage across Papua New Guinea’s coastal and maritime areas."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<CoastalSurveillanceIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/boat-vessel-maritime-tracking"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 05
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Boat, Vessel &amp; Maritime Tracking
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How available vessel tracking information can support maritime visibility, movement history and centralised monitoring.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/cctv-ip-camera-integration"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Next · Topic 07
            </span>
            <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            CCTV &amp; IP Camera Integration
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How existing CCTV infrastructure and IP cameras can be connected for centralised monitoring and remote visibility.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'Coastal & Sea Surveillance | WasMan',
      description:
        'Explore how integrating available surveillance technologies can improve coastal and maritime visibility for security teams in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/coastal-sea-surveillance',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Coastal & Sea Surveillance – How Well Can You Monitor Your Coastline?',
        description:
          'Explore how integrating available surveillance technologies can improve coastal and maritime visibility for security teams in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/coastal-sea-surveillance',
        about: ['Coastal surveillance', 'Sea surveillance', 'Maritime surveillance', 'Surveillance technology', 'Papua New Guinea'],
        articleSection: 'Part 1 — PNG-specific pain points and marketing angles',
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'WasMan Platform Articles',
        },
      },
    }}
  >
    <ArticleSection
      id="coastal-scale"
      number="A"
      eyebrow="The problem"
      title="PNG’s coastline is extensive, dispersed and difficult to monitor"
    >
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          Papua New Guinea has extensive coastlines, islands and maritime boundaries. Monitoring large coastal and maritime areas is
          operationally challenging.
        </p>
      </div>
      <p>
        Coastal surveillance is not a single task. It includes watching designated locations, understanding activity in remote areas,
        coordinating available information and sharing what is known with the teams responsible for response.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {scaleFactors.map((factor) => {
          const FactorIcon = factor.icon;
          return (
            <div key={factor.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <FactorIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{factor.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{factor.description}</p>
            </div>
          );
        })}
      </div>
      <p>
        The result is a large operational area with many possible points of interest. A practical surveillance approach needs to make
        the best use of the information that is available, rather than assuming that every area can be watched in the same way.
      </p>
    </ArticleSection>

    <ArticleSection
      id="designated-locations"
      number="B"
      eyebrow="Operational challenges"
      title="Monitoring designated coastal locations"
    >
      <p>
        Some coastal locations are more important than others. Ports, harbours, facilities, communities and known routes may need
        regular attention because of their operational or security significance.
      </p>
      <Checklist
        title="Designated coastal locations"
        icon={MapPin}
        items={designatedLocations}
        note="Designated locations can be monitored with available cameras, sensors, patrols and reporting. Coverage depends on the infrastructure and resources available at each location."
      />
      <p>
        A monitoring team may need to compare activity across several locations, not just watch one site. That requires a way to bring
        observations together and understand which locations are covered, which are not and where more information is needed.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A coverage question</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Which designated locations can we see now, and which depend on occasional patrols, reports or partner information?
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="remote-visibility"
      number="C"
      eyebrow="Operational challenges"
      title="Remote areas and unusual activity are harder to see"
    >
      <p>
        Remote coastal areas may have limited infrastructure, connectivity and regular patrol coverage. Activity in those areas can be
        difficult to observe consistently.
      </p>
      <Checklist
        title="Remote visibility"
        icon={Eye}
        items={remoteChallenges}
        note="Available surveillance sources can help, but they may not cover every area. The practical question is not only what is visible, but how quickly unusual activity can be identified and shared."
      />
      <p>
        Identifying unusual activity depends on knowing what normal activity looks like for a location, a route or a time of day. It
        also depends on having a way to compare observations from different sources and different teams.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          A surveillance picture is most useful when it helps a team notice what has changed, not only what is visible.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="coordination"
      number="D"
      eyebrow="Operational challenges"
      title="Information must be coordinated and shared"
    >
      <p>
        Coastal surveillance involves more than watching an area. It involves coordinating what different teams and sources have seen,
        sharing that information and directing a response when it is needed.
      </p>
      <Checklist
        title="Coordination and information sharing"
        icon={Radio}
        items={coordinationItems}
        note="Separate observations become more useful when monitoring teams can share them in a common operational picture and act on the same information."
      />
      <p>
        Different teams may use different systems, reporting methods and communication channels. When those arrangements are not
        connected, information can remain isolated even when it is available somewhere in the organisation.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">From separate reports to a shared view</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          A camera observation, a patrol report and a vessel movement may describe the same event. A shared view helps teams connect
          those pieces instead of treating them as separate records.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="nfa-context"
      number="E"
      eyebrow="PNG industry context and business consequence"
      title="Resources, technology and interagency cooperation matter"
    >
      <p>
        Effective surveillance of a large maritime environment depends on more than equipment. It also depends on resources,
        technology and cooperation between the organisations responsible for monitoring and response.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1e6bb8] dark:text-sky-300">Industry context</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “The National Fisheries Authority (NFA) identifies the need for financial resources, technology and interagency cooperation to
          support effective surveillance of PNG’s extensive Exclusive Economic Zone.”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
          This reference is presented as industry context. It does not imply that WasMan is endorsed by, affiliated with or certified by
          the National Fisheries Authority.
        </p>
      </div>
      <h3 className="pt-2 font-montserrat text-xl font-bold text-gray-900 dark:text-white">The business consequence</h3>
      <p>
        Surveillance teams need better access to available information and improved coordination. When information is scattered across
        sources, teams may spend more time gathering it and less time using it.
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
      title="Integrating available surveillance technologies"
    >
      <p>
        Coastal security requires more than physical patrols. Integrating available surveillance technologies can improve visibility
        across PNG’s maritime environment.
      </p>
      <p>
        The objective is to bring available sources into one monitoring environment so that monitoring teams can see more of the
        operational picture, share it and coordinate a response.
      </p>
      <Checklist
        title="Available surveillance sources"
        icon={Camera}
        items={technologySources}
        note="The available mix will differ by location. Cameras, radar, vessel tracking, sensors and reports are examples of sources that may contribute, where they are available."
      />
      <div className="grid gap-3 sm:grid-cols-3">
        {technologySteps.map((step) => {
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
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The coastal surveillance proposition</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “Coastal security requires more than physical patrols. Integrating available surveillance technologies can improve
              visibility across PNG’s maritime environment.”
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
          coastal surveillance capability. It does not confirm that every camera, sensor, radar, vessel tracking source or partner system
          is currently integrated, available or certified. Coverage depends on infrastructure, connectivity, data access and
          interagency arrangements. Capability status is confirmed during solution design.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="conclusion"
      number="G"
      eyebrow="Conclusion and next topic"
      title="Better visibility starts with better use of available information"
    >
      <p>
        Coastal and sea surveillance is a coordination challenge as much as a technology challenge. PNG’s coastal and maritime areas are
        extensive, and no single source can provide a complete picture everywhere.
      </p>
      <p>
        Integrating available surveillance information can help monitoring teams see more, share more and coordinate a response with
        better context. The practical value comes from making the available information easier to use.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">LinkedIn engagement question</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “How does your organisation coordinate coastal surveillance information across teams and locations?”
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          We invite maritime operators, security teams, monitoring teams and technology partners to share their experience.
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
        {['Maritime operators', 'Security teams', 'Monitoring teams', 'Technology partners'].map((tag) => (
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
          '#CoastalSurveillance',
          '#MaritimeSecurity',
          '#SeaSurveillance',
          '#MaritimeDomainAwareness',
          '#SurveillanceTechnology',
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
        <p className="font-montserrat text-lg font-bold leading-snug text-gray-900 dark:text-white">
          Next topic: #WasMan 1.7 | CCTV &amp; IP Camera Integration
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          The series continues with a closer look at how camera integration can extend visibility across sites, facilities and
          monitored areas.
        </p>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default CoastalSeaSurveillancePage;
