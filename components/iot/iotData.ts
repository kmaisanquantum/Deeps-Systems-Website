import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Antenna,
  Boxes,
  Building2,
  CloudCog,
  Droplets,
  Factory,
  Gauge,
  Headset,
  Layers,
  Leaf,
  MapPinned,
  Network,
  Radar,
  Satellite,
  Shield,
  ShieldCheck,
  Sprout,
  Thermometer,
  Truck,
  Waves,
  Wifi,
  Wrench,
} from 'lucide-react';

export type IotAccent = 'emerald' | 'blue' | 'cyan' | 'amber' | 'violet' | 'teal' | 'sky' | 'rose' | 'indigo';

export type IotTechnologyStatus = 'scoped' | 'planned';

export interface IotListItem {
  title: string;
  description: string;
}

export interface IotTechnology {
  name: string;
  description: string;
  status: IotTechnologyStatus;
}

export interface IotRelated {
  name: string;
  href: string;
  description: string;
}

export interface IotService {
  slug: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  intro: string[];
  problems: IotListItem[];
  capabilities: IotListItem[];
  technologies: IotTechnology[];
  industries: string[];
  howItWorks: IotListItem[];
  benefits: IotListItem[];
  related: IotRelated[];
  icon: LucideIcon;
  accent: IotAccent;
  heroStats: { value: string; label: string }[];
  seoTitle: string;
  seoDescription: string;
  cta?: {
    heading: string;
    description: string;
    primaryLabel: string;
  };
}

export const iotAccentStyles: Record<
  IotAccent,
  { badge: string; icon: string; iconSolid: string; gradient: string; border: string; text: string; soft: string; dot: string }
> = {
  emerald: {
    badge: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    icon: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
    iconSolid: 'bg-emerald-600 text-white',
    gradient: 'from-emerald-600 to-teal-700',
    border: 'hover:border-emerald-500/40',
    text: 'text-emerald-600 dark:text-emerald-300',
    soft: 'bg-emerald-500/5',
    dot: 'bg-emerald-500',
  },
  blue: {
    badge: 'border-blue-500/20 bg-blue-500/10 text-blue-700 dark:text-blue-300',
    icon: 'bg-blue-500/10 text-blue-600 dark:text-blue-300',
    iconSolid: 'bg-blue-600 text-white',
    gradient: 'from-blue-600 to-indigo-700',
    border: 'hover:border-blue-500/40',
    text: 'text-blue-600 dark:text-blue-300',
    soft: 'bg-blue-500/5',
    dot: 'bg-blue-500',
  },
  cyan: {
    badge: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    icon: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300',
    iconSolid: 'bg-cyan-600 text-white',
    gradient: 'from-cyan-600 to-sky-700',
    border: 'hover:border-cyan-500/40',
    text: 'text-cyan-600 dark:text-cyan-300',
    soft: 'bg-cyan-500/5',
    dot: 'bg-cyan-500',
  },
  amber: {
    badge: 'border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    icon: 'bg-amber-500/10 text-amber-600 dark:text-amber-300',
    iconSolid: 'bg-amber-600 text-white',
    gradient: 'from-amber-600 to-orange-700',
    border: 'hover:border-amber-500/40',
    text: 'text-amber-600 dark:text-amber-300',
    soft: 'bg-amber-500/5',
    dot: 'bg-amber-500',
  },
  violet: {
    badge: 'border-violet-500/20 bg-violet-500/10 text-violet-700 dark:text-violet-300',
    icon: 'bg-violet-500/10 text-violet-600 dark:text-violet-300',
    iconSolid: 'bg-violet-600 text-white',
    gradient: 'from-violet-600 to-purple-700',
    border: 'hover:border-violet-500/40',
    text: 'text-violet-600 dark:text-violet-300',
    soft: 'bg-violet-500/5',
    dot: 'bg-violet-500',
  },
  teal: {
    badge: 'border-teal-500/20 bg-teal-500/10 text-teal-700 dark:text-teal-300',
    icon: 'bg-teal-500/10 text-teal-600 dark:text-teal-300',
    iconSolid: 'bg-teal-600 text-white',
    gradient: 'from-teal-600 to-emerald-700',
    border: 'hover:border-teal-500/40',
    text: 'text-teal-600 dark:text-teal-300',
    soft: 'bg-teal-500/5',
    dot: 'bg-teal-500',
  },
  sky: {
    badge: 'border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    icon: 'bg-sky-500/10 text-sky-600 dark:text-sky-300',
    iconSolid: 'bg-sky-600 text-white',
    gradient: 'from-sky-600 to-blue-700',
    border: 'hover:border-sky-500/40',
    text: 'text-sky-600 dark:text-sky-300',
    soft: 'bg-sky-500/5',
    dot: 'bg-sky-500',
  },
  rose: {
    badge: 'border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-300',
    icon: 'bg-rose-500/10 text-rose-600 dark:text-rose-300',
    iconSolid: 'bg-rose-600 text-white',
    gradient: 'from-rose-600 to-red-700',
    border: 'hover:border-rose-500/40',
    text: 'text-rose-600 dark:text-rose-300',
    soft: 'bg-rose-500/5',
    dot: 'bg-rose-500',
  },
  indigo: {
    badge: 'border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
    icon: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300',
    iconSolid: 'bg-indigo-600 text-white',
    gradient: 'from-indigo-600 to-blue-700',
    border: 'hover:border-indigo-500/40',
    text: 'text-indigo-600 dark:text-indigo-300',
    soft: 'bg-indigo-500/5',
    dot: 'bg-indigo-500',
  },
};

export const iotServices: IotService[] = [
  {
    slug: 'wasman',
    number: '01',
    name: 'WasMan',
    category: 'Unified Security & Surveillance Platform',
    tagline: 'One Platform. One Dashboard. Complete Security Visibility.',
    summary: 'A unified platform that brings tracking, video, sensors and incident response for land, maritime and aerial security into one dashboard.',
    intro: [
      'WasMan is a Unified Security & Surveillance Platform that integrates multiple security technologies into one centralised operational environment. It enables security companies and organisations to monitor, coordinate and manage land-based, maritime and aerial security operations through a unified dashboard.',
      'It is built for security companies and organisations operating in Papua New Guinea, where sites, vehicles, vessels and response teams are often spread across difficult terrain and long distances. WasMan brings tracking, video, sensors, alerts and incident management together so operations teams work from one shared picture instead of a patchwork of separate vendor systems.',
    ],
    problems: [
      { title: 'Fragmented security systems', description: 'Cameras, trackers, alarms and access control usually live in separate vendor portals with no shared operational picture.' },
      { title: 'Blind spots across land, sea and air', description: 'Operations that span vehicles, vessels and sites rarely have one view that covers every security domain.' },
      { title: 'Slow incident response', description: 'Alerts that arrive late or in the wrong system delay the decision and the response.' },
      { title: 'Incomplete incident records', description: 'Disconnected logs make reporting, investigations and client updates slow and inconsistent.' },
    ],
    capabilities: [
      { title: 'GPS Vehicle & Fleet Tracking', description: 'Live vehicle location, journey history and geofence alerts for every tracked unit in the fleet.' },
      { title: 'Boat, Vessel & Maritime Tracking', description: 'Track vessel position, movement and sea activity across coastal and open-water operations.' },
      { title: 'Coastal & Sea Surveillance', description: 'Monitor coastlines, harbours and approaches with integrated sensors, video and vessel awareness.' },
      { title: 'CCTV & IP Camera Integration', description: 'Bring existing and new CCTV and IP cameras into one view with centralised control and playback.' },
      { title: 'Webcams & Remote Video Monitoring', description: 'Add low-cost webcams and remote video feeds for sites, gates and facilities that need live visibility.' },
      { title: 'Smart Sensors, Alarms & Access Control', description: 'Connect intrusion sensors, alarms and access control so security events arrive in the same place.' },
      { title: 'Drone Surveillance & Aerial Monitoring', description: 'Integrate drone and aerial feeds for rapid inspection, patrol support and wide-area awareness.' },
      { title: 'Real-Time Alerts & Notifications', description: 'Route priority alerts to the right operators, supervisors and response teams as events unfold.' },
      { title: 'Incident Reporting & Response Management', description: 'Log incidents, assign response, track actions and keep a complete operational record.' },
      { title: 'Centralised Security Monitoring Dashboard', description: 'Operate land, maritime and aerial security from a single command dashboard with shared situational awareness.' },
    ],
    technologies: [
      { name: 'GPS and GNSS tracking', description: 'Location, movement and geofence data from vehicles and field assets.', status: 'scoped' },
      { name: 'Vessel tracking and AIS integration', description: 'Maritime position and movement data for boats and coastal operations.', status: 'scoped' },
      { name: 'CCTV and IP camera integration', description: 'ONVIF, RTSP and vendor integrations that bring camera feeds into one view.', status: 'scoped' },
      { name: 'Webcam and remote video streaming', description: 'Low-cost live video for gates, yards, facilities and remote sites.', status: 'scoped' },
      { name: 'Sensor, alarm and access control integration', description: 'Intrusion, environmental and access events consolidated in the platform.', status: 'scoped' },
      { name: 'Drone telemetry and video integration', description: 'Aerial feeds and flight data incorporated into surveillance operations.', status: 'scoped' },
      { name: 'Geofencing and rules engine', description: 'Automated alerts based on zones, schedules and movement conditions.', status: 'scoped' },
      { name: 'Real-time alerting and notifications', description: 'Priority routing to operators, supervisors and response teams.', status: 'scoped' },
      { name: 'Incident management and reporting', description: 'Structured incident records, actions and operational reporting.', status: 'scoped' },
      { name: 'Centralised dashboard and role-based access', description: 'One operational view with access scoped to each role and client.', status: 'scoped' },
    ],
    industries: [
      'Private security companies',
      'Corporate security departments',
      'Mining and resource companies',
      'Maritime and port operators',
      'Infrastructure and facility operators',
      'Government security operations',
    ],
    howItWorks: [
      { title: 'Assess the operation', description: 'We review sites, fleets, vessels, camera estates and response processes with your team.' },
      { title: 'Integrate the technologies', description: 'Trackers, cameras, sensors, alarms and access control are connected into one environment.' },
      { title: 'Configure monitoring and alerts', description: 'Dashboards, alert rules, escalation paths and user access are set up around your operation.' },
      { title: 'Operate and improve', description: 'Daily monitoring, incident review and refinement keep the platform aligned to operational needs.' },
    ],
    benefits: [
      { title: 'Centralised monitoring', description: 'Multiple security technologies are managed from one platform instead of separate vendor systems.' },
      { title: 'Improved operational visibility', description: 'A shared picture of assets, sites and activity across land, sea and air.' },
      { title: 'Real-time alerts and incident awareness', description: 'Operators see priority events as they happen and can act sooner.' },
      { title: 'Integrated fleet, maritime and video monitoring', description: 'Vehicles, vessels and camera feeds are viewed together rather than in isolation.' },
      { title: 'Better coordination of personnel', description: 'Response teams, supervisors and control room staff work from the same information.' },
      { title: 'Centralised incident records', description: 'A single history of incidents, actions and reports supports investigations and client reporting.' },
      { title: 'Scalable architecture', description: 'The platform grows from one site or fleet to a national security operation.' },
    ],
    related: [
      { name: 'Security Solutions', href: '/security-solutions', description: 'Integrated security operations for guards, patrols, incidents and clients.' },
    ],
    icon: Shield,
    accent: 'blue',
    heroStats: [
      { value: 'Unified', label: 'One platform and dashboard' },
      { value: 'Real-time', label: 'Alerts and incident awareness' },
      { value: 'Land - Sea - Air', label: 'Integrated security domains' },
      { value: 'Scalable', label: 'From one site to a national estate' },
    ],
    seoTitle: 'WasMan | Unified Security & Surveillance Platform PNG',
    seoDescription: 'WasMan is a unified security and surveillance platform for Papua New Guinea, integrating GPS fleet tracking, maritime and coastal monitoring, CCTV, sensors, drones and incident response in one centralised dashboard.',
    cta: {
      heading: 'Looking to Modernise Your Security Operations?',
      description: 'Deeps Systems works with security companies and organisations to develop integrated monitoring and surveillance solutions tailored to their operational requirements. Contact Deeps Systems to discuss a demonstration, pilot deployment or partnership.',
      primaryLabel: 'Request a demonstration',
    },
  },
];

export const getIotService = (slug?: string): IotService | undefined =>
  iotServices.find((service) => service.slug === slug);

export interface IotNavItem {
  name: string;
  href: string;
  desc: string;
  icon: LucideIcon;
}

export const iotNavItems: IotNavItem[] = iotServices.map((service) => ({
  name: service.name,
  href: `/connected-solutions/${service.slug}`,
  desc: service.category,
  icon: service.icon,
}));

export interface IotLayer {
  number: string;
  name: string;
  description: string;
  items: string[];
  icon: LucideIcon;
}

export const iotLayers: IotLayer[] = [
  {
    number: '01',
    name: 'Physical devices',
    description: 'The assets and measurements that generate operational data.',
    items: ['GPS trackers', 'IoT sensors', 'Smart meters', 'Industrial devices', 'Environmental sensors', 'Monitoring equipment'],
    icon: Boxes,
  },
  {
    number: '02',
    name: 'Connectivity',
    description: 'The local and wide-area links that carry device data.',
    items: ['LoRaWAN', 'Bluetooth Low Energy', 'Wi-Fi', 'Zigbee', 'Ethernet', 'Cellular', 'Satellite'],
    icon: Wifi,
  },
  {
    number: '03',
    name: 'Gateway and network integration',
    description: 'The point where field protocols are translated and secured.',
    items: ['IoT gateways', 'Gateway integration', 'Protocol translation', 'Device communication', 'Network management'],
    icon: Network,
  },
  {
    number: '04',
    name: 'IoT platform',
    description: 'The services that make device data manageable and useful.',
    items: ['Device management', 'Telemetry processing', 'APIs', 'Data storage', 'Analytics', 'Automation'],
    icon: CloudCog,
  },
  {
    number: '05',
    name: 'Business applications',
    description: 'The operational outcomes that justify the ecosystem.',
    items: ['Fleet intelligence', 'Smart utilities', 'Industrial monitoring', 'Agricultural monitoring', 'Asset management', 'Environmental monitoring'],
    icon: Gauge,
  },
];

export const iotIndustries = [
  { name: 'Mining & resources', description: 'Remote assets, equipment condition and site infrastructure.', icon: Factory },
  { name: 'Agriculture & plantations', description: 'Soil, water, weather and estate-level visibility.', icon: Sprout },
  { name: 'Utilities & infrastructure', description: 'Water, power, pumps and dispersed public assets.', icon: Droplets },
  { name: 'Logistics & transport', description: 'Vehicle, fuel and asset intelligence across routes.', icon: Truck },
  { name: 'Government & remote services', description: 'Connectivity and monitoring where networks are thin.', icon: Building2 },
  { name: 'Commercial & industrial facilities', description: 'Energy, environment, security and equipment uptime.', icon: Layers },
];

export const iotApplications = [
  { title: 'Remote asset visibility', description: 'Know where equipment, vehicles and infrastructure are and how they are performing.', icon: MapPinned },
  { title: 'Water and energy efficiency', description: 'Find losses, measure consumption and target the interventions that save the most.', icon: Waves },
  { title: 'Equipment uptime', description: 'Move from reactive repairs to condition-informed maintenance planning.', icon: Activity },
  { title: 'Fleet and fuel control', description: 'Reduce fuel loss, improve driver behaviour and raise asset utilisation.', icon: Truck },
  { title: 'Environmental compliance', description: 'Keep continuous records of the conditions you are required to manage.', icon: Leaf },
  { title: 'Faster field response', description: 'Route alerts to the right team before a small fault becomes a service outage.', icon: Headset },
];

export const iotConnectivityPath = [
  { title: 'Devices', description: 'Sensors, meters, trackers and industrial equipment.', icon: Radar },
  { title: 'Gateways', description: 'Protocol translation, local buffering and device security.', icon: Antenna },
  { title: 'Backhaul', description: 'Cellular, Ethernet or satellite paths out of the site.', icon: Satellite },
  { title: 'Platform', description: 'Device management, telemetry, storage and APIs.', icon: CloudCog },
  { title: 'Applications', description: 'Dashboards, alerts and business-system integration.', icon: Gauge },
];
