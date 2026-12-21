import {
  Activity,
  AlertTriangle,
  Bell,
  Camera,
  CheckCircle2,
  ClipboardList,
  Filter,
  GitBranch,
  Mail,
  MapPin,
  Network,
  Route,
  Search,
  ShieldCheck,
  Smartphone,
  Timer,
  Users,
  Workflow,
} from 'lucide-react';
import { bullets, callout, cards, checklist, p, section, steps } from './types';
import type { Part2Article } from './types';

const topic27: Part2Article = {
  slug: 'smart-automation-event-processing',
  topic: '2.7',
  cardLabel: 'Part 2 · Topic 07',
  cardTitle: 'Smart Automation & Event Processing',
  cardSummary:
    'Turning information from connected devices into structured alerts, workflows and operational responses.',
  title: 'Smart Automation & Event Processing',
  subtitle:
    'Turning information from connected devices into structured alerts, workflows and operational responses.',
  seoTitle: 'Smart Automation & Event Processing | WasMan',
  seoDescription:
    'Learn how event processing, alert prioritisation, automation rules, escalation and human oversight can turn connected security data into coordinated action in Papua New Guinea.',
  visual: {
    label: 'Automation & events',
    title: 'A controlled path from raw signal to operational response',
    stages: [
      { label: 'Ingest', detail: 'Receive device and system events', icon: Network },
      { label: 'Classify', detail: 'Type, severity and context', icon: Filter },
      { label: 'Route', detail: 'Notify the right role or team', icon: GitBranch },
      { label: 'Resolve', detail: 'Record action and outcome', icon: CheckCircle2 },
    ],
    connections: [
      { label: 'Alarms', icon: Bell },
      { label: 'CCTV', icon: Camera },
      { label: 'Sensors', icon: Activity },
      { label: 'GPS', icon: MapPin },
      { label: 'Access', icon: ShieldCheck },
      { label: 'Field teams', icon: Users },
    ],
    outputs: ['Prioritised alert queue', 'Escalation workflow', 'Response history'],
    note: 'Automation rules are configured to the operating model. They do not replace human judgement, and their behaviour should be tested before production use.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'Data becomes valuable when it leads to action', [
      p(`Connected devices can generate a constant stream of events. Without processing, that stream becomes noise. Event processing turns raw signals into structured alerts, assignments and records that operators can act on.`),
      p(`This article explains the event pipeline and the controls needed to keep automation useful, accountable and safe.`),
    ]),
    section('from-data-to-action', 'B', 'The pipeline', 'From data collection to action', [
      p(`An event may start as a sensor activation, a camera analytic, a door event or a vehicle geofence crossing. The platform receives it, adds context and decides how it should be handled.`),
      steps([
        { title: 'Receive', description: 'Accept the event from a supported source.', icon: Network },
        { title: 'Normalise', description: 'Convert it into a common event format.', icon: Workflow },
        { title: 'Enrich', description: 'Add site, asset, camera and location context.', icon: MapPin },
        { title: 'Route', description: 'Apply rules, notify and record the outcome.', icon: GitBranch },
      ]),
    ]),
    section('events-alerts', 'C', 'Definitions', 'Understanding events and alerts', [
      p(`An event is a record that something happened. An alert is an event that requires attention. An incident is a managed situation with ownership, actions and a resolution record.`),
      cards([
        { title: 'Event', description: 'A raw signal or state change from a device or system.', icon: Activity },
        { title: 'Alert', description: 'An event that meets a rule and needs a response.', icon: Bell },
        { title: 'Incident', description: 'A managed case with people, actions and history.', icon: ClipboardList },
        { title: 'Report', description: 'A summary for review, compliance or the client.', icon: Mail },
      ]),
    ]),
    section('processing-architecture', 'D', 'Architecture', 'Event processing architecture', [
      p(`A practical event pipeline separates ingestion, normalisation, enrichment, rules and notification. This makes it easier to test each stage and change a rule without rebuilding the whole integration.`),
      bullets([
        'Ingestion adapters for each supported source.',
        'A common event schema with required fields.',
        'Context services for sites, assets and users.',
        'A rules engine with versioned configurations.',
        'Notification and escalation services.',
        'An append-only event and action history.',
      ]),
    ]),
    section('classification', 'E', 'Priority', 'Event classification and prioritisation', [
      p(`Not every event deserves the same response. Priority can consider event type, severity, asset criticality, location, time of day and whether a person is at risk.`),
      cards([
        { title: 'Severity', description: 'How serious the event could be.', icon: AlertTriangle },
        { title: 'Criticality', description: 'The importance of the asset or site.', icon: ShieldCheck },
        { title: 'Context', description: 'Time, location and related activity.', icon: MapPin },
        { title: 'Confidence', description: 'How reliable the source or detection is.', icon: Search },
      ]),
      callout('Avoid priority inflation', 'If everything is urgent, nothing is. Priority rules should be reviewed with operators and adjusted using real event data.', 'warning'),
    ]),
    section('rules-workflows', 'F', 'Automation', 'Rules and automation workflows', [
      p(`Rules can route events, create tasks, send notifications or start an escalation timer. Automation is most useful for repeatable steps, not for making final decisions in ambiguous situations.`),
      bullets([
        'If a duress alarm is received, notify the supervisor and start a response timer.',
        'If a vehicle enters a restricted geofence after hours, create an alert for review.',
        'If a camera goes offline, create a device fault task.',
        'If an event is not acknowledged within a defined time, escalate to the next role.',
        'If multiple related events occur at one site, group them into one incident.',
      ]),
      callout('Test the exceptions', 'A rule that works for the normal case may fail during a network outage, a duplicate event or a missing asset record. Exception testing is part of automation design.', 'warning'),
    ]),
    section('notifications-escalation', 'G', 'Escalation', 'Notifications and escalation', [
      p(`Notification channels should match urgency and user preference. In-platform alerts, email, SMS, mobile push and phone calls have different reliability and response expectations.`),
      cards([
        { title: 'In-platform', description: 'Queued alerts for control room operators.', icon: Bell },
        { title: 'Mobile push', description: 'Field and supervisor notifications where supported.', icon: Smartphone },
        { title: 'SMS', description: 'A fallback for urgent or low-data situations.', icon: Mail },
        { title: 'Timer', description: 'Automatic escalation when acknowledgement is late.', icon: Timer },
      ]),
    ]),
    section('linking-context', 'H', 'Context', 'Linking events to locations and assets', [
      p(`An event without context is harder to act on. The platform should link an event to a client, site, zone, device, vehicle, vessel or person where that information is available.`),
      p(`Context also helps with reporting. A repeated gate alarm at one site may indicate a configuration issue rather than a security pattern.`),
    ]),
    section('incident-history', 'I', 'Records', 'Incident recording and response history', [
      p(`Every alert that becomes an incident should have a timeline. The timeline records when the event occurred, when it was acknowledged, who acted, what was found and how the incident was closed.`),
      bullets([
        'Original event time and received time.',
        'Acknowledgement and assignment.',
        'Actions, communications and evidence links.',
        'Resolution and closure reason.',
        'Review notes and follow-up tasks.',
      ]),
    ]),
    section('false-alerts', 'J', 'Tuning', 'Managing false alerts', [
      p(`False alerts are a major operational cost. They consume attention and can cause operators to distrust the system. The response is not simply to disable alerts; it is to tune the source and the rule.`),
      cards([
        { title: 'Thresholds', description: 'Adjust sensitivity where the device supports it.', icon: Filter },
        { title: 'Schedules', description: 'Suppress expected activity during known periods.', icon: Timer },
        { title: 'Correlation', description: 'Group related events before notifying.', icon: GitBranch },
        { title: 'Feedback', description: 'Record why an alert was false and review patterns.', icon: Search },
      ]),
    ]),
    section('human-oversight', 'K', 'Oversight', 'Human oversight and accountability', [
      p(`Automation should support people, not remove responsibility. Operators need the ability to review, override, reassign and close events with a recorded reason.`),
      checklist('Automation governance checklist', [
        'Named owner for each automation rule.',
        'Documented purpose and expected behaviour.',
        'Version history and change approval.',
        'Testing with realistic event data.',
        'Monitoring for missed or excessive alerts.',
        'Regular review with operations and clients.',
      ], 'Automation should be transparent enough that an operator can understand why an alert was created or escalated.'),
    ]),
    section('png-applications', 'L', 'PNG context', 'PNG security applications', [
      p(`Automation can be particularly useful where sites are dispersed and response resources are limited. It can help ensure that urgent events reach the right person even when the control room is busy or a site is offline.`),
      bullets([
        'After-hours monitoring for commercial and industrial sites.',
        'Geofence alerts for restricted areas and remote assets.',
        'Device fault alerts that trigger maintenance before coverage is lost.',
        'Escalation to local site contacts when a response team is unavailable.',
        'Incident summaries for client reporting.',
      ]),
    ]),
    section('opportunities', 'M', 'Outlook', 'Technology opportunities', [
      p(`Event processing can be extended carefully as the operating model matures. Potential directions include:`) ,
      bullets([
        'Richer correlation across cameras, sensors, access control and location data.',
        'Configurable workflows with approval steps for higher-risk actions.',
        'Mobile acknowledgement and escalation for field supervisors.',
        'Reporting on rule performance, false alerts and response outcomes.',
        'Human-in-the-loop review for automation that affects safety or enforcement.',
      ]),
    ]),
    section('conclusion', 'N', 'Conclusion', 'Good automation makes the operation clearer, not more complicated', [
      p(`Event processing and automation can reduce manual effort and improve response consistency. They work best when the event model is clear, the rules are tested and the human escalation path is defined.`),
      p(`For PNG operations, automation should be designed around real connectivity and staffing conditions. A smaller set of reliable rules is more valuable than a complex workflow that operators do not trust.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.1 — Unified Security Surveillance Platform', to: '/articles/unified-security-surveillance-platform-connecting-technologies' },
    { label: 'Topic 2.3 — Device Management & IoT Communication', to: '/articles/device-management-iot-communication' },
    { label: 'Topic 2.4 — Centralised Monitoring & Control Room Operations', to: '/articles/centralised-monitoring-control-room-operations' },
    { label: 'Topic 2.5 — Video Management & Intelligent Surveillance', to: '/articles/video-management-intelligent-surveillance' },
    { label: 'Topic 10 — Real-Time Alerts & Incident Management', to: '/articles/real-time-alerts-incident-management' },
  ],
};

export default topic27;
