import {
  Database,
  Eye,
  FileText,
  Fingerprint,
  Globe,
  KeyRound,
  Lock,
  MapPin,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { bullets, callout, cards, checklist, p, section } from './types';
import type { Part2Article } from './types';

const topic28: Part2Article = {
  slug: 'security-access-control-data-protection',
  topic: '2.8',
  cardLabel: 'Part 2 · Topic 08',
  cardTitle: 'Security, Access Control & Data Protection',
  cardSummary:
    'Protecting connected devices, user accounts, operational information and client data across a unified surveillance platform.',
  title: 'Security, Access Control & Data Protection',
  subtitle:
    'Protecting connected devices, user accounts, operational information and client data across a unified surveillance platform.',
  seoTitle: 'Security, Access Control & Data Protection | WasMan',
  seoDescription:
    'Learn how authentication, role-based access, tenant separation, audit logging, data retention and cybersecurity controls can protect a unified security platform and client data.',
  visual: {
    label: 'Platform security',
    title: 'Every connected layer needs a controlled boundary',
    stages: [
      { label: 'Identify', detail: 'Users, devices and services', icon: Fingerprint },
      { label: 'Authorise', detail: 'Least-privilege access', icon: KeyRound },
      { label: 'Protect', detail: 'Encryption and segmentation', icon: Lock },
      { label: 'Account', detail: 'Audit, review and recovery', icon: ShieldCheck },
    ],
    connections: [
      { label: 'Users', icon: Users },
      { label: 'Devices', icon: Server },
      { label: 'Client data', icon: Database },
      { label: 'Video', icon: Eye },
      { label: 'Location', icon: MapPin },
      { label: 'APIs', icon: Globe },
    ],
    outputs: ['Role-based access', 'Auditable actions', 'Protected client data'],
    note: 'Security controls depend on the platform configuration, hosting environment and organisational policy. Legal and privacy requirements should be confirmed with qualified local advice.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'A connected platform expands the security boundary', [
      p(`A unified security platform connects devices, networks, users and client information. Each connection is also a potential entry point. Security must be designed into the platform, not added after deployment.`),
      p(`This article covers the main controls: authentication, authorisation, tenant separation, secure communications, auditability, data protection and recovery.`),
    ]),
    section('why-cybersecurity', 'B', 'Why it matters', 'Why cybersecurity must be built into the platform', [
      p(`Security incidents can interrupt monitoring, expose client information or allow unauthorised control of devices. The impact is operational as well as technical.`),
      cards([
        { title: 'Confidentiality', description: 'Protect video, location and client records from unauthorised access.', icon: Lock },
        { title: 'Integrity', description: 'Prevent silent changes to events, evidence or configuration.', icon: ShieldCheck },
        { title: 'Availability', description: 'Keep monitoring and response working during an incident.', icon: Server },
        { title: 'Accountability', description: 'Know who accessed or changed what.', icon: FileText },
      ]),
    ]),
    section('authentication', 'C', 'Authentication', 'User authentication', [
      p(`Every user should have a unique account. Shared logins make accountability difficult and increase the risk of credential misuse.`),
      bullets([
        'Strong password or passphrase requirements.',
        'Multi-factor authentication where the platform supports it.',
        'Single sign-on integration where available and appropriate.',
        'Session timeouts and secure session handling.',
        'Account lockout or rate limiting for repeated failures.',
        'Prompt removal of access when a person leaves a role.',
      ]),
    ]),
    section('rbac', 'D', 'Authorisation', 'Role-based access control', [
      p(`Role-based access control gives users the permissions they need for their role and no more. Permissions should be scoped by client, site, function and action.`),
      cards([
        { title: 'Operator', description: 'View events and video for assigned sites.', icon: Eye },
        { title: 'Supervisor', description: 'Assign, escalate and review incidents.', icon: Users },
        { title: 'Administrator', description: 'Manage users, devices and configuration.', icon: KeyRound },
        { title: 'Client user', description: 'View only the information agreed for that client.', icon: Globe },
      ]),
      callout('Least privilege is practical', 'A cleaner, a guard and a control room supervisor do not need the same access. Role design should follow the operating procedure, not convenience.', 'info'),
    ]),
    section('tenant-separation', 'E', 'Tenancy', 'Multi-client and tenant separation', [
      p(`A platform serving multiple security companies or clients must keep their data separate. Separation applies to records, video, users, configuration, reports and support access.`),
      bullets([
        'Logical separation of client records and permissions.',
        'Access checks at the API and data layer, not only the interface.',
        'Separate configuration where client requirements differ.',
        'Tested isolation before onboarding a new client.',
        'Support access that is explicit, time-bound and audited.',
      ]),
    ]),
    section('secure-communications', 'F', 'Communications', 'Secure communications', [
      p(`Data should be protected in transit between devices, gateways, servers and users. Encryption, certificate management and network segmentation reduce exposure.`),
      cards([
        { title: 'TLS', description: 'Encrypt supported web, API and device connections.', icon: Lock },
        { title: 'Network segmentation', description: 'Separate cameras, servers, users and administrative access.', icon: Network },
        { title: 'VPN or private links', description: 'Protect site-to-platform connectivity where appropriate.', icon: Globe },
        { title: 'Certificate lifecycle', description: 'Track expiry, renewal and device trust.', icon: RefreshCw },
      ]),
    ]),
    section('audit-logs', 'G', 'Accountability', 'Audit logs and accountability', [
      p(`Audit logs record security-relevant actions: sign-in, permission changes, video viewing, evidence export, device configuration and support access.`),
      p(`Logs should be protected from modification and retained according to policy. Reviewing them is as important as collecting them.`),
      bullets([
        'Who performed the action.',
        'What was accessed or changed.',
        'When and from where it happened.',
        'The result or error.',
        'The related client, site or device.',
      ]),
    ]),
    section('data-protection', 'H', 'Privacy', 'Data protection and privacy', [
      p(`Security platforms may hold personal information, operational details and commercially sensitive data. Data protection is both a legal and a trust issue.`),
      checklist('Data protection checklist', [
        'Classify the data held by the platform.',
        'Collect only what the service needs.',
        'Document the purpose and lawful basis for processing.',
        'Limit access by role and client.',
        'Define retention and deletion periods.',
        'Provide a process for access, correction and complaints.',
        'Review privacy requirements with qualified local advice.',
      ], 'Requirements vary by jurisdiction, contract and client sector. Do not assume one policy fits every deployment.'),
    ]),
    section('cctv-tracking-protection', 'I', 'Sensitive data', 'CCTV and tracking information protection', [
      p(`Video and location data can reveal movements, routines and relationships. It deserves stricter handling than ordinary operational metadata.`),
      cards([
        { title: 'Video access', description: 'Restrict live and recorded views to authorised roles.', icon: Eye },
        { title: 'Location history', description: 'Protect route and vessel history from unnecessary access.', icon: MapPin },
        { title: 'Evidence export', description: 'Record who exported what and why.', icon: FileText },
        { title: 'Masking', description: 'Use privacy masking where supported and appropriate.', icon: ShieldCheck },
      ]),
    ]),
    section('backup-recovery', 'J', 'Recovery', 'Backup and recovery', [
      p(`Backups protect against accidental deletion, corruption, ransomware and infrastructure failure. A backup is only useful if it can be restored.`),
      bullets([
        'Define recovery point and recovery time objectives.',
        'Encrypt backups and protect backup credentials.',
        'Keep backups separate from the production environment.',
        'Test restoration regularly, not only backup creation.',
        'Document who can authorise a restore.',
        'Review backup coverage for configuration and audit data.',
      ]),
    ]),
    section('retention-deletion', 'K', 'Retention', 'Data retention and deletion', [
      p(`Retention should be deliberate. Keeping data indefinitely increases risk and cost; deleting it too early can remove evidence or operational history.`),
      p(`The platform should support defined retention periods, legal holds where required, and secure deletion at the end of the period.`),
    ]),
    section('cyber-risks', 'L', 'Risks', 'Cybersecurity risks', [
      p(`Common risks include weak credentials, unpatched devices, exposed services, insecure APIs, phishing and excessive administrator access.`),
      cards([
        { title: 'Weak credentials', description: 'Default passwords and shared accounts are common weaknesses.', icon: KeyRound },
        { title: 'Unpatched devices', description: 'Firmware and software updates are often delayed.', icon: RefreshCw },
        { title: 'Exposed services', description: 'Devices reachable from the internet without protection.', icon: Globe },
        { title: 'Insider risk', description: 'Excessive or unmonitored access to sensitive data.', icon: Users },
      ]),
      callout('Security is ongoing', 'A one-time security review is not enough. Device fleets, users, integrations and threats change over time.', 'warning'),
    ]),
    section('png-considerations', 'M', 'PNG context', 'PNG organisational considerations', [
      p(`PNG organisations may face limited specialist capacity, variable connectivity and a mix of legacy and new systems. Practical security planning should reflect those constraints.`),
      bullets([
        'Assign clear ownership for security and privacy.',
        'Train users on phishing, passwords and incident reporting.',
        'Maintain an incident response and contact plan.',
        'Keep an inventory of devices and supported firmware.',
        'Use vendors with clear security and support commitments.',
        'Review legal, contractual and privacy obligations with local advisers.',
      ]),
    ]),
    section('opportunities', 'N', 'Outlook', 'Technology opportunities', [
      p(`Security and data protection require continuous improvement. Practical directions include:`) ,
      bullets([
        'Stronger identity controls and wider use of multi-factor authentication.',
        'Scheduled access reviews for users, roles and support accounts.',
        'Audit analytics that highlight unusual access or configuration changes.',
        'Data classification and retention automation.',
        'Regular incident response exercises and tabletop testing.',
      ]),
    ]),
    section('conclusion', 'O', 'Conclusion', 'Security is a property of the whole platform', [
      p(`Protecting a unified security platform requires controls at every layer: users, devices, networks, applications, data and operations. No single product provides complete protection.`),
      p(`The practical goal is to reduce avoidable risk, detect problems early and maintain enough evidence to investigate and improve.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.2 — System Architecture, Connectivity & Data Integration', to: '/articles/system-architecture-connectivity-data-integration' },
    { label: 'Topic 2.3 — Device Management & IoT Communication', to: '/articles/device-management-iot-communication' },
    { label: 'Topic 2.9 — Cloud Infrastructure, Hosting & Scalability', to: '/articles/cloud-infrastructure-hosting-scalability' },
    { label: 'Topic 07 — CCTV & IP Camera Integration', to: '/articles/cctv-ip-camera-integration' },
    { label: 'Topic 08 — Smart Sensors, Alarms & Access Control', to: '/articles/smart-sensors-alarms-access-control' },
  ],
};

export default topic28;
