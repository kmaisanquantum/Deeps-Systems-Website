import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Camera,
  Check,
  ClipboardList,
  Clock,
  Cpu,
  Eye,
  FileText,
  HardDrive,
  Info,
  Link2,
  Lock,
  Mail,
  MapPin,
  Monitor,
  Navigation,
  Network,
  Radio,
  RefreshCw,
  Server,
  ShieldCheck,
  Timer,
  Users,
  Video,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import CctvIntegrationIllustration from '../../components/articles/CctvIntegrationIllustration';
import WasManMark from '../../components/iot/WasManMark';

const contents = [
  { id: 'introduction', label: 'Introduction to camera integration' },
  { id: 'fragmented-cctv', label: 'The fragmented CCTV problem' },
  { id: 'multiple-locations', label: 'Cameras across client locations' },
  { id: 'centralised-monitoring', label: 'Centralised video monitoring' },
  { id: 'onvif-rtsp', label: 'ONVIF and RTSP integration' },
  { id: 'live-remote-access', label: 'Live video and remote access' },
  { id: 'camera-health', label: 'Camera health monitoring' },
  { id: 'vms', label: 'Video management systems' },
  { id: 'access-permissions', label: 'Access permissions and security' },
  { id: 'gps-incident', label: 'GPS and incident integration' },
  { id: 'png-applications', label: 'Practical PNG applications' },
  { id: 'existing-infrastructure', label: 'Existing infrastructure opportunities' },
  { id: 'conclusion', label: 'Conclusion and opportunities' },
];

const fragmentationSigns = [
  'Separate recorders or camera systems at each site.',
  'Different camera brands, firmware and configuration methods.',
  'Local viewing only, with no central operational picture.',
  'Recordings stored on site with inconsistent retention.',
  'No routine visibility of camera or connection health.',
  'Site access handled by separate people and separate credentials.',
];

const fragmentationConsequences: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Limited oversight',
    description: 'Managers may need to contact each site to understand whether cameras are working and what they recorded.',
    icon: Eye,
  },
  {
    title: 'Slow verification',
    description: 'Reviewing an incident can mean travelling to a site or asking someone to export footage manually.',
    icon: FileText,
  },
  {
    title: 'Inconsistent coverage',
    description: 'Some locations may be well covered while others depend on older equipment or partial views.',
    icon: Camera,
  },
  {
    title: 'Unclear accountability',
    description: 'Without shared records, it can be difficult to confirm who viewed footage or acted on an event.',
    icon: ShieldCheck,
  },
];

const locationChallenges = [
  'Managing camera groups for different clients and sites.',
  'Separating access so one client cannot view another client’s cameras.',
  'Keeping a register of sites, devices and responsible contacts.',
  'Coordinating maintenance across dispersed locations.',
  'Understanding which sites have reliable power and connectivity.',
  'Applying consistent operating procedures across sites.',
];

const centralisedCapabilities = [
  'A consolidated list of connected cameras and sites.',
  'Live views from supported cameras in one environment.',
  'Event review and recording access, where available.',
  'Camera health and connection status in one place.',
  'Role-based access for operators, supervisors and clients.',
  'Incident records linked to available video evidence.',
];

const protocolPoints = [
  {
    title: 'ONVIF',
    description:
      'An open interoperability standard used by many IP cameras and recorders for device discovery, configuration and streaming. Support varies by device profile and firmware.',
    icon: Network,
  },
  {
    title: 'RTSP',
    description:
      'A streaming protocol commonly used to request a live video feed from a camera or recorder. The stream address, codec and authentication must be compatible.',
    icon: Video,
  },
  {
    title: 'Proprietary interfaces',
    description:
      'Some devices rely on manufacturer software or APIs. Integration may still be possible, but it depends on available documentation and access.',
    icon: Cpu,
  },
];

const integrationRequirements = [
  'Network reachability between the camera or recorder and the monitoring platform.',
  'Valid credentials with appropriate, limited permissions.',
  'Compatible stream profiles, codecs and resolutions.',
  'Sufficient upload bandwidth at the site.',
  'Secure connectivity, such as a VPN or protected network path.',
  'Agreed retention, privacy and access rules.',
];

const remoteAccessConsiderations = [
  'Adaptive streaming or lower-resolution substreams for limited bandwidth.',
  'Snapshot and event-clip review where full live video is impractical.',
  'Local recording at the site to reduce dependence on the link.',
  'Secure remote access with multi-factor authentication where supported.',
  'Clear rules for who can view which cameras and when.',
  'Fallback procedures when a site connection is unavailable.',
];

const healthChecks = [
  'Online or offline status.',
  'Signal loss or video blackout.',
  'Recording and storage status.',
  'Time synchronisation and clock drift.',
  'Tampering, movement or view obstruction alerts, where supported.',
  'Firmware and configuration changes.',
];

const vmsFunctions = [
  'Live viewing and camera grouping.',
  'Recording, playback and export.',
  'Event and alarm handling.',
  'User roles and access permissions.',
  'Device health and storage monitoring.',
  'Integration interfaces for other systems.',
];

const permissionControls = [
  'Role-based access for operators, supervisors, clients and administrators.',
  'Client or site separation so footage is only visible to authorised users.',
  'Audit logs for viewing, export and configuration changes.',
  'Secure transmission and storage of video and credentials.',
  'Retention rules aligned with operational and legal requirements.',
  'Privacy controls for areas where recording has special sensitivity.',
];

const gpsIntegrationPoints = [
  'Linking a camera event to the location of a response vehicle.',
  'Showing nearby patrols or teams when an alarm is verified.',
  'Attaching available video clips to an incident record.',
  'Building a timeline that combines video, vehicle movement and operator notes.',
  'Directing the closest available team with better context.',
];

const pngApplications: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Commercial and industrial sites',
    description: 'Compound entrances, yards, warehouses and perimeter areas can benefit from consistent camera visibility.',
    icon: Building2,
  },
  {
    title: 'Ports, wharves and logistics',
    description: 'Gate activity, loading areas and vessel or vehicle movements may need coordinated monitoring.',
    icon: Navigation,
  },
  {
    title: 'Retail, banking and offices',
    description: 'Customer areas, entrances and after-hours access can be reviewed through a central view.',
    icon: MapPin,
  },
  {
    title: 'Residential and mixed-use estates',
    description: 'Shared entrances, perimeter roads and facilities may use cameras alongside other security measures.',
    icon: Users,
  },
];

const existingInfrastructureSteps: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Audit what exists',
    description: 'Record camera models, recorders, firmware, network paths, power and current condition.',
    icon: ClipboardList,
  },
  {
    title: 'Confirm compatibility',
    description: 'Check whether devices support ONVIF, RTSP or another documented integration method.',
    icon: Link2,
  },
  {
    title: 'Prioritise the value',
    description: 'Start with the sites and views that matter most to operations, incidents and client reporting.',
    icon: Eye,
  },
  {
    title: 'Connect in phases',
    description: 'Add supported cameras and sites gradually, keeping local recording where it adds resilience.',
    icon: RefreshCw,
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

const CctvIpCameraIntegrationPage: React.FC = () => (
  <ArticleLayout
    partLabel="Part 1 — PNG-specific pain points and marketing angles"
    topicLabel="Day 7 — Topic 07"
    title="CCTV &amp; IP Camera Integration"
    subtitle="How existing CCTV infrastructure and IP cameras can be connected to support centralised monitoring, remote visibility and coordinated security operations."
    tagline="One Platform. One Dashboard. Complete Security Visibility."
    contents={contents}
    heroVisual={<CctvIntegrationIllustration />}
    related={
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/coastal-sea-surveillance"
          className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">
              Previous · Topic 06
            </span>
            <ArrowLeft className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Coastal &amp; Sea Surveillance
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How available surveillance sources can improve visibility, coordination and coverage across coastal and maritime areas.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/smart-sensors-alarms-access-control"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
              Next · Topic 08
            </span>
            <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            Smart Sensors, Alarms &amp; Access Control
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How connected sensors, alarms and access control can improve situational awareness and incident response.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    }
    seo={{
      title: 'CCTV & IP Camera Integration | WasMan',
      description:
        'Explore how existing CCTV infrastructure and IP cameras can be connected for centralised video monitoring, remote visibility, camera health checks and coordinated security operations in Papua New Guinea.',
      canonicalUrl: 'https://dspng.tech/articles/cctv-ip-camera-integration',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'CCTV & IP Camera Integration',
        description:
          'Explore how existing CCTV infrastructure and IP cameras can be connected for centralised video monitoring, remote visibility, camera health checks and coordinated security operations in Papua New Guinea.',
        author: {
          '@type': 'Organization',
          name: 'Deeps Systems',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deeps Systems',
          url: 'https://dspng.tech',
        },
        mainEntityOfPage: 'https://dspng.tech/articles/cctv-ip-camera-integration',
        about: ['CCTV integration', 'IP cameras', 'ONVIF', 'RTSP', 'Video management systems', 'Papua New Guinea'],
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
      title="Cameras are common, but connected visibility is not"
    >
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          Many organisations already own cameras. The harder question is whether the right people can see the right camera, at the
          right time, without travelling to the site.
        </p>
      </div>
      <p>
        CCTV and IP cameras are among the most familiar security technologies in Papua New Guinea. They appear at gates, warehouses,
        retail counters, office entrances, wharves, compounds and residential estates. In many cases, each installation was purchased
        at a different time, by a different team, for a specific local need.
      </p>
      <p>
        Camera integration is the work of connecting supported cameras and recorders to a common monitoring environment. It is not
        necessarily about replacing every device. It is about making existing and new equipment more useful to operators, managers and
        clients.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Check className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Existing capability</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Many cameras already record locally and can be viewed on site.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:text-sky-300">
            <Link2 className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Proposed integration</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Supported devices may be connected to a central monitoring environment.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <Clock className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Future opportunity</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Video can support broader incident, fleet and response coordination as the platform develops.
          </p>
        </div>
      </div>
      <p>
        This article discusses the operational case for camera integration, the technical considerations behind it and the practical
        opportunities for security organisations in PNG. It does not assume that every camera can be integrated, or that every feature
        described is already available in WasMan.
      </p>
    </ArticleSection>

    <ArticleSection
      id="fragmented-cctv"
      number="B"
      eyebrow="The problem"
      title="Fragmented CCTV installations limit the value of existing cameras"
    >
      <p>
        A single site with a modern recorder and well-maintained cameras can provide useful local visibility. The challenge begins when
        an organisation operates several sites, inherits older equipment or needs to coordinate with clients and response teams.
      </p>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Common signs of fragmentation</h3>
        </div>
        <ul className="space-y-2">
          {fragmentationSigns.map((sign) => (
            <li key={sign} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>{sign}</span>
            </li>
          ))}
        </ul>
      </div>
      <p>
        These conditions are not necessarily failures of the original installations. They often reflect how security technology has
        been purchased over time: site by site, project by project, with limited standardisation.
      </p>
      <h3 className="pt-2 font-montserrat text-xl font-bold text-gray-900 dark:text-white">The operational consequence</h3>
      <p>
        When camera systems remain isolated, the organisation may own a large number of cameras but still lack a consolidated view of
        its security environment. The value of each camera depends on whether someone can find, view and act on its footage when it
        matters.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {fragmentationConsequences.map((consequence) => {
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
      id="multiple-locations"
      number="C"
      eyebrow="Operational challenge"
      title="Managing cameras across multiple client locations"
    >
      <p>
        Security companies often serve several clients, each with its own sites, equipment and expectations. A monitoring provider may
        be responsible for cameras at a commercial compound, a retail store, a logistics yard and a residential estate, all with
        different infrastructure and procedures.
      </p>
      <Checklist
        title="Multi-location management considerations"
        icon={Building2}
        items={locationChallenges}
        note="A practical model needs to separate client data, record site ownership and give each user only the access required for their role."
      />
      <p>
        Managing multiple locations is not only a technical task. It also involves service agreements, maintenance responsibilities,
        escalation contacts and clear rules about who may request or view footage.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Users className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">Client separation matters</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          A shared monitoring platform must still keep client camera groups separate. Access should be based on role and site, not on
          who happens to know a camera address.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="centralised-monitoring"
      number="D"
      eyebrow="The integration objective"
      title="Centralised video monitoring brings supported cameras into one view"
    >
      <p>
        Centralised video monitoring means giving authorised operators a common place to view supported cameras, review events and
        check device status. It does not require every camera to be the same brand or every site to have the same network setup.
      </p>
      <Checklist
        title="What a centralised view can support"
        icon={Monitor}
        items={centralisedCapabilities}
        note="The exact feature set depends on the cameras, recorders, network links and video management software involved. Capability is confirmed during solution design."
      />
      <p>
        The operational benefit is not simply a larger wall of video. It is the ability to move from an alert or a client question to the
        relevant camera, site and recording without starting a separate search at each location.
      </p>
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The camera visibility proposition</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “Existing cameras can become more useful when supported devices are connected to one monitoring environment.”
            </p>
          </div>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="onvif-rtsp"
      number="E"
      eyebrow="Technical integration"
      title="ONVIF and RTSP: common paths to camera integration"
    >
      <p>
        Two terms appear frequently when discussing camera integration: ONVIF and RTSP. They describe different parts of the problem.
        ONVIF is an interoperability standard; RTSP is a streaming protocol. Neither guarantees that every camera will integrate
        cleanly.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {protocolPoints.map((point) => {
          const PointIcon = point.icon;
          return (
            <div key={point.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <PointIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{point.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{point.description}</p>
            </div>
          );
        })}
      </div>
      <Checklist
        title="Typical integration requirements"
        icon={Network}
        items={integrationRequirements}
        note="These are general requirements, not a promise of compatibility. Firmware, camera profiles, network design and vendor support all affect the outcome."
      />
      <p>
        A camera that supports ONVIF may still expose only some functions, or may behave differently after a firmware update. An RTSP
        stream may work on the local network but fail over a slow or restricted link. Integration testing is therefore part of the work,
        not an afterthought.
      </p>
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Compatibility is confirmed, not assumed</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          The presence of an ONVIF label or an RTSP address does not confirm full integration. Camera model, firmware, recorder,
          codec, authentication and network path should be checked before deployment.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="live-remote-access"
      number="F"
      eyebrow="Remote operations"
      title="Live video monitoring and remote access"
    >
      <p>
        Remote access allows authorised users to view supported cameras from another location. For a security company, this can mean
        monitoring several client sites from a control room, checking a site from a mobile device or reviewing an event outside normal
        hours.
      </p>
      <p>
        In PNG, remote access must be designed around real conditions. Site links may be limited, intermittent or expensive. Power may
        be unstable. A monitoring design that assumes reliable high-bandwidth video everywhere will disappoint operators.
      </p>
      <Checklist
        title="Practical remote access considerations"
        icon={Wifi}
        items={remoteAccessConsiderations}
        note="A mixed approach often works best: live video where the link supports it, snapshots or clips where it does not, and local recording for evidence."
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
            <Wifi className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Strong link</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Live viewing and playback may be practical for supported cameras.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <Activity className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Limited link</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Lower-resolution streams, snapshots and event clips may be more reliable.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-300">
            <WifiOff className="h-5 w-5" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">No link</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Local recording and a clear recovery procedure remain important.
          </p>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="camera-health"
      number="G"
      eyebrow="Operational assurance"
      title="Camera health and connection monitoring"
    >
      <p>
        A camera that is offline, misaligned or no longer recording can create a false sense of coverage. Health monitoring helps
        operators notice problems before an incident exposes them.
      </p>
      <Checklist
        title="Health signals worth monitoring"
        icon={Activity}
        items={healthChecks}
        note="Not every camera exposes every signal. The available checks depend on the device, recorder and integration method."
      />
      <p>
        Health monitoring should lead to a maintenance action, not just a dashboard warning. A practical process records who is
        responsible, when the issue was reported and when it was resolved.
      </p>
      <div className="rounded-2xl border-l-4 border-[#1e6bb8] bg-blue-50/70 p-5 dark:border-sky-400/40 dark:bg-white/5">
        <p className="font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          Coverage is not only about how many cameras are installed. It is about how many are working, recording and visible when they
          are needed.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="vms"
      number="H"
      eyebrow="Video management"
      title="Video management systems (VMS)"
    >
      <p>
        A video management system is the software layer used to view, record, search and administer cameras. Many organisations already
        use a VMS at one or more sites, sometimes supplied with the cameras or recorder.
      </p>
      <Checklist
        title="Typical VMS functions"
        icon={Server}
        items={vmsFunctions}
        note="Existing VMS platforms may remain in place. Integration can sometimes use their APIs or standard protocols rather than replacing them."
      />
      <p>
        Not all VMS platforms are designed for multi-site, multi-client operation. Some are limited to a local recorder, while others
        support central management, APIs and role-based access. Understanding the existing VMS is part of planning any integration.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <HardDrive className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Keep local resilience</h3>
          </div>
          <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            Local recording can continue when the central link is unavailable, provided storage and maintenance are managed.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center gap-2">
            <Network className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Integrate where supported</h3>
          </div>
          <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400">
            APIs and standard protocols can connect supported systems, but vendor cooperation and testing may be required.
          </p>
        </div>
      </div>
    </ArticleSection>

    <ArticleSection
      id="access-permissions"
      number="I"
      eyebrow="Security and governance"
      title="Access permissions and security considerations"
    >
      <p>
        Video can be sensitive. It may show staff, clients, visitors, assets and operational routines. A camera integration project must
        therefore treat access control, auditability and privacy as core requirements, not optional extras.
      </p>
      <Checklist
        title="Access and security controls"
        icon={Lock}
        items={permissionControls}
        note="The appropriate controls depend on the organisation’s policies, client agreements and legal obligations. These should be agreed before footage is shared."
      />
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/20 dark:bg-amber-500/5">
        <div className="mb-2 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Security by design</p>
        </div>
        <p className="text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
          Camera systems should use protected network paths, limited service accounts, current firmware and clear retention rules.
          Default passwords and unrestricted remote access undermine the value of any integration.
        </p>
      </div>
      <p>
        Client trust depends on being able to explain who can view footage, how long it is kept and how access is recorded. Those
        answers should exist before a shared monitoring service is offered.
      </p>
    </ArticleSection>

    <ArticleSection
      id="gps-incident"
      number="J"
      eyebrow="Connected operations"
      title="Integration with GPS tracking and incident management"
    >
      <p>
        Camera integration becomes more valuable when it connects to the rest of the security operation. A camera event can be more
        useful when it is linked to a location, a response vehicle, a patrol team and an incident record.
      </p>
      <Checklist
        title="Potential integration points"
        icon={Navigation}
        items={gpsIntegrationPoints}
        note="These are proposed integration areas for a connected security platform. They depend on the systems involved, data access and agreed operating procedures."
      />
      <p>
        For example, an alarm at a client site could be shown alongside the location of the nearest response vehicle. An operator could
        attach an available video clip to the incident record and pass a clearer brief to the team attending.
      </p>
      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="mb-2 flex items-center gap-2">
          <Radio className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8] dark:text-sky-300">From separate records to one timeline</p>
        </div>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          Video, vehicle movement, alarm events and operator notes can describe the same incident. A shared timeline helps teams
          understand what happened and what was done.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="png-applications"
      number="K"
      eyebrow="PNG industry context"
      title="Practical applications for PNG security companies"
    >
      <p>
        Camera integration has practical value across the environments PNG security companies already serve. The examples below are
        application areas, not claims about what every organisation currently operates.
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
        PNG conditions shape what is practical. Power stability, connectivity, weather, site access and maintenance capacity can matter
        as much as camera specifications. A solution that works in a well-connected city site may need a different design at a remote
        or exposed location.
      </p>
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1e6bb8] dark:text-sky-300">Industry context</p>
        <p className="mt-1 font-montserrat text-lg font-bold leading-snug text-[#0b3a6f] dark:text-sky-100">
          “Security operations in Papua New Guinea often involve dispersed sites, mixed equipment and limited connectivity. Integration
          planning should reflect those conditions.”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
          This is general industry context. It is not a claim about the current experience of every PNG security company.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="existing-infrastructure"
      number="L"
      eyebrow="The opportunity"
      title="Opportunities for existing CCTV infrastructure"
    >
      <p>
        The most practical opportunity is often to get more value from cameras that are already installed. That does not mean every
        device will be suitable. It means starting with an honest assessment rather than assuming a full replacement is required.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {existingInfrastructureSteps.map((step) => {
          const StepIcon = step.icon;
          return (
            <div key={step.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <StepIcon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-slate-400">{step.description}</p>
            </div>
          );
        })}
      </div>
      <Checklist
        title="A practical first-pass checklist"
        icon={ClipboardList}
        items={[
          'List every site and camera group.',
          'Record device models, firmware and recorder details.',
          'Confirm which devices expose ONVIF, RTSP or APIs.',
          'Check power, network and bandwidth at each site.',
          'Identify the highest-value views for operations.',
          'Agree access, retention and maintenance responsibilities.',
        ]}
        note="A short, honest audit is more useful than an ambitious plan built on assumptions about equipment or connectivity."
      />
      <div className="rounded-2xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-6 text-white">
        <div className="flex items-center gap-3">
          <WasManMark className="h-10 w-10" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">The infrastructure opportunity</p>
            <p className="mt-1 font-montserrat text-xl font-extrabold leading-snug">
              “Connect what can be connected, improve what is worth keeping, and replace only what the operation genuinely needs.”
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
          camera integration capability. It does not confirm that every camera, recorder, VMS, protocol or third-party system is
          currently integrated, available or certified. Capability status is confirmed during solution design.
        </p>
      </div>
    </ArticleSection>

    <ArticleSection
      id="conclusion"
      number="M"
      eyebrow="Conclusion and opportunities"
      title="Better camera integration starts with a clearer operational picture"
    >
      <p>
        CCTV and IP cameras are valuable only when the right people can find the right view and act on it. Integration is the step
        between owning cameras and operating a coordinated security service.
      </p>
      <p>
        For PNG security companies, the opportunity is practical: assess existing infrastructure, connect supported devices, monitor
        health, control access and link video to incidents and response. The scope can grow as systems and connectivity improve.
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
          “How many cameras does your organisation operate, and how many can your team actually view from one place?”
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          We invite security companies, facilities teams and technology partners to share their experience.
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
          Contact Deeps Systems to discuss a camera integration review, demonstration or pilot deployment.
        </p>
        <Link
          to="/contact"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1e6bb8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0b3a6f]"
        >
          Contact Deeps Systems <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        {['Security companies', 'Facilities teams', 'Monitoring operators', 'Technology partners'].map((tag) => (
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
          '#CCTV',
          '#IPCameras',
          '#VideoSurveillance',
          '#CameraIntegration',
          '#ONVIF',
          '#RTSP',
          '#VMS',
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
          Next topic: #WasMan 1.8 | Smart Sensors, Alarms &amp; Access Control
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
          The series continues with connected sensors, alarms and access control, and how they can improve situational awareness and
          incident response.
        </p>
        <Link
          to="/articles/smart-sensors-alarms-access-control"
          className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] transition hover:text-[#0b3a6f] dark:text-sky-300"
        >
          Read Topic 08 <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </ArticleSection>
  </ArticleLayout>
);

export default CctvIpCameraIntegrationPage;
