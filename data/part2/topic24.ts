import {
  Activity,
  AlertTriangle,
  Bell,
  Camera,
  ClipboardList,
  DoorOpen,
  Eye,
  MapPin,
  Navigation,
  Radio,
  Search,
  Users,
  Wrench,
} from 'lucide-react';
import { bullets, callout, cards, checklist, p, section } from './types';
import type { Part2Article } from './types';

const topic24: Part2Article = {
  slug: 'centralised-monitoring-control-room-operations',
  topic: '2.4',
  cardLabel: 'Part 2 · Topic 04',
  cardTitle: 'Centralised Monitoring & Control Room Operations',
  cardSummary:
    'How a unified monitoring environment can coordinate security information, operators and field response.',
  title: 'Centralised Monitoring & Control Room Operations',
  subtitle:
    'How a unified monitoring environment can coordinate security information, operators and field response.',
  seoTitle: 'Centralised Monitoring & Control Room Operations | WasMan',
  seoDescription:
    'Explore how a centralised security control room can coordinate CCTV, GPS, alarms, access control, patrols and incident response across multiple sites in Papua New Guinea.',
  visual: {
    label: 'Control room operations',
    title: 'One operational picture for monitoring and response',
    stages: [
      { label: 'Observe', detail: 'Live video, maps and events', icon: Eye },
      { label: 'Verify', detail: 'Context, priority and evidence', icon: Search },
      { label: 'Dispatch', detail: 'Assign the right response team', icon: Users },
      { label: 'Record', detail: 'Timeline, actions and closure', icon: ClipboardList },
    ],
    connections: [
      { label: 'CCTV', icon: Camera },
      { label: 'GPS', icon: Navigation },
      { label: 'Alarms', icon: Bell },
      { label: 'Access', icon: DoorOpen },
      { label: 'Patrols', icon: Users },
      { label: 'Sensors', icon: Radio },
    ],
    outputs: ['Shared incident queue', 'Coordinated response', 'Operational record'],
    note: 'Control room workflows depend on configured integrations, agreed procedures and the systems available at each site. They are not automatically available from every device.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'The control room is where separate signals become a response', [
      p(`A security control room brings monitoring, verification and response coordination together. It is the operational point where a camera event, an alarm, a vehicle location and a guard report can be understood as one situation.`),
      p(`A centralised platform can support that work, but the control room also depends on people, procedures and reliable communications. Technology does not replace operational discipline.`),
    ]),
    section('role-of-control-room', 'B', 'Role', 'The role of a security control room', [
      p(`The control room may monitor client sites, coordinate patrols, manage alarms and maintain the incident record. The exact role depends on the service model and the client agreement.`),
      cards([
        { title: 'Monitor', description: 'Watch live video, maps, alarms and device health.', icon: Eye },
        { title: 'Verify', description: 'Check whether an event is genuine and how urgent it is.', icon: Search },
        { title: 'Coordinate', description: 'Assign guards, patrols or response teams.', icon: Users },
        { title: 'Record', description: 'Capture actions, timestamps and outcomes.', icon: ClipboardList },
      ]),
    ]),
    section('separate-systems', 'C', 'The problem', 'Problems with separate monitoring systems', [
      p(`When monitoring systems are separate, operators must switch between screens, logins and procedures. Important context can be missed during the handover between systems.`),
      bullets([
        'Multiple monitors and vendor applications increase cognitive load.',
        'Camera events may not be linked to alarms or vehicle locations.',
        'Incident records may be duplicated or incomplete.',
        'Supervisors cannot see the whole operation in one view.',
        'Response times are harder to measure consistently.',
      ]),
    ]),
    section('centralised-concept', 'D', 'The concept', 'Centralised monitoring does not mean one screen for everyone', [
      p(`A centralised monitoring environment brings information into a shared operating model. It still presents different views to different roles. An operator needs live events; a supervisor needs workload and escalations; a client needs relevant incidents and reports.`),
      callout('One platform, multiple views', 'The value is a shared source of operational context, not a single dashboard that exposes every data source to every user.', 'info'),
    ]),
    section('cctv-monitoring', 'E', 'Video', 'CCTV and video monitoring', [
      p(`Video is often the fastest way to verify an event. A control room may use camera groups, site layouts, live walls and playback. Camera health and recording status should be visible alongside the video.`),
      bullets([
        'Group cameras by client, site and area.',
        'Use layouts that match the operator workflow.',
        'Show camera health and last recording status.',
        'Provide playback and event-linked review where supported.',
        'Control access to sensitive views and exports.',
      ]),
    ]),
    section('gps-visibility', 'F', 'Location', 'GPS and fleet visibility', [
      p(`Location information helps the control room decide which vehicle or patrol is closest to an event. It can also show whether a vehicle has left an expected route or entered a restricted area.`),
      p(`A map is useful only when it is current and understandable. Vehicle status, last update time and communication state should be visible, especially where coverage is intermittent.`),
    ]),
    section('alarm-events', 'G', 'Alarms', 'Alarm and sensor events', [
      p(`Alarm and sensor events need prioritisation and verification. A perimeter alarm, a duress activation and a routine door event should not follow the same path.`),
      cards([
        { title: 'Intrusion', description: 'Perimeter, motion and zone activations.', icon: AlertTriangle },
        { title: 'Duress', description: 'Urgent activations requiring immediate attention.', icon: Bell },
        { title: 'Environmental', description: 'Smoke, temperature, water or power conditions.', icon: Activity },
        { title: 'Device fault', description: 'Offline, tamper or configuration events.', icon: Wrench },
      ]),
    ]),
    section('access-information', 'H', 'Access', 'Access control information', [
      p(`Access events can add useful context. A door forced open, a gate held open or an access denied event may explain a camera or alarm event nearby.`),
      p(`The control room should see only the access information relevant to its role. Visitor management and personnel records may require additional privacy controls.`),
    ]),
    section('field-coordination', 'I', 'Field teams', 'Field personnel and patrol coordination', [
      p(`Monitoring is only useful if it leads to action. The control room needs a clear way to contact, assign and track guards, patrols and response teams.`),
      bullets([
        'Patrol check-ins and missed check-in alerts where supported.',
        'Assignment of an incident to a team or individual.',
        'Status updates from the field.',
        'Escalation when a team does not respond.',
        'A record of arrival, action and closure.',
      ]),
    ]),
    section('notifications', 'J', 'Notifications', 'Incident notifications and escalation', [
      p(`Notifications should match urgency and role. An urgent alarm may require an in-platform alert plus SMS or a phone call. A routine report may be better by email.`),
      p(`The procedure should define who acknowledges an event, how long they have to respond and what happens if they do not. Notification delivery should be tested, not assumed.`),
    ]),
    section('operator-dashboards', 'K', 'Dashboards', 'Operator dashboards', [
      p(`A useful operator dashboard answers practical questions quickly: what happened, where, how urgent, who owns it and what has been done.`),
      cards([
        { title: 'Event queue', description: 'New, acknowledged and escalated events.', icon: Bell },
        { title: 'Map view', description: 'Sites, assets, vehicles and incident locations.', icon: MapPin },
        { title: 'Video panel', description: 'Relevant camera views and playback.', icon: Camera },
        { title: 'Device health', description: 'Offline or faulty devices that affect coverage.', icon: Activity },
      ]),
    ]),
    section('roles-procedures', 'L', 'Procedures', 'User roles and operational procedures', [
      p(`Centralised operations need clear roles and standard procedures. Shift handover, escalation, evidence handling and incident closure should be documented and practised.`),
      checklist('Control room readiness checklist', [
        'Defined operator, supervisor and escalation roles.',
        'Written procedures for common event types.',
        'Shift handover with open incidents and device faults.',
        'Training on the platform and the operating procedures.',
        'Regular testing of communications and fallback channels.',
        'Review of response times and recurring issues.',
      ], 'Procedures should be reviewed after significant incidents and whenever systems or sites change.'),
    ]),
    section('multi-site-png', 'M', 'PNG context', 'Multi-site monitoring in Papua New Guinea', [
      p(`PNG security operations may monitor urban sites, remote industrial locations, ports and dispersed client properties. Connectivity, power and response distance vary widely.`),
      bullets([
        'Prioritise events where response is possible and time-critical.',
        'Use local site contacts and fallback procedures.',
        'Design for intermittent video and delayed telemetry.',
        'Record last-known status clearly when a site is offline.',
        'Agree client reporting and escalation expectations in advance.',
      ]),
    ]),
    section('opportunities', 'N', 'Outlook', 'Technology opportunities', [
      p(`A centralised control room can continue to mature as integrations and procedures improve. Potential directions include:`) ,
      bullets([
        'Alert-driven video layouts that bring the most relevant camera into view.',
        'A unified incident queue across clients, sites and response teams.',
        'Mobile field updates and acknowledgement where connectivity allows.',
        'Performance dashboards for response times and recurring issues.',
        'Closer alignment between platform reporting and client service reviews.',
      ]),
    ]),
    section('conclusion', 'O', 'Conclusion', 'A control room is a system of people, process and technology', [
      p(`Centralised monitoring can reduce fragmentation and improve coordination, but only when the control room has clear procedures, trained people and reliable information. The platform should support the operating model rather than replace it.`),
      p(`For multi-site operations, the most valuable outcome is a consistent response process that works across different sites, systems and connectivity conditions.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.1 — Unified Security Surveillance Platform', to: '/articles/unified-security-surveillance-platform-connecting-technologies' },
    { label: 'Topic 2.5 — Video Management & Intelligent Surveillance', to: '/articles/video-management-intelligent-surveillance' },
    { label: 'Topic 2.6 — GPS, Fleet & Maritime Data Integration', to: '/articles/gps-fleet-maritime-data-integration' },
    { label: 'Topic 2.7 — Smart Automation & Event Processing', to: '/articles/smart-automation-event-processing' },
    { label: 'Topic 10 — Real-Time Alerts & Incident Management', to: '/articles/real-time-alerts-incident-management' },
  ],
};

export default topic24;
