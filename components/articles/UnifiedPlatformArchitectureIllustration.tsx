import React from 'react';
import {
  ArrowDown,
  BarChart3,
  Bell,
  Building2,
  Camera,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  Eye,
  FileText,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lock,
  MapPin,
  Navigation,
  Network,
  Plane,
  Plug,
  Radio,
  Server,
  ShieldCheck,
  Ship,
  Smartphone,
  Users,
  Waves,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const sources: { label: string; icon: LucideIcon }[] = [
  { label: 'GPS & fleet', icon: Navigation },
  { label: 'CCTV & IP cameras', icon: Camera },
  { label: 'Sensors & alarms', icon: Radio },
  { label: 'Access control', icon: Lock },
  { label: 'Vessels', icon: Ship },
  { label: 'Coastal systems', icon: Waves },
  { label: 'Drone / aerial', icon: Plane },
  { label: 'Operator reports', icon: Users },
];

const layers: { title: string; detail: string; icon: LucideIcon; accent: string }[] = [
  {
    title: 'Application & dashboard',
    detail: 'Operator views, client portals and mobile access',
    icon: LayoutDashboard,
    accent: 'text-cyan-300 bg-cyan-400/10',
  },
  {
    title: 'Security & access',
    detail: 'Authentication, roles, audit and tenant boundaries',
    icon: ShieldCheck,
    accent: 'text-emerald-300 bg-emerald-400/10',
  },
  {
    title: 'Integration & API',
    detail: 'Connectors, protocols and third-party interfaces',
    icon: Plug,
    accent: 'text-sky-300 bg-sky-400/10',
  },
  {
    title: 'Data processing',
    detail: 'Normalisation, rules, correlation and alerting',
    icon: Cpu,
    accent: 'text-violet-300 bg-violet-400/10',
  },
  {
    title: 'Database & storage',
    detail: 'Operational records, media references and retention',
    icon: Database,
    accent: 'text-amber-300 bg-amber-400/10',
  },
  {
    title: 'Communication & connectivity',
    detail: 'Networks, links, gateways and message transport',
    icon: Network,
    accent: 'text-blue-300 bg-blue-400/10',
  },
  {
    title: 'Device & hardware',
    detail: 'Cameras, sensors, trackers, panels and drones',
    icon: HardDrive,
    accent: 'text-rose-300 bg-rose-400/10',
  },
];

const outputs: { label: string; icon: LucideIcon }[] = [
  { label: 'One dashboard', icon: LayoutDashboard },
  { label: 'Alerts', icon: Bell },
  { label: 'Reports', icon: BarChart3 },
  { label: 'Audit records', icon: FileText },
];

const methods = ['ONVIF', 'RTSP', 'MQTT', 'REST APIs', 'GPS protocols', 'SDKs', 'Webhooks'];

const UnifiedPlatformArchitectureIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of a unified security platform architecture showing connected devices, integration layers, data processing, storage and a centralised operations dashboard."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">Unified platform architecture</span>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">
          Conceptual view
        </span>
      </div>

      <div className="mb-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Connected sources</span>
          <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-300">
            <Globe className="h-3 w-3" /> Where supported
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {sources.map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/[0.04] px-2 py-1.5 text-[8px] font-semibold text-slate-300"
            >
              <Icon className="h-3 w-3 shrink-0 text-cyan-300" /> {label}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-xl border border-white/10 bg-[#0a2444] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Platform layers</span>
            <span className="text-[8px] font-semibold text-slate-500">Device to dashboard</span>
          </div>
          <div className="space-y-1.5">
            {layers.map(({ title, detail, icon: Icon, accent }, index) => (
              <div key={title} className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.04] px-2.5 py-2">
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${accent}`}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9px] font-bold text-slate-100">{title}</p>
                  <p className="truncate text-[8px] text-slate-400">{detail}</p>
                </div>
                <span className="text-[8px] font-bold text-slate-600">0{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-1 text-[8px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            <ArrowDown className="h-3 w-3 text-cyan-400" /> Information flows up to the operating view
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-cyan-300/20 bg-gradient-to-b from-cyan-400/10 to-white/[0.03] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-100">Platform core</span>
              <Workflow className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-cyan-300/20 bg-[#0a2444] p-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-200">
                <Cloud className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-bold text-white">Centralised environment</p>
                <p className="text-[8px] text-slate-400">Shared data, rules and access control</p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {outputs.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/[0.04] px-2 py-1.5 text-[8px] font-semibold text-slate-300"
                >
                  <Icon className="h-3 w-3 text-cyan-300" /> {label}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Tenant & access model</span>
              <KeyRound className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <div className="space-y-1.5">
              {[
                { label: 'Client A · Sites & devices', icon: Building2 },
                { label: 'Client B · Fleet & cameras', icon: Smartphone },
                { label: 'Operations team · Role-based', icon: Users },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                  <Icon className="h-3 w-3 text-cyan-300" />
                  <span className="text-[8px] font-semibold text-slate-300">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Location context</span>
              <MapPin className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                <Eye className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[8px] font-bold text-slate-200">Sites · Routes · Assets</p>
                <p className="text-[8px] text-slate-500">Shared operational context where available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Integration methods</span>
          <span className="text-[8px] font-semibold text-slate-500">Compatibility depends on the device and manufacturer</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {methods.map((method) => (
            <span
              key={method}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300"
            >
              {method}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-start gap-2 rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06] p-2.5">
          <Server className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <div>
            <p className="text-[10px] font-bold text-cyan-100">One operating environment</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Authorised users can view the information relevant to their role, client and site.</p>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold text-amber-100">Capability note</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Device support, protocol coverage and third-party integration are confirmed during solution design.</p>
          </div>
        </div>
      </div>
    </div>
    <figcaption className="mt-2 text-center text-[10px] font-medium text-gray-500 dark:text-slate-500">
      Conceptual illustration of a unified platform architecture. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default UnifiedPlatformArchitectureIllustration;
