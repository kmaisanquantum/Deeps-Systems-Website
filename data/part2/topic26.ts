import {
  Activity,
  Bell,
  Camera,
  Gauge,
  Globe,
  MapPin,
  Navigation,
  Route,
  Satellite,
  Ship,
  Users,
  Warehouse,
} from 'lucide-react';
import { bullets, callout, cards, p, section } from './types';
import type { Part2Article } from './types';

const topic26: Part2Article = {
  slug: 'gps-fleet-maritime-data-integration',
  topic: '2.6',
  cardLabel: 'Part 2 · Topic 06',
  cardTitle: 'GPS, Fleet & Maritime Data Integration',
  cardSummary:
    'Connecting land-based tracking, fleet information and maritime visibility within one coordinated security environment.',
  title: 'GPS, Fleet & Maritime Data Integration',
  subtitle:
    'Connecting land-based tracking, fleet information and maritime visibility within one coordinated security environment.',
  seoTitle: 'GPS, Fleet & Maritime Data Integration | WasMan',
  seoDescription:
    'Explore how GPS tracking, fleet telemetry, geofencing and maritime visibility can add location context to a unified security platform, including PNG connectivity considerations.',
  visual: {
    label: 'Location intelligence',
    title: 'Location gives every event a place and a response distance',
    stages: [
      { label: 'Locate', detail: 'Vehicles, assets and vessels', icon: MapPin },
      { label: 'Context', detail: 'Route, geofence and status', icon: Route },
      { label: 'Coordinate', detail: 'Nearest team and incident link', icon: Users },
      { label: 'Review', detail: 'History, reports and exceptions', icon: Activity },
    ],
    connections: [
      { label: 'Vehicle GPS', icon: Navigation },
      { label: 'Maritime', icon: Ship },
      { label: 'CCTV', icon: Camera },
      { label: 'Alarms', icon: Bell },
      { label: 'Satellite', icon: Satellite },
      { label: 'Control room', icon: Globe },
    ],
    outputs: ['Live location view', 'Geofence alerts', 'Incident location context'],
    note: 'Location accuracy, update frequency and coverage depend on the tracker, network, provider and environment. Maritime and remote-area tracking may require different technologies from urban fleet tracking.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'Location turns a security event into a response problem', [
      p(`A security event is easier to manage when the operation knows where it happened, which assets are nearby and how long it will take to respond. Location intelligence provides that context.`),
      p(`GPS, fleet telemetry and maritime tracking can add a geographic layer to a unified security platform. This article explains the main data sources and the practical limits of integrating them.`),
    ]),
    section('importance-of-location', 'B', 'Why it matters', 'The importance of location intelligence', [
      p(`Location information supports dispatch, route planning, asset recovery and incident review. It can also reveal patterns that are difficult to see in a list of events.`),
      cards([
        { title: 'Proximity', description: 'Find the nearest vehicle, patrol or response team.', icon: MapPin },
        { title: 'Context', description: 'Understand an event in relation to a site or route.', icon: Route },
        { title: 'Accountability', description: 'Review movement history and operational records.', icon: Activity },
        { title: 'Planning', description: 'Identify coverage gaps and response constraints.', icon: Gauge },
      ]),
    ]),
    section('gps-integration', 'C', 'GPS', 'GPS tracking integration', [
      p(`GPS trackers report position, time, speed and sometimes additional telemetry. Integration may use a vendor API, a telematics platform, direct device messages or a third-party data feed.`),
      bullets([
        'Unique device and asset identifiers.',
        'Latitude, longitude, speed and heading where available.',
        'Timestamp and time-zone handling.',
        'Ignition, power, battery or sensor status where exposed.',
        'Update frequency and last-known position.',
        'Geofence and alert information from the provider.',
      ]),
      callout('Position is not the whole picture', 'A location point without a timestamp, asset identity and communication status can mislead an operator. The integration should preserve that context.', 'info'),
    ]),
    section('fleet-assets', 'D', 'Fleet', 'Fleet and asset monitoring', [
      p(`Fleet monitoring can cover vehicles, plant, generators, trailers and other mobile assets. The operational value depends on what the tracker exposes and how the data is used.`),
      cards([
        { title: 'Utilisation', description: 'See which assets are active, idle or unassigned.', icon: Warehouse },
        { title: 'Status', description: 'Monitor ignition, power, battery or fault signals.', icon: Gauge },
        { title: 'Maintenance', description: 'Use usage and fault data to support servicing.', icon: Activity },
        { title: 'Recovery', description: 'Use location history during loss or theft investigations.', icon: Navigation },
      ]),
    ]),
    section('movement-geofencing', 'E', 'Geofencing', 'Movement history and geofencing', [
      p(`Geofences are virtual boundaries around a site, route, port or restricted area. Entry, exit and dwell events can support security, safety and operational reporting where the tracker and platform support them.`),
      bullets([
        'Define geofences with the client and document their purpose.',
        'Tune alert thresholds to avoid unnecessary notifications.',
        'Preserve the time and source of each geofence event.',
        'Review route history alongside incidents and patrol records.',
        'Consider GPS drift and map accuracy in the design.',
      ]),
    ]),
    section('vehicle-patrols', 'F', 'Operations', 'Vehicle and patrol operations', [
      p(`A control room can use location data to assign the closest available team, monitor progress and confirm arrival. This is most useful when location is combined with task status and communications.`),
      p(`The platform should not assume that every patrol has a tracker. Manual check-ins and mobile updates may be needed where devices are unavailable or coverage is poor.`),
    ]),
    section('vessel-maritime', 'G', 'Maritime', 'Vessel and maritime tracking', [
      p(`Maritime visibility may use vessel tracking systems, satellite services, coastal receivers or onboard equipment. The available data depends on the vessel, the service provider and the area of operation.`),
      cards([
        { title: 'Vessel identity', description: 'Name, registration and supported identifiers.', icon: Ship },
        { title: 'Position', description: 'Location, course and speed where reported.', icon: Navigation },
        { title: 'Coverage', description: 'Nearshore, offshore or satellite-dependent visibility.', icon: Satellite },
        { title: 'Alerts', description: 'Geofence, deviation or communication-loss events.', icon: Bell },
      ]),
      callout('Coverage is not universal', 'Maritime tracking coverage varies by service and region. A platform should show the last update time and avoid presenting stale data as live.', 'warning'),
    ]),
    section('coastal-remote', 'H', 'Remote areas', 'Coastal and remote-area monitoring', [
      p(`Coastal and remote operations may combine vessel tracking, cameras, radar, radio and community or site reporting. These sources have different update rates and reliability.`),
      p(`A unified view can help, but it should make uncertainty visible. “Last reported 40 minutes ago” is more honest than a marker that appears current when it is not.`),
    ]),
    section('combining-cctv-alarms', 'I', 'Integration', 'Combining location with CCTV and alarms', [
      p(`Location adds context to other events. An alarm at a site can be shown with nearby cameras, the closest patrol and the route history of a vehicle. This reduces the time spent gathering basic facts.`),
      bullets([
        'Link assets and devices to the same site or zone model.',
        'Show the nearest camera or response team where supported.',
        'Preserve event time and location in the incident record.',
        'Avoid automatic conclusions based on proximity alone.',
        'Let operators verify before dispatching a response.',
      ]),
    ]),
    section('incident-coordination', 'J', 'Coordination', 'Incident and operational coordination', [
      p(`A location-aware incident record can capture where the event occurred, which asset was involved, who responded and how the situation developed. This supports review and client reporting.`),
      p(`The record should distinguish between reported location, verified location and estimated location. That distinction matters during investigation and dispute resolution.`),
    ]),
    section('png-challenges', 'K', 'PNG context', 'PNG’s geographical and connectivity challenges', [
      p(`PNG’s terrain, islands, remote roads and variable network coverage make location integration both valuable and difficult. A design that works in Port Moresby may not work in a remote province.`),
      bullets([
        'Use devices and services suited to the coverage at each site.',
        'Plan for delayed updates and offline periods.',
        'Combine automated tracking with manual reporting where needed.',
        'Consider satellite options for remote fleet or maritime operations.',
        'Test map data and place names with local users.',
        'Document escalation when a vehicle or vessel loses contact.',
      ]),
    ]),
    section('opportunities', 'L', 'Outlook', 'Technology opportunities', [
      p(`Location integration can become more useful as data quality and coverage improve. Areas for further development include:`) ,
      bullets([
        'Better geofence and route analytics for security and operational planning.',
        'Satellite and low-bandwidth tracking options for remote operations.',
        'Correlation between vessel, coastal and land-based location data.',
        'Automated incident context that shows the nearest available response asset.',
        'Clear data-quality indicators for stale or intermittent positions.',
      ]),
    ]),
    section('conclusion', 'M', 'Conclusion', 'Location intelligence is most useful when its limits are visible', [
      p(`GPS, fleet and maritime data can add valuable context to a security platform. The integration should preserve identity, time and communication status, not just a map marker.`),
      p(`For PNG operations, coverage and update reliability should be designed into the service. The platform should help operators act on what is known and be clear about what is uncertain.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.1 — Unified Security Surveillance Platform', to: '/articles/unified-security-surveillance-platform-connecting-technologies' },
    { label: 'Topic 2.4 — Centralised Monitoring & Control Room Operations', to: '/articles/centralised-monitoring-control-room-operations' },
    { label: 'Topic 2.7 — Smart Automation & Event Processing', to: '/articles/smart-automation-event-processing' },
    { label: 'Topic 04 — GPS & Fleet Vehicle Tracking', to: '/articles/gps-fleet-vehicle-tracking' },
    { label: 'Topic 05 — Boat, Vessel & Maritime Tracking', to: '/articles/boat-vessel-maritime-tracking' },
    { label: 'Topic 06 — Coastal & Sea Surveillance', to: '/articles/coastal-sea-surveillance' },
  ],
};

export default topic26;
