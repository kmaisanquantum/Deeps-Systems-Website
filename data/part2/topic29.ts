import {
  Activity,
  Archive,
  BarChart3,
  Bell,
  Boxes,
  Camera,
  Cloud,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { bullets, callout, cards, p, section } from './types';
import type { Part2Article } from './types';

const topic29: Part2Article = {
  slug: 'cloud-infrastructure-hosting-scalability',
  topic: '2.9',
  cardLabel: 'Part 2 · Topic 09',
  cardTitle: 'Cloud Infrastructure, Hosting & Scalability',
  cardSummary:
    'Planning the infrastructure required to support reliable, secure and scalable security operations.',
  title: 'Cloud Infrastructure, Hosting & Scalability',
  subtitle:
    'Planning the infrastructure required to support reliable, secure and scalable security operations.',
  seoTitle: 'Cloud Infrastructure, Hosting & Scalability | WasMan',
  seoDescription:
    'Plan reliable security platform infrastructure: application hosting, databases, video storage, bandwidth, cloud, on-premises, hybrid, edge, backup and scalability for PNG operations.',
  visual: {
    label: 'Infrastructure & scale',
    title: 'The platform must remain dependable as sites and clients are added',
    stages: [
      { label: 'Host', detail: 'Applications and services', icon: Server },
      { label: 'Store', detail: 'Records, events and video', icon: Database },
      { label: 'Connect', detail: 'Bandwidth, links and edge', icon: Network },
      { label: 'Scale', detail: 'Capacity, monitoring and recovery', icon: Layers },
    ],
    connections: [
      { label: 'Cloud', icon: Cloud },
      { label: 'On-premises', icon: HardDrive },
      { label: 'Edge sites', icon: Cpu },
      { label: 'Cameras', icon: Camera },
      { label: 'Mobile users', icon: Smartphone },
      { label: 'APIs', icon: Globe },
    ],
    outputs: ['Reliable hosting', 'Capacity visibility', 'Recovery readiness'],
    note: 'Hosting choices depend on connectivity, data residency, budget, support capacity and client requirements. Cloud, on-premises and hybrid models each have trade-offs.',
  },
  sections: [
    section('introduction', 'A', 'Introduction', 'Infrastructure is the foundation of a dependable service', [
      p(`A security platform is only useful if it is available when an incident occurs. Infrastructure provides the servers, storage, networks and services that keep monitoring, events and records working.`),
      p(`This article explains the infrastructure decisions that support a unified platform, from application hosting to video storage and disaster recovery.`),
    ]),
    section('requirements', 'B', 'Requirements', 'Infrastructure requirements', [
      p(`Infrastructure should be sized and designed against service requirements, not only current device counts. Growth, peak load and recovery expectations matter.`),
      cards([
        { title: 'Availability', description: 'The service must be reachable when operations need it.', icon: Activity },
        { title: 'Performance', description: 'Views, events and reports must respond within acceptable time.', icon: Gauge },
        { title: 'Security', description: 'Data and access must be protected across the environment.', icon: ShieldCheck },
        { title: 'Scalability', description: 'Capacity must grow with clients, sites and devices.', icon: Layers },
      ]),
    ]),
    section('application-hosting', 'C', 'Hosting', 'Application hosting', [
      p(`The web application, APIs, background workers and integrations need a hosting model. Small deployments may use a single server; larger ones may separate services and use managed platforms.`),
      bullets([
        'Static frontend hosting or a web server.',
        'API and application services.',
        'Background workers for events and notifications.',
        'Scheduled jobs for reports and maintenance.',
        'Managed services where they reduce operational burden.',
      ]),
    ]),
    section('server-database', 'D', 'Data services', 'Server and database architecture', [
      p(`Operational data needs a reliable database design. Different data types may need different storage: relational records for assets and incidents, time-series data for telemetry, and object storage for media.`),
      cards([
        { title: 'Relational data', description: 'Clients, sites, devices, users and incidents.', icon: Database },
        { title: 'Time-series data', description: 'Location and telemetry points at volume.', icon: BarChart3 },
        { title: 'Object storage', description: 'Video, images and exported evidence.', icon: Archive },
        { title: 'Queues and workers', description: 'Asynchronous event and notification processing.', icon: GitBranch },
      ]),
      callout('Design for growth', 'A database that works for one client may not support dozens of sites and high event volumes. Indexing, retention and partitioning should be planned early.', 'warning'),
    ]),
    section('video-event-storage', 'E', 'Storage', 'Video and event storage', [
      p(`Video is usually the largest storage consumer. Retention, resolution, frame rate, bitrate and camera count determine the requirement.`),
      bullets([
        'Estimate storage before deployment, then monitor actual usage.',
        'Choose local, central or hybrid recording based on connectivity.',
        'Separate video storage from operational databases.',
        'Plan for evidence export and retention.',
        'Monitor disk health and capacity thresholds.',
        'Protect stored media from unauthorised access and deletion.',
      ]),
    ]),
    section('bandwidth', 'F', 'Network', 'Network bandwidth and connectivity', [
      p(`Bandwidth affects live video, event delivery, remote support and backup. Upload capacity at a site is often the limiting factor.`),
      p(`The design should prioritise critical traffic, compress where appropriate and avoid assuming that every camera will be viewed continuously.`),
      cards([
        { title: 'Site upload', description: 'Camera and sensor traffic leaving the site.', icon: Wifi },
        { title: 'Platform egress', description: 'Video and data delivered to users.', icon: Globe },
        { title: 'Latency', description: 'Responsiveness for live views and control actions.', icon: Activity },
        { title: 'Prioritisation', description: 'Protect critical events when links are congested.', icon: Network },
      ]),
    ]),
    section('cloud-deployment', 'G', 'Cloud', 'Cloud deployment', [
      p(`Cloud hosting can provide elastic capacity, managed databases, object storage and geographic redundancy. It also introduces recurring cost, data transfer considerations and a dependence on connectivity.`),
      bullets([
        'Choose a region that meets latency and data residency needs.',
        'Use managed services where they reduce maintenance burden.',
        'Configure autoscaling and spending limits.',
        'Protect accounts with strong identity and access controls.',
        'Monitor availability and cost together.',
        'Document data location and backup arrangements.',
      ]),
    ]),
    section('on-premises', 'H', 'On-premises', 'On-premises deployment', [
      p(`On-premises hosting can keep data local, reduce dependency on external links and provide direct control. It requires power, cooling, physical security, maintenance and skilled staff.`),
      p(`For PNG sites, on-premises infrastructure may be appropriate where connectivity is limited or data must remain on site, but it must be supported realistically.`),
    ]),
    section('hybrid', 'I', 'Hybrid', 'Hybrid infrastructure', [
      p(`A hybrid model combines local processing or storage with central services. It can keep critical functions working during a link outage and reduce bandwidth demand.`),
      cards([
        { title: 'Local recording', description: 'Keep video at the site and send references centrally.', icon: HardDrive },
        { title: 'Edge events', description: 'Process supported events locally and forward summaries.', icon: Cpu },
        { title: 'Central reporting', description: 'Aggregate operational data across sites.', icon: BarChart3 },
        { title: 'Synchronisation', description: 'Define what is sent, when and how conflicts are handled.', icon: RefreshCw },
      ]),
    ]),
    section('edge-computing', 'J', 'Edge', 'Edge computing considerations', [
      p(`Edge computing moves some processing closer to the devices. This can reduce bandwidth and improve response time, but it adds devices to manage and update.`),
      bullets([
        'Confirm the edge device can run the required workload.',
        'Plan physical security and power for edge equipment.',
        'Define what happens when the edge device fails.',
        'Manage firmware and software updates remotely where possible.',
        'Avoid storing sensitive data at the edge longer than necessary.',
      ]),
    ]),
    section('backup-dr', 'K', 'Recovery', 'Backup and disaster recovery', [
      p(`Recovery planning should define what must be restored, how quickly and from which backup. A platform that cannot restore its configuration or records is not resilient.`),
      cards([
        { title: 'Backups', description: 'Regular, encrypted copies of critical data.', icon: Archive },
        { title: 'Recovery testing', description: 'Prove that restoration works.', icon: RefreshCw },
        { title: 'Alternate hosting', description: 'A plan for extended infrastructure loss.', icon: Cloud },
        { title: 'Contact plan', description: 'Who is called and in what order.', icon: Bell },
      ]),
    ]),
    section('monitoring', 'L', 'Monitoring', 'Availability and performance monitoring', [
      p(`Monitoring should cover the user experience and the supporting infrastructure. Uptime alone does not show whether video, events or reports are working.`),
      bullets([
        'Application availability and response time.',
        'API error rates and latency.',
        'Database performance and storage capacity.',
        'Device connectivity and event ingestion rates.',
        'Video stream and recording health where integrated.',
        'Backup success and certificate expiry.',
      ]),
    ]),
    section('scalability', 'M', 'Scale', 'Scalability across clients and locations', [
      p(`Growth should be repeatable. Adding a client or site should follow a defined onboarding process rather than a custom engineering project.`),
      cards([
        { title: 'Tenant model', description: 'Separate client data and configuration.', icon: Boxes },
        { title: 'Capacity quotas', description: 'Set limits for devices, storage and users.', icon: Gauge },
        { title: 'Onboarding', description: 'Standardise site and device setup.', icon: Layers },
        { title: 'Cost visibility', description: 'Understand the cost of each client and site.', icon: BarChart3 },
      ]),
    ]),
    section('png-considerations', 'N', 'PNG context', 'PNG infrastructure considerations', [
      p(`PNG infrastructure planning must account for connectivity cost and variability, power reliability, physical security, local skills and vendor support.`),
      bullets([
        'Prefer designs that degrade gracefully when links fail.',
        'Plan for local storage and delayed synchronisation.',
        'Consider data residency and client contractual requirements.',
        'Budget for satellite or mobile links where fixed services are limited.',
        'Keep local support and spare equipment arrangements realistic.',
        'Document assumptions about power and network availability.',
      ]),
    ]),
    section('opportunities', 'O', 'Outlook', 'Technology opportunities', [
      p(`Infrastructure can evolve as client numbers, sites and data volumes grow. Potential directions include:`) ,
      bullets([
        'Managed cloud services with clear cost and capacity controls.',
        'More edge and hybrid designs for remote or low-bandwidth sites.',
        'Automated capacity, certificate and health monitoring.',
        'Regularly tested disaster recovery and restoration procedures.',
        'Infrastructure as code for repeatable and auditable deployments.',
      ]),
    ]),
    section('conclusion', 'P', 'Conclusion', 'Infrastructure should match the service promise', [
      p(`Cloud, on-premises and hybrid infrastructure can all support a security platform. The right choice depends on the service requirements, the operating environment and the organisation’s ability to support it.`),
      p(`Reliability comes from clear requirements, tested recovery and ongoing monitoring, not from a particular hosting label.`),
    ]),
  ],
  related: [
    { label: 'Topic 2.2 — System Architecture, Connectivity & Data Integration', to: '/articles/system-architecture-connectivity-data-integration' },
    { label: 'Topic 2.3 — Device Management & IoT Communication', to: '/articles/device-management-iot-communication' },
    { label: 'Topic 2.8 — Security, Access Control & Data Protection', to: '/articles/security-access-control-data-protection' },
    { label: 'Topic 2.10 — Deployment, Operations & Commercial Applications', to: '/articles/deployment-operations-commercial-applications' },
  ],
};

export default topic29;
