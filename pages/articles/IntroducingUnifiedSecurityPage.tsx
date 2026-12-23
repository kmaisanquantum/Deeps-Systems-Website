import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Anchor,
  ArrowRight,
  Bell,
  Boxes,
  Building2,
  Camera,
  Check,
  Clock,
  Factory,
  Info,
  Mail,
  MapPin,
  MapPinned,
  Monitor,
  Network,
  Radar,
  ShieldCheck,
  Ship,
  Video,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import UnifiedSecurityIllustration from '../../components/articles/UnifiedSecurityIllustration';

const contents = [
  { id: 'changing-landscape', label: 'The changing security landscape' },
  { id: 'fragmented-systems', label: 'Fragmented security systems' },
  { id: 'introducing-wasman', label: 'Introducing WasMan' },
  { id: 'technology-areas', label: 'Technology areas' },
  { id: 'papua-new-guinea', label: 'Relevance to Papua New Guinea' },
  { id: 'wasman-vision', label: 'The WasMan vision' },
  { id: 'conclusion', label: 'Conclusion and call to action' },
];

const statusStyles = {
  scoped: {
    label: 'Scoped per deployment',
    className: 'border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  thirdParty: {
    label: 'Third-party dependent',
    className: 'border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  planned: {
    label: 'Planned / developing',
    className: 'border-violet-500/20 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  },
} as const;

type TechnologyStatus = keyof typeof statusStyles;

const statusDescriptions: Record<TechnologyStatus, string> = {
  scoped: 'Part of solution design; availability is confirmed for the specific environment.',
  thirdParty: 'Relies on compatible external systems, data sources or vendor access.',
  planned: 'Part of the platform roadmap; not confirmed as available today.',
};

const technologyAreas: { title: string; description: string; icon: LucideIcon; status: TechnologyStatus }[] = [
  {
    title: 'GPS fleet and vehicle tracking',
    description:
      'Location, movement and geofence information for patrol vehicles and field assets. The operational purpose is to help teams coordinate vehicles and understand where assets are.',
    icon: MapPin,
    status: 'scoped',
  },
  {
    title: 'Boat, vessel and maritime tracking',
    description:
      'Position and movement information for vessels and maritime operations. The operational purpose is to support coastal and offshore awareness. It may depend on compatible vessel tracking or AIS data sources.',
    icon: Ship,
    status: 'thirdParty',
  },
  {
    title: 'Coastal and sea surveillance',
    description:
      'Visual and sensor coverage for coastlines, harbours and approaches. The operational purpose is to support awareness of activity along the water’s edge. It depends on site infrastructure and camera or sensor coverage.',
    icon: Waves,
    status: 'scoped',
  },
  {
    title: 'CCTV and IP camera integration',
    description:
      'Bring compatible CCTV and IP camera feeds into a shared view. The operational purpose is to give operators a common place to observe sites and review events. It depends on camera, recorder and network compatibility.',
    icon: Camera,
    status: 'scoped',
  },
  {
    title: 'Remote video monitoring',
    description:
      'View and verify activity at dispersed sites without requiring a person at every location. The operational purpose is to support remote oversight. It depends on connectivity, camera availability and site readiness.',
    icon: Monitor,
    status: 'scoped',
  },
  {
    title: 'Smart sensors, alarms and access control',
    description:
      'Connect intrusion sensors, alarms and access events so that security events arrive in a consistent way. The operational purpose is to bring perimeter, door and restricted-area events into the operational picture. It may depend on third-party systems.',
    icon: ShieldCheck,
    status: 'thirdParty',
  },
  {
    title: 'Drone and aerial surveillance',
    description:
      'Aerial views for patrol support, inspection and wide-area awareness. The operational purpose is to add a view from above where it is practical and permitted. This is a planned or developing integration area and depends on regulatory, operational and vendor requirements.',
    icon: Radar,
    status: 'planned',
  },
  {
    title: 'Incident management and real-time alerts',
    description:
      'Route alerts, log incidents, assign response and keep an operational record. The operational purpose is to connect what happened with what was done. It depends on workflow design and the systems that provide event data.',
    icon: Bell,
    status: 'scoped',
  },
];

const pngEnvironments: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Commercial buildings and business premises',
    description:
      'Multiple entrances, cameras, access control and guard posts. A unified view can help security teams see events across the premises and coordinate a response.',
    icon: Building2,
  },
  {
    title: 'Warehouses and logistics facilities',
    description:
      'Gate activity, vehicle movements, camera coverage and incident records. Integration can help connect yard activity with fleet and security information.',
    icon: Boxes,
  },
  {
    title: 'Ports and maritime operations',
    description:
      'Vessels, coastal approaches and site security. Maritime tracking and coastal surveillance can support awareness, subject to compatible data sources and infrastructure.',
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

const IntroducingUnifiedSecurityPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 1 — Topic 01"
    title="Introducing a Unified Security & Surveillance Platform"
    subtitle="Why modern security operations need more than a collection of separate systems."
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
              Next · Topic 02
            </span>
            <ArrowRight className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            The Problem of Fragmented Security Systems
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            A closer look at the operational cost of disconnected security systems, and how to assess where integration could help.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-[#0a0a0a]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-sky-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-700 dark:text-sky-300">
              Media to come
            </span>
            <Video className="h-4 w-4 text-sky-500" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold text-gray-900 dark:text-white">
            Video walkthroughs and product images
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            As the series develops, we will add video walkthroughs, conceptual product images and practical integration examples.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">
            In development <Clock className="h-4 w-4" />
          </span>
        </article>
      </div>
    }
    seo={{
      title: 'Introducing a Unified Security & Surveillance Platform | WasMan',
      description:
        'Discover how WasMan aims to connect compatible security technologies into a unified monitoring environment for modern security operations in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/introducing-unified-security-surveillance-platform',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Introducing a Unified Security & Surveillance Platform',
        description:
          'Discover how WasMan aims to connect compatible security technologies into a unified monitoring environment for modern security operations in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/introducing-unified-security-surveillance-platform',
        about: ['Security operations', 'Unified security and surveillance', 'Papua New Guinea'],
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'WasMan Platform Articles',
        },
      },
    }}
  >
    <ArticleSection id="changing-landscape" number="A" eyebrow="The changing security landscape" title="Security operations are becoming more connected — and more complex">
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          What happens when the camera sees something, the tracker knows where the vehicle is, and the alarm knows a door has opened — but no one can see all three together?
        </p>
      </div>
      <p>
        Security operations increasingly depend on technology. GPS tracking helps teams follow vehicles and patrols. CCTV and IP cameras
        provide visual coverage. Alarms and access control report events at gates, doors and restricted areas. Incident reporting captures
        what happened and what was done about it.
      </p>
      <p>
        Each of these tools can be useful on its own. The challenge begins when they operate as separate systems. A security manager may
        need to move between several applications to understand a single event. A patrol supervisor may have location data in one place,
        camera footage in another, and the incident record somewhere else.
      </p>
      <p>
        For many organisations, the issue is not a lack of technology. It is the distance between the technologies. The opportunity is to
        connect compatible systems and information sources so that teams can work from a more coherent operational picture.
      </p>
      <p>
        This article introduces WasMan and the thinking behind a unified security and surveillance platform. It is the first topic in the
        WasMan Platform Articles series, focused on PNG-specific pain points and practical integration questions.
      </p>
    </ArticleSection>

    <ArticleSection id="fragmented-systems" number="B" eyebrow="The problem" title="Fragmented security systems">
      <p>
        Fragmentation can develop gradually. A company adds cameras for one site, a vehicle tracking system for the fleet, an alarm system
        for a warehouse and a separate incident process for guards. Each decision may make sense at the time. Together, they can create an
        operational picture that is difficult to assemble.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          'Limited visibility across multiple locations.',
          'Information spread across different applications.',
          'Difficulty coordinating security personnel and patrol vehicles.',
          'Separate CCTV, GPS and alarm monitoring environments.',
          'Delays in obtaining a consolidated operational picture.',
          'Additional administrative effort when managing incidents.',
        ].map((challenge) => (
          <div key={challenge} className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">{challenge}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          <strong className="text-gray-900 dark:text-white">A note on these challenges:</strong> not every security company in Papua New
          Guinea will experience all of them. The list describes common patterns that can emerge as operations grow and technology is added
          in stages. The purpose is not to assume a problem, but to give teams a useful way to assess their own environment.
        </p>
      </div>
      <p>
        Consider a simple example. A vehicle crosses a geofence outside an expected time. The tracking platform raises an alert. The nearest
        camera may have captured the vehicle, but the footage is in a different system. The guard on duty may have logged the event in a
        notebook or a separate reporting tool. By the time the three pieces are brought together, the response window may have narrowed and
        the record may be incomplete.
      </p>
      <p>
        Integration cannot remove every delay. It can, however, reduce the distance between the alert, the evidence and the response. That is
        the operational case for a unified approach.
      </p>
    </ArticleSection>

    <ArticleSection id="introducing-wasman" number="C" eyebrow="Introducing WasMan" title="A platform approach to security technology integration">
      <p>
        WasMan is a security and surveillance technology integration platform. Its vision is to bring compatible security technologies and
        information sources into one centralised monitoring environment.
      </p>
      <p>
        WasMan is not presented as a replacement for every camera, tracker, alarm panel or access control system. The integration approach is
        intended to make better use of compatible infrastructure that an organisation may already have, while adding new capability where it
        is needed.
      </p>
      <p>
        Compatibility matters. Not every device or platform will connect in the same way. Integration can depend on the equipment, the
        network, vendor access, data formats and the operational workflow. The scope for a specific organisation is confirmed during solution
        design.
      </p>
      <p>
        WasMan is intended to support a shared operational layer: a place where teams can view events, coordinate response and keep a record
        of what happened. The platform is being developed with the realities of PNG security operations in mind.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#1e6bb8]">The platform vision</p>
        <p className="mt-1 font-montserrat text-lg font-extrabold leading-snug text-[#0b3a6f] dark:text-sky-100">
          Connect compatible systems, consolidate operational information and improve visibility for security management.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection id="technology-areas" number="D" eyebrow="Technology areas" title="The integration areas WasMan is intended to address">
      <p>
        The platform is intended to address the following technology areas. Each area has a specific operational purpose. The list is a guide
        to the integration conversation, not a statement that every capability is available today.
      </p>
      <div className="grid gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-3">
        {(Object.keys(statusStyles) as TechnologyStatus[]).map((status) => (
          <div key={status} className="rounded-xl bg-white/70 p-3 dark:bg-white/[0.03]">
            <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] ${statusStyles[status].className}`}>
              {statusStyles[status].label}
            </span>
            <p className="mt-2 text-[11px] leading-relaxed text-gray-600 dark:text-slate-400">{statusDescriptions[status]}</p>
          </div>
        ))}
      </div>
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
          <li>This article does not present conceptual artwork as a live product screenshot.</li>
          <li>It does not claim that every technology area is currently integrated, certified or deployed.</li>
          <li>It does not claim customer deployments, performance results or certifications.</li>
          <li>Availability depends on compatible equipment, site readiness, vendor access and the agreed solution design.</li>
          <li>Status labels are a starting point for discussion, not a contractual commitment.</li>
        </ul>
      </div>
    </ArticleSection>

    <ArticleSection id="papua-new-guinea" number="E" eyebrow="Relevance to Papua New Guinea" title="Different security environments, one operational conversation">
      <p>
        Security operations in PNG can span very different environments. A single organisation may be responsible for a commercial office, a
        warehouse, a fleet, a coastal site and a remote project location. Each environment has its own constraints.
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
        These environments do not all need the same solution. The value of an integrated approach is that it can provide a shared way to view
        and respond to events while respecting the differences between sites. In PNG, geography, connectivity, mixed equipment and vendor
        diversity are practical considerations. An integration approach should start with what is already in place and what is realistic to
        connect.
      </p>
    </ArticleSection>

    <ArticleSection id="wasman-vision" number="F" eyebrow="The WasMan vision" title="One platform, one dashboard, one operational picture">
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The objective</p>
        <p className="mt-2 font-montserrat text-2xl font-extrabold leading-tight md:text-3xl">
          One Platform. One Dashboard. Complete Security Visibility.
        </p>
      </div>
      <p>
        The objective is to connect compatible technologies, consolidate operational information and improve visibility for security
        management. “One platform” does not mean one vendor or one device. It means a shared operational layer that helps teams work from a
        more coherent picture.
      </p>
      <p>
        “Complete security visibility” is the direction, not a guarantee. What a team can see depends on the coverage of its sensors and
        cameras, the quality of its data, the connectivity at each site and the integrations that are in place. The platform vision is to
        reduce the gaps between those systems and give decision-makers a clearer view of what is happening.
      </p>
      <Link
        to="/connected-solutions/wasman"
        className="inline-flex items-center gap-2 rounded-full bg-[#1e6bb8] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0b3a6f]"
      >
        Explore the WasMan platform <ArrowRight className="h-4 w-4" />
      </Link>
    </ArticleSection>

    <ArticleSection id="conclusion" number="G" eyebrow="Conclusion and call to action" title="Join the integration conversation">
      <p>
        WasMan is a platform vision and an integration conversation. It is not a claim that every security technology can be connected
        overnight. The starting point is understanding the operational questions: What needs to be seen? Who needs to respond? What record
        needs to be kept? Which systems already exist, and what can be connected?
      </p>
      <p>
        Security companies, organisations, technology providers and industry professionals are invited to participate in the discussion. What
        integration challenges do you currently face? Which technologies would you like to see connected? What would a useful operational
        dashboard look like for your team?
      </p>
      <p>
        For related security operations capability, explore{' '}
        <Link
          to="/security-solutions"
          className="font-semibold text-[#1e6bb8] underline decoration-[#1e6bb8]/30 underline-offset-2 transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          Deeps Systems Security Solutions
        </Link>
        .
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-sm font-semibold text-[#0b3a6f] dark:text-sky-100">
          For feedback, partnerships and enquiries:
        </p>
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

export default IntroducingUnifiedSecurityPage;
