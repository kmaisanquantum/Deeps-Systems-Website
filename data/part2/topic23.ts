import {
  Activity,
  AlertTriangle,
  Bell,
  Boxes,
  Building2,
  Camera,
  DoorOpen,
  Fingerprint,
  Gauge,
  Globe,
  HardDrive,
  Layers,
  MapPin,
  Navigation,
  Network,
  Package,
  Plug,
  Radio,
  RefreshCw,
  Trash2,
  Wifi,
  Workflow,
  Wrench,
} from 'lucide-react';
import { bullets, callout, cards, p, section, steps } from './types';
import type { Part2Article } from './types';

const topic23: Part2Article = {
  slug: 'device-management-iot-communication',
  topic: '2.3',
  cardLabel: 'Part 2 · Topic 03',
  cardTitle: 'Device Management & IoT Communication',
  cardSummary:
    'Managing connected devices, monitoring their status and bringing different IoT technologies into a coordinated platform.',
  title: 'Device Management & IoT Communication',
  subtitle:
    'Managing connected devices, monitoring their status and bringing different IoT technologies into a coordinated platform.',
  seoTitle: 'Device Management & IoT Communication | WasMan',
  seoDescription:
    'Learn how connected security devices can be registered, monitored, configured and maintained, and how IoT communication methods support a coordinated platform in Papua New Guinea.',
  visual: {
    label: 'Device management & IoT',
    title: 'A managed device fleet is easier to trust and support',
    stages: [
      { label: 'Register', detail: 'Identity, site and ownership', icon: Fingerprint },
      { label: 'Monitor', detail: 'Health, connectivity and events', icon: Activity },
      { label: 'Configure', detail: 'Settings, firmware and templates', icon: Wrench },
      { label: 'Maintain', detail: 'Lifecycle, spares and replacement', icon: Package },
    ],
    connections: [
      { label: 'Cameras', icon: Camera },
      { label: 'Sensors', icon: Radio },
      { label: 'Alarms', icon: Bell },
      { label: 'Access', icon: DoorOpen },
      { label: 'Trackers', icon: Navigation },
      { label: 'Gateways', icon: Network },
    ],
    outputs: ['Device inventory', 'Health visibility', 'Controlled changes'],
    note: 'Remote configuration and firmware management depend on the device, manufacturer and management interface. Not every device supports remote administration.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'Devices need management, not just installation', [
      p(`A connected security platform may depend on hundreds of cameras, sensors, alarm panels, access controllers and trackers. Each device has an identity, a location, a configuration and a lifecycle. Without management, the device estate becomes difficult to support.`),
      p(`Device management gives the operation a reliable inventory and a way to monitor health, apply changes and plan maintenance. It is a core part of a trustworthy platform.`),
    ]),
    section('what-device-management-means', 'B', 'Definition', 'What device management means', [
      p(`Device management covers the administrative work that keeps connected equipment usable and accountable. It includes registration, status monitoring, configuration, firmware, grouping, maintenance and decommissioning.`),
      cards([
        { title: 'Inventory', description: 'Know what devices exist, where they are and who owns them.', icon: Boxes },
        { title: 'Health', description: 'See whether devices are online, reporting and functioning.', icon: Activity },
        { title: 'Control', description: 'Apply settings and changes through an approved process.', icon: Wrench },
        { title: 'Lifecycle', description: 'Plan replacement, spares and secure disposal.', icon: RefreshCw },
      ]),
    ]),
    section('registration', 'C', 'Identity', 'Device registration and identification', [
      p(`Every device should have a unique identifier and a clear operational name. Registration links the device to a client, site, area, asset and responsible team.`),
      bullets([
        'Manufacturer serial number or hardware identifier.',
        'Platform device ID and human-readable name.',
        'Client, site, building, zone or route assignment.',
        'Device type, model, firmware and supported interfaces.',
        'Installation date, warranty and maintenance owner.',
        'Credentials or certificates managed securely.',
      ]),
      callout('Naming is operational', 'A consistent naming convention saves time during an incident. “Camera 7” is less useful than “Lae Warehouse — Gate 02 — Camera 07”.', 'info'),
    ]),
    section('health-monitoring', 'D', 'Health', 'Device health and connectivity monitoring', [
      p(`Health monitoring helps the operation detect problems before a client reports them. A device may be powered but offline, connected but not recording, or reporting events with an outdated clock.`),
      cards([
        { title: 'Online status', description: 'Last heartbeat, connection state and outage duration.', icon: Wifi },
        { title: 'Power and signal', description: 'Where devices expose power, battery or signal information.', icon: Gauge },
        { title: 'Storage and recording', description: 'Disk status, recording state and retention warnings.', icon: HardDrive },
        { title: 'Tamper and fault', description: 'Device alarms, enclosure events and configuration errors.', icon: AlertTriangle },
      ]),
    ]),
    section('configuration', 'E', 'Configuration', 'Device configuration and management', [
      p(`Configuration changes should be deliberate. A camera password change, sensor threshold adjustment or firmware update can affect monitoring if it is applied without testing and documentation.`),
      bullets([
        'Use templates for common device types where supported.',
        'Record who changed what, when and why.',
        'Test changes on a representative device or site first.',
        'Maintain a rollback or recovery procedure.',
        'Schedule updates to avoid critical monitoring periods.',
        'Review configuration drift during maintenance.',
      ]),
    ]),
    section('iot-methods', 'F', 'IoT', 'IoT communication methods', [
      p(`IoT devices use a range of communication methods. Some send small messages frequently, while others upload larger files or stream video. The platform should match the method to the device and the operational need.`),
      cards([
        { title: 'MQTT', description: 'Publish-subscribe messaging for telemetry and events.', icon: Radio },
        { title: 'HTTP APIs', description: 'Request-response access to supported device or platform data.', icon: Globe },
        { title: 'Local networks', description: 'Short-range or site networks connected through a gateway.', icon: Network },
        { title: 'Vendor protocols', description: 'Manufacturer-specific methods that require an adapter or SDK.', icon: Plug },
      ]),
    ]),
    section('mqtt-http-vendor', 'G', 'Protocols', 'MQTT, HTTP APIs and vendor-specific protocols', [
      p(`MQTT is useful where devices need lightweight, event-driven messaging. HTTP APIs are common for integrations and management operations. Vendor protocols may expose features that standard interfaces do not.`),
      p(`The platform should not assume that one method fits every device. A practical integration layer can support several methods while presenting a consistent event and device model to the application.`),
      callout('Confirm support in writing', 'The integration scope should state which device models, firmware versions, data fields and commands are supported. A generic protocol claim is not enough for delivery.', 'warning'),
    ]),
    section('interruptions', 'H', 'Resilience', 'Handling communication interruptions', [
      p(`Connectivity interruptions are normal in many environments. Devices and gateways should be designed to buffer data, retry safely and avoid creating duplicate incidents when the link returns.`),
      bullets([
        'Local buffering with a defined retention limit.',
        'Retry with backoff rather than constant reconnection attempts.',
        'Message identifiers to support duplicate detection.',
        'Clear offline status and last-seen timestamps.',
        'Recovery procedures for devices that do not reconnect automatically.',
      ]),
    ]),
    section('device-security', 'I', 'Security', 'Security of connected devices', [
      p(`Connected devices are often the weakest part of a security platform. Default passwords, unpatched firmware, exposed management interfaces and weak network separation can undermine otherwise sound controls.`),
      cards([
        { title: 'Credentials', description: 'Change default passwords and manage device credentials securely.', icon: Fingerprint },
        { title: 'Firmware', description: 'Track versions and apply supported security updates.', icon: RefreshCw },
        { title: 'Network exposure', description: 'Keep management interfaces off the public internet.', icon: Network },
        { title: 'Decommissioning', description: 'Remove access and wipe data before disposal.', icon: Trash2 },
      ]),
      callout('Device security is ongoing', 'Firmware, credentials, network access and ownership change over time. Device security should be reviewed as part of routine maintenance, not only at installation.', 'warning'),
    ]),
    section('grouping', 'J', 'Organisation', 'Device grouping by client, site and operational area', [
      p(`Grouping makes a large device estate manageable. It also supports permissions, dashboards, reporting and maintenance planning.`),
      cards([
        { title: 'Client', description: 'Separate device groups and access by customer account.', icon: Building2 },
        { title: 'Site', description: 'Group by property, campus, depot or remote location.', icon: MapPin },
        { title: 'Area', description: 'Use zones such as gate, yard, perimeter or control room.', icon: Layers },
        { title: 'Function', description: 'Group cameras, sensors, access points or trackers by role.', icon: Workflow },
      ]),
    ]),
    section('lifecycle', 'K', 'Lifecycle', 'Device lifecycle and maintenance', [
      p(`Devices move through procurement, staging, installation, operation, maintenance and retirement. Each stage should have an owner and a record.`),
      steps([
        { title: 'Procure', description: 'Confirm model, firmware, warranty and support arrangements.', icon: Package },
        { title: 'Stage', description: 'Configure and test before sending the device to site.', icon: Wrench },
        { title: 'Operate', description: 'Monitor health and respond to faults.', icon: Activity },
        { title: 'Retire', description: 'Remove access, wipe data and update the inventory.', icon: Trash2 },
      ]),
    ]),
    section('fleet-scalability', 'L', 'Scale', 'Scalability of device fleets', [
      p(`A small deployment can be managed manually. As clients, sites and devices increase, manual processes become a source of error and delay.`),
      bullets([
        'Use repeatable registration and configuration templates.',
        'Automate health checks and fault notifications.',
        'Group devices by client, site and function.',
        'Track spares and replacement stock by device type.',
        'Review platform and network capacity before adding sites.',
        'Define an onboarding checklist for each new client or location.',
      ]),
    ]),
    section('png-considerations', 'M', 'PNG context', 'PNG deployment considerations', [
      p(`Device management in PNG must account for environmental and logistical realities. Equipment may face heat, humidity, salt air, lightning, unstable power and limited physical security.`),
      bullets([
        'Specify equipment for the site environment and enclosure.',
        'Plan surge protection, battery backup and solar where needed.',
        'Use remote diagnostics to reduce unnecessary site visits.',
        'Keep spares for critical devices and common failure points.',
        'Document local support arrangements and escalation paths.',
        'Protect devices from theft, tampering and unauthorised access.',
      ]),
    ]),
    section('opportunities', 'N', 'Outlook', 'Technology opportunities', [
      p(`Device management can become more proactive as the device estate grows. The following directions are practical areas for further development.`),
      bullets([
        'Remote diagnostics and bulk configuration for supported devices.',
        'Health scoring and preventive maintenance based on device telemetry.',
        'Secure onboarding processes for new device types and manufacturers.',
        'Standardised spare management and lifecycle records across sites.',
        'Low-power sensor integration through local gateways where appropriate.',
      ]),
    ]),
    section('conclusion', 'O', 'Conclusion', 'Managed devices are the foundation of reliable monitoring', [
      p(`Device management turns a collection of installed equipment into a supportable operational estate. Registration, health monitoring, configuration control and lifecycle planning all contribute to uptime and trust.`),
      p(`For a unified security platform, the device layer is only as reliable as its management. Clear ownership and documented processes are as important as the technology itself.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.2 — System Architecture, Connectivity & Data Integration', to: '/articles/system-architecture-connectivity-data-integration' },
    { label: 'Topic 2.7 — Smart Automation & Event Processing', to: '/articles/smart-automation-event-processing' },
    { label: 'Topic 2.8 — Security, Access Control & Data Protection', to: '/articles/security-access-control-data-protection' },
    { label: 'Topic 08 — Smart Sensors, Alarms & Access Control', to: '/articles/smart-sensors-alarms-access-control' },
  ],
};

export default topic23;
