import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Clock,
  Eye,
  Factory,
  FileText,
  Info,
  Layers,
  Link2,
  Mail,
  MapPinned,
  Network,
  Plane,
  Radar,
  ShieldCheck,
  Ship,
  Timer,
  Truck,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import UnifiedSecurityIllustration from '../../components/articles/UnifiedSecurityIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'opening', label: 'The growing complexity' },
  { id: 'land-operations', label: 'Land operations' },
  { id: 'marine-operations', label: 'Marine operations' },
  { id: 'aerial-operations', label: 'Aerial operations' },
  { id: 'the-challenge', label: 'The challenge' },
  { id: 'business-consequence', label: 'The business consequence' },
  { id: 'unified-concept', label: 'The unified concept' },
  { id: 'conclusion', label: 'Conclusion and next topic' },
];

const landOperations = [
  'Industrial and mining sites.',
  'Commercial properties.',
  'Security patrol vehicles.',
  'Warehouses and logistics operations.',
  'Remote infrastructure.',
];

const marineOperations = [
  'Commercial shipping.',
  'Fishing vessels.',
  'Ports and harbour operations.',
  'Inter-island transport.',
  'Coastal communities and maritime routes.',
];

const aerialOperations = [
  'Drone surveillance.',
  'Aerial inspections.',
  'Remote infrastructure monitoring.',
  'Large industrial and mining areas.',
  'Difficult-to-access locations.',
];

const challenges: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Operational coordination',
    description:
      'Land, marine and aerial activities may be managed by different teams. Coordinating a response can become harder when each team works from a different view.',
    icon: Network,
  },
  {
    title: 'Information sharing',
    description:
      'Important information can remain inside separate applications, spreadsheets, radio updates or paper records instead of reaching the people who need it.',
    icon: Link2,
  },
  {
    title: 'Management visibility',
    description:
      'Management may need to request updates from several teams before forming a complete picture of what is happening across the operation.',
    icon: Eye,
  },
  {
    title: 'Incident reporting',
    description:
      'When incidents are recorded in different places, preparing a consistent report can take additional time and effort.',
    icon: FileText,
  },
];

const consequences = [
  'A less complete view of security activity across different environments.',
  'More effort spent collecting and reconciling information.',
  'Slower awareness of events that affect more than one operational area.',
  'Greater difficulty comparing activity, trends and response performance.',
];

const domainCards: { title: string; detail: string; icon: LucideIcon; accent: string }[] = [
  {
    title: 'Land',
    detail: 'Sites, patrol vehicles, warehouses and remote infrastructure.',
    icon: Truck,
    accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  },
  {
    title: 'Marine',
    detail: 'Vessels, ports, coastal routes and maritime operations.',
    icon: Ship,
    accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-300',
  },
  {
    title: 'Aerial',
    detail: 'Drones, aerial inspection and wide-area monitoring.',
    icon: Plane,
    accent: 'bg-amber-500/10 text-amber-600 dark:text-amber-300',
  },
];

const OperationList: React.FC<{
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

const UnifiedSecurityOperationsPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 3 — Topic 03"
    title="Unified Security Operations"
    subtitle="How land, marine and aerial security activities can come together in one operational view."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<UnifiedSecurityIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/the-problem-of-fragmented-security-systems"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 02
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            The Problem of Fragmented Security Systems
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            Why owning several security technologies is not the same as operating one connected security environment.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read Topic 02 <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-[#0a0a0a]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
              Next · Topic 04
            </span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 dark:text-white">
            GPS Fleet &amp; Vehicle Tracking
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How real-time vehicle visibility can support security operations, patrol coordination and incident response.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">
            Coming next <Clock className="h-4 w-4" />
          </span>
        </article>
      </div>
    }
    seo={{
      title: 'Unified Security Operations | WasMan',
      description:
        'Explore how unified security operations can bring land, marine and aerial security activities into one centralised operational environment for Papua New Guinea organisations.',
      canonicalUrl: 'https://dspng.tech/articles/unified-security-operations',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Unified Security Operations',
        description:
          'Explore how unified security operations can bring land, marine and aerial security activities into one centralised operational environment for Papua New Guinea organisations.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/unified-security-operations',
        about: ['Unified security operations', 'Security technology integration', 'Land, marine and aerial security', 'Papua New Guinea'],
        articleSection: 'Part 1 — PNG-specific pain points and marketing angles',
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'WasMan Product Knowledge',
        },
      },
    }}
  >
    <ArticleSection id="opening" number="A" eyebrow="The growing complexity" title="Security operations are becoming more complex">
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          Security operations are becoming increasingly complex. Monitoring buildings, vehicles, vessels and remote operational
          environments requires different technologies.
        </p>
      </div>
      <p>
        But what happens when these different security activities need to work together?
      </p>
      <p>
        A security organisation may be responsible for a commercial property, a fleet of patrol vehicles, a warehouse, a coastal
        facility and a remote project location. Each environment has its own risks, equipment and operating rhythm. Each may also have
        its own monitoring system.
      </p>
      <p>
        The technology can be useful in each area. The challenge is that the information it produces may not come together in a form
        that helps management and operational teams see the wider picture.
      </p>
      <p>
        This article is the third in the WasMan product knowledge series. It follows{' '}
        <Link
          to="/articles/the-problem-of-fragmented-security-systems"
          className="font-semibold text-[#1e6bb8] underline decoration-[#1e6bb8]/30 underline-offset-2 transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          Topic 02, which examined the problem of fragmented security systems
        </Link>
        . It looks at what unified security operations means across land, marine and aerial environments.
      </p>
    </ArticleSection>

    <ArticleSection id="land-operations" number="B" eyebrow="Land operations" title="Security on land covers more than a perimeter fence">
      <p>
        Land operations are often the most visible part of a security organisation’s work. They cover fixed sites, mobile patrols and
        the movement of people and assets between locations.
      </p>
      <OperationList
        title="Land operations"
        icon={Truck}
        items={landOperations}
        note="Land security is not only about guarding a gate. It includes knowing where patrol vehicles are, which routes have been covered, which sites need attention and what happened during a shift."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
            Commercial and industrial sites may need access control, camera coverage, guard activity and incident records.
          </p>
        </div>
        <div className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <MapPinned className="mt-0.5 h-4 w-4 shrink-0 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
            Remote infrastructure can be harder to visit regularly, making remote monitoring and clear escalation paths more important.
          </p>
        </div>
      </div>
      <p>
        Land operations also involve movement. Patrol vehicles may cover several sites during a shift. A manager may need to know where a
        vehicle is, whether it reached a checkpoint and how its activity relates to an incident or a client request.
      </p>
    </ArticleSection>

    <ArticleSection id="marine-operations" number="C" eyebrow="Marine operations" title="Marine operations add distance, coastal conditions and different assets">
      <p>
        Marine operations introduce a different set of conditions. Vessels may operate across long distances, along coastlines, between
        islands or within ports and harbour areas. Visibility can depend on vessel reporting, coastal observations and communication with
        crews.
      </p>
      <OperationList
        title="Marine operations"
        icon={Ship}
        items={marineOperations}
        note="Marine security may involve vessel location, movement records, port activity and coastal monitoring. The operational picture can be spread across different teams and reporting methods."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <Waves className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />
          <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
            Coastal and harbour environments can require awareness of vessel movement, approaches and site activity.
          </p>
        </div>
        <div className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <Radar className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />
          <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
            A unified view can help connect maritime activity with land-based response teams and management reporting.
          </p>
        </div>
      </div>
      <p>
        Marine operations are not simply land operations on water. They involve different asset types, different communication
        constraints and a different operating tempo. A useful security platform needs to recognise those differences while still
        providing a shared operational picture.
      </p>
    </ArticleSection>

    <ArticleSection id="aerial-operations" number="D" eyebrow="Aerial operations" title="Aerial monitoring extends visibility beyond the ground">
      <p>
        Aerial operations can extend visibility across large areas, difficult terrain and locations that are hard to reach by road or
        boat. Drone surveillance and aerial inspection can support patrol planning, site assessment and wide-area awareness.
      </p>
      <OperationList
        title="Aerial operations"
        icon={Plane}
        items={aerialOperations}
        note="Aerial activity may include planned missions, inspection flights and response support. The value depends on clear tasking, safe operations and a record of what was observed."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <Factory className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
          <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
            Large industrial and mining areas may benefit from aerial inspection where ground access is limited or time-consuming.
          </p>
        </div>
        <div className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
          <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
            Aerial observations become more useful when they can be linked to the site, incident or response activity they support.
          </p>
        </div>
      </div>
      <p>
        Aerial operations also introduce coordination questions. A drone mission may support a land patrol, a coastal search or a site
        inspection. Without a shared operational view, the mission record and the related security activity can remain separate.
      </p>
    </ArticleSection>

    <ArticleSection id="the-challenge" number="E" eyebrow="The challenge" title="Different technologies can create different operational views">
      <p>
        Different environments require different monitoring technologies. That is expected. The difficulty is not simply the number of
        technologies. It is how the information they produce is managed.
      </p>
      <p>
        Operational information is often distributed across different teams, locations and technology systems. A land supervisor may
        have vehicle updates, a marine team may have vessel reports, an aerial operator may have mission records, and management may
        receive a separate summary. Each view can be useful on its own.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {challenges.map((challenge) => {
          const ChallengeIcon = challenge.icon;
          return (
            <article key={challenge.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <ChallengeIcon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 text-base font-bold text-gray-900 dark:text-white">{challenge.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{challenge.description}</p>
            </article>
          );
        })}
      </div>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">A practical question</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Where does the information live today? Who can see it? How is an incident coordinated across teams? What record is kept? These
          questions help identify where integration could make a practical difference.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection id="business-consequence" number="F" eyebrow="The business consequence" title="A distributed picture makes management harder">
      <p>
        Operational information distributed across separate systems makes it difficult for management to obtain a consolidated picture of
        security activities. The organisation may have the information it needs, but not in one place or in a form that supports timely
        decisions.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#1e6bb8]">The business consequence</p>
        <p className="mt-1 font-montserrat text-lg font-extrabold leading-snug text-[#0b3a6f] dark:text-sky-100">
          When security information is spread across separate systems, management visibility depends on manual collection and
          reconciliation.
        </p>
      </div>
      <ul className="space-y-2">
        {consequences.map((consequence) => (
          <li key={consequence} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <span>{consequence}</span>
          </li>
        ))}
      </ul>
      <p>
        This is not only an administrative issue. It can affect how quickly management becomes aware of a developing situation, how
        confidently resources are assigned and how clearly security activity is reported to clients or senior stakeholders.
      </p>
      <p>
        A consolidated view does not remove the need for local knowledge or operational judgement. It gives managers a better starting
        point for both.
      </p>
    </ArticleSection>

    <ArticleSection id="unified-concept" number="G" eyebrow="The unified concept" title="One operational environment across land, marine and aerial activity">
      <p>
        Imagine bringing land, marine and aerial security activities into one centralised operational environment. One environment where
        management can obtain greater visibility across different security operations.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {domainCards.map((domain) => {
          const DomainIcon = domain.icon;
          return (
            <div key={domain.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${domain.accent}`}>
                <DomainIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{domain.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{domain.detail}</p>
            </div>
          );
        })}
      </div>
      <p>
        The objective is not simply to acquire more technology. It is to make existing and future security technologies work better
        together. That means connecting compatible information sources, creating a shared operational view and supporting coordination
        between the teams responsible for each environment.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The unified security operations concept</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “PNG&apos;s security environment extends beyond buildings and perimeter fences. Security operations require visibility
              across land, marine and aerial environments. Unified monitoring brings these operational capabilities into one
              environment.”
            </p>
          </div>
        </div>
      </div>
      <p>
        Unified security operations do not mean every team, site or asset must work in the same way. They mean the information that
        matters can be seen, understood and acted on across the operation. The practical scope depends on the systems already in place,
        the operating model and the outcomes the organisation needs.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">The integration question</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Can compatible systems share the information that matters, in a form the operational team can use, without adding unnecessary
          complexity? That is the question unified security operations is designed around.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection id="conclusion" number="H" eyebrow="Conclusion and next topic" title="Unified visibility is an operational capability">
      <p>
        Security operations across land, marine and aerial environments are connected by more than technology. They are connected by
        decisions, people and response. A unified operational view can help management and security teams work from a more complete
        picture instead of assembling one manually.
      </p>
      <p>
        The objective is not simply to add more systems. It is to make the information from existing and future systems more useful to
        the people responsible for security.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">LinkedIn engagement question</p>
        </div>
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “If you were managing security operations across land, marine and aerial environments, would you prefer separate monitoring
          systems or one unified operational platform?”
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
        {[
          'Security companies',
          'Corporate security teams',
          'Technology providers',
        ].map((tag) => (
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
          '#SecurityTechnology',
          '#SecurityManagement',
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
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          In our next topic, we will explore GPS Fleet &amp; Vehicle Tracking and how real-time vehicle visibility can support security
          operations.
        </p>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default UnifiedSecurityOperationsPage;
