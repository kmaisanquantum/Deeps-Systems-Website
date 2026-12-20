import React from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  Camera,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  ListChecks,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Network,
  Radio,
  ShieldAlert,
  Smartphone,
  Timer,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const incidents: {
  id: string;
  title: string;
  detail: string;
  priority: string;
  status: string;
  tone: string;
  icon: LucideIcon;
}[] = [
  {
    id: 'INC-024',
    title: 'Perimeter alarm',
    detail: 'Warehouse yard · Gate 02',
    priority: 'High',
    status: 'Assigned',
    tone: 'text-rose-300',
    icon: ShieldAlert,
  },
  {
    id: 'INC-023',
    title: 'Camera event',
    detail: 'Client site · Camera 07',
    priority: 'Medium',
    status: 'Verifying',
    tone: 'text-amber-300',
    icon: Camera,
  },
  {
    id: 'INC-022',
    title: 'Vehicle geofence',
    detail: 'Fleet unit 12 · Route A',
    priority: 'Low',
    status: 'Acknowledged',
    tone: 'text-cyan-300',
    icon: Navigation,
  },
];

const responseSteps = [
  { label: 'Detected', time: '07:42', icon: Bell },
  { label: 'Acknowledged', time: '07:43', icon: CheckCircle2 },
  { label: 'Assigned', time: '07:44', icon: Users },
  { label: 'Responding', time: '07:47', icon: Radio },
];

const channels: { label: string; icon: LucideIcon }[] = [
  { label: 'In-platform', icon: Bell },
  { label: 'Email', icon: Mail },
  { label: 'SMS', icon: MessageSquare },
  { label: 'Mobile push', icon: Smartphone },
];

const integrationTags = [
  { label: 'CCTV', icon: Camera },
  { label: 'GPS', icon: Navigation },
  { label: 'Sensors', icon: Radio },
  { label: 'Access control', icon: Lock },
  { label: 'GIS', icon: MapPin },
  { label: 'Incident records', icon: FileText },
];

const RealTimeAlertsIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of a real-time incident management dashboard showing an alert queue, response status, notification channels and an incident timeline."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-rose-400/15 text-rose-300">
            <Bell className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-100">Incident command</span>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">
          Conceptual view
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#0a2444] p-3 sm:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Live incident queue</span>
            <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-300">
              <Activity className="h-3 w-3" /> Live
            </span>
          </div>
          <ul className="space-y-2">
            {incidents.map((incident) => {
              const IncidentIcon = incident.icon;
              return (
                <li key={incident.id} className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.04] px-2.5 py-2">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 ${incident.tone}`}>
                    <IncidentIcon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-bold text-slate-500">{incident.id}</span>
                      <p className="truncate text-[10px] font-bold text-slate-100">{incident.title}</p>
                    </div>
                    <p className="truncate text-[9px] text-slate-400">{incident.detail}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-[8px] font-bold uppercase tracking-[0.1em] ${incident.tone}`}>{incident.priority}</p>
                    <p className="text-[8px] text-slate-500">{incident.status}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-2 flex items-center justify-between rounded-lg bg-white/[0.03] px-2.5 py-1.5">
            <span className="text-[8px] font-semibold uppercase tracking-[0.14em] text-slate-500">Priority · Location · Status</span>
            <span className="text-[8px] font-bold text-cyan-300">3 open incidents</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Response status</span>
              <Users className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <div className="rounded-lg bg-white/[0.04] p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-slate-500">INC-024</span>
                <span className="rounded-full bg-rose-400/15 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-rose-300">
                  High
                </span>
              </div>
              <p className="mt-1 text-[10px] font-bold text-slate-100">Response team 02</p>
              <p className="text-[9px] text-slate-400">Assigned · En route</p>
              <div className="mt-2 flex items-center gap-1.5 text-[8px] font-semibold text-emerald-300">
                <Timer className="h-3 w-3" /> ETA 12 min
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[8px] text-slate-500">
              <MapPin className="h-3 w-3 text-cyan-300" /> Warehouse yard · Gate 02
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Alert channels</span>
              <Bell className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {channels.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/[0.04] px-2 py-1.5 text-[8px] font-semibold text-slate-300"
                >
                  <Icon className="h-3 w-3 text-cyan-300" /> {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Incident timeline</span>
          <span className="text-[8px] font-semibold text-slate-500">Detect · Notify · Respond · Close</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {responseSteps.map(({ label, time, icon: Icon }, index) => (
            <div key={label} className="relative rounded-lg bg-white/[0.04] px-2 py-2">
              <div className="mb-1 flex items-center justify-between">
                <Icon className="h-3.5 w-3.5 text-cyan-300" />
                <span className="text-[8px] font-bold text-slate-500">{time}</span>
              </div>
              <p className="text-[9px] font-bold text-slate-200">{label}</p>
              {index < responseSteps.length - 1 && (
                <ArrowUpRight className="absolute -right-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 text-cyan-500 sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-start gap-2 rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06] p-2.5">
          <Eye className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <div>
            <p className="text-[10px] font-bold text-cyan-100">Shared operational view</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Alerts, assignments, status updates and records can be viewed in one place where supported.</p>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold text-amber-100">Integration note</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Alert sources and notification channels depend on supported interfaces, procedures and configuration.</p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {integrationTags.map(({ label, icon: Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300"
          >
            <Icon className="h-3 w-3 text-cyan-300" /> {label}
          </span>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { label: 'Acknowledgement', icon: CheckCircle2 },
          { label: 'Escalation', icon: ArrowUpRight },
          { label: 'Assignment', icon: ListChecks },
          { label: 'Audit trail', icon: Network },
          { label: 'Response records', icon: Clock },
        ].map(({ label, icon: Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300"
          >
            <Icon className="h-3 w-3 text-cyan-300" /> {label}
          </span>
        ))}
      </div>
    </div>
    <figcaption className="mt-2 text-center text-[10px] font-medium text-gray-500 dark:text-slate-500">
      Conceptual illustration of a real-time alert and incident management view. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default RealTimeAlertsIllustration;
