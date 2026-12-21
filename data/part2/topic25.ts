import {
  Archive,
  Bell,
  Brain,
  Building2,
  Camera,
  Eye,
  FileText,
  HardDrive,
  Layers,
  Lock,
  MapPin,
  Network,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { bullets, callout, cards, checklist, p, section } from './types';
import type { Part2Article } from './types';

const topic25: Part2Article = {
  slug: 'video-management-intelligent-surveillance',
  topic: '2.5',
  cardLabel: 'Part 2 · Topic 05',
  cardTitle: 'Video Management & Intelligent Surveillance',
  cardSummary:
    'Managing CCTV, video information and supported analytics within a wider security surveillance platform.',
  title: 'Video Management & Intelligent Surveillance',
  subtitle:
    'Managing CCTV, video information and supported analytics within a wider security surveillance platform.',
  seoTitle: 'Video Management & Intelligent Surveillance | WasMan',
  seoDescription:
    'Understand video management systems, live monitoring, recording, camera integration, event review, analytics, storage and privacy considerations for security operations in Papua New Guinea.',
  visual: {
    label: 'Video management',
    title: 'Video becomes useful when it is organised, searchable and connected',
    stages: [
      { label: 'Capture', detail: 'Supported cameras and streams', icon: Camera },
      { label: 'Manage', detail: 'Groups, users and recording policy', icon: Layers },
      { label: 'Review', detail: 'Live, playback and event context', icon: Eye },
      { label: 'Act', detail: 'Verification, evidence and response', icon: Bell },
    ],
    connections: [
      { label: 'IP cameras', icon: Camera },
      { label: 'NVR / VMS', icon: HardDrive },
      { label: 'Alarms', icon: Bell },
      { label: 'Access control', icon: Lock },
      { label: 'GPS', icon: MapPin },
      { label: 'Control room', icon: Building2 },
    ],
    outputs: ['Live situational view', 'Event-linked playback', 'Controlled evidence access'],
    note: 'Analytics such as line crossing, intrusion detection or number-plate recognition depend on compatible cameras, software licensing and processing capacity. They are not universal camera features.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'Cameras alone are not a surveillance capability', [
      p(`A camera can produce a picture, but a security operation needs more: live views, recording, playback, user access, evidence handling and a way to connect video to events. Video management is the discipline that makes those functions usable.`),
      p(`This article explains the core elements of video management and separates general capabilities from advanced analytics that depend on specific hardware, software and infrastructure.`),
    ]),
    section('beyond-installing-cameras', 'B', 'Beyond installation', 'Beyond installing CCTV cameras', [
      p(`Many CCTV installations focus on coverage and recording. Operational value comes from how the video is organised, protected and used during an incident.`),
      cards([
        { title: 'Coverage', description: 'The right views, resolution and lighting for the purpose.', icon: Camera },
        { title: 'Retrieval', description: 'The ability to find and review the right footage quickly.', icon: Search },
        { title: 'Governance', description: 'Controlled access, retention and evidence handling.', icon: ShieldCheck },
      ], 3),
    ]),
    section('vms-explained', 'C', 'VMS', 'Video management systems explained', [
      p(`A video management system, or VMS, provides a layer between cameras and users. It can manage live views, recording, playback, users, storage and integrations. Some systems run on dedicated servers; others are cloud-based or embedded in recorders.`),
      bullets([
        'Camera discovery and stream configuration where supported.',
        'Live view layouts and camera groups.',
        'Recording schedules and retention settings.',
        'Playback, search and export functions.',
        'User roles, permissions and audit records.',
        'Integration with alarms, access control or other platforms.',
      ]),
    ]),
    section('live-monitoring', 'D', 'Live view', 'Live video monitoring', [
      p(`Live monitoring should support the operator workflow. A wall of dozens of cameras is not automatically effective; camera grouping, layouts and alert-driven views usually matter more.`),
      bullets([
        'Group cameras by site, zone and priority.',
        'Use event-linked views to show the relevant camera quickly.',
        'Show stream health and last-frame time.',
        'Manage bandwidth by selecting appropriate stream quality.',
        'Restrict sensitive views to authorised roles.',
      ]),
    ]),
    section('recording-playback', 'E', 'Recording', 'Recording and playback', [
      p(`Recording policy should match the purpose. Continuous recording provides a complete record but consumes storage. Event-based or scheduled recording may be more efficient but can miss context.`),
      cards([
        { title: 'Continuous', description: 'A full timeline for the configured retention period.', icon: Archive },
        { title: 'Event-based', description: 'Recording triggered by motion, alarm or another event.', icon: Bell },
        { title: 'Scheduled', description: 'Recording during defined hours or operational periods.', icon: FileText },
        { title: 'Playback', description: 'Timeline search, bookmarks and evidence export.', icon: Search },
      ]),
    ]),
    section('grouping-sites', 'F', 'Organisation', 'Camera grouping and site management', [
      p(`A camera hierarchy makes large estates easier to operate. Grouping can follow client, site, building, zone or camera purpose. The same structure should support permissions, dashboards and reports.`),
      cards([
        { title: 'Client', description: 'Separate camera groups and access by customer.', icon: Building2 },
        { title: 'Site', description: 'Organise cameras by property or location.', icon: MapPin },
        { title: 'Zone', description: 'Use gates, yards, perimeters and internal areas.', icon: Layers },
        { title: 'Priority', description: 'Identify cameras that matter most during an incident.', icon: Eye },
      ]),
    ]),
    section('integration-compatibility', 'G', 'Integration', 'Camera integration and compatibility', [
      p(`Cameras can be connected through ONVIF, RTSP, manufacturer APIs or a recorder. Compatibility varies by model and firmware, and some features are available only through the manufacturer’s own tools.`),
      callout('Test the actual feature set', 'A camera may stream video over RTSP but not expose events, PTZ control or analytics through the same interface. The integration test should cover the functions the operation will rely on.', 'warning'),
    ]),
    section('event-review', 'H', 'Event review', 'Event-based video review', [
      p(`Linking video to an alarm or incident reduces the time spent searching. When an event is selected, the platform can show the relevant camera, time window and site context where the integration supports it.`),
      bullets([
        'Automatic association of supported alarms with nearby cameras.',
        'Bookmarks and notes for later review.',
        'Timeline comparison across multiple cameras.',
        'Evidence export with clear chain-of-custody records.',
        'Access controls for sensitive footage.',
      ]),
    ]),
    section('analytics', 'I', 'Analytics', 'Video analytics and intelligent detection', [
      p(`Video analytics can help operators notice events, but the term covers a wide range of capabilities. Basic motion detection is different from object classification, line crossing or number-plate recognition.`),
      cards([
        { title: 'Motion detection', description: 'Detects change in a defined area; prone to environmental triggers.', icon: Eye },
        { title: 'Line crossing', description: 'Triggers when a supported object crosses a defined line.', icon: Network },
        { title: 'Intrusion detection', description: 'Detects entry into a defined zone where supported.', icon: ShieldCheck },
        { title: 'Object classification', description: 'Distinguishes people or vehicles on compatible systems.', icon: Brain },
      ]),
      callout('Analytics are conditional', 'Accuracy, licensing, camera placement, lighting and processing capacity all affect analytics. Results should be validated on site before they are used for operational decisions.', 'warning'),
    ]),
    section('storage-retention', 'J', 'Storage', 'Storage and retention considerations', [
      p(`Video storage is often the largest infrastructure cost. Retention should be based on operational, contractual and legal requirements rather than a default number.`),
      bullets([
        'Estimate bitrate, camera count and retention days before deployment.',
        'Consider local recording, central storage or a hybrid model.',
        'Protect recordings from tampering and unauthorised deletion.',
        'Monitor disk health and recording failures.',
        'Define what happens when storage reaches capacity.',
        'Document evidence export and retention procedures.',
      ]),
    ]),
    section('privacy-access', 'K', 'Privacy', 'Privacy and authorised access', [
      p(`CCTV can capture personal information and sensitive operational activity. Access should be limited to people who need it for a legitimate purpose.`),
      checklist('Video access checklist', [
        'Documented purpose and lawful basis for camera coverage.',
        'Role-based access to live and recorded video.',
        'Audit logs for viewing, export and configuration changes.',
        'Clear rules for sharing footage with clients or authorities.',
        'Retention and deletion schedules.',
        'Privacy and signage requirements reviewed with local advice.',
      ], 'Legal requirements should be confirmed for the jurisdiction and client contract.'),
    ]),
    section('png-applications', 'L', 'PNG context', 'Applications in Papua New Guinea', [
      p(`Video management is relevant to ports, mining and industrial sites, commercial premises, warehouses, construction projects and remote facilities. Connectivity and power often shape the design.`),
      bullets([
        'Use local recording where the network link is intermittent.',
        'Prioritise critical cameras when bandwidth is limited.',
        'Plan for heat, humidity, salt air and lightning protection.',
        'Consider low-light performance for unlit sites.',
        'Agree who reviews footage and how evidence is transferred.',
      ]),
    ]),
    section('opportunities', 'M', 'Outlook', 'Technology opportunities', [
      p(`Video management can develop in several directions without changing the core operating model.`) ,
      bullets([
        'Faster event-linked playback and search across camera groups.',
        'Privacy masking and retention automation where supported.',
        'Edge analytics on compatible cameras to reduce bandwidth demand.',
        'Centralised health monitoring for camera fleets and recorders.',
        'More consistent evidence export and chain-of-custody records.',
      ]),
    ]),
    section('conclusion', 'N', 'Conclusion', 'Video management turns cameras into an operational record', [
      p(`CCTV becomes more valuable when it is organised, searchable and connected to events. A video management system provides that structure, but it must be designed around the operating need and the available infrastructure.`),
      p(`Advanced analytics can add value where the cameras, software and environment support them. They should be treated as a tested capability, not an assumption.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.1 — Unified Security Surveillance Platform', to: '/articles/unified-security-surveillance-platform-connecting-technologies' },
    { label: 'Topic 2.4 — Centralised Monitoring & Control Room Operations', to: '/articles/centralised-monitoring-control-room-operations' },
    { label: 'Topic 2.7 — Smart Automation & Event Processing', to: '/articles/smart-automation-event-processing' },
    { label: 'Topic 07 — CCTV & IP Camera Integration', to: '/articles/cctv-ip-camera-integration' },
    { label: 'Topic 08 — Smart Sensors, Alarms & Access Control', to: '/articles/smart-sensors-alarms-access-control' },
  ],
};

export default topic25;
