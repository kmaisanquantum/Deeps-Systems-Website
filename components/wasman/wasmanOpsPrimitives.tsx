import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Plane, Ship, Truck } from 'lucide-react';
import type { WasManDomain } from './wasmanOpsTypes';

export const domainMeta: Record<
  WasManDomain,
  {
    label: string;
    shortLabel: string;
    icon: LucideIcon;
    hex: string;
    text: string;
    badge: string;
    dot: string;
    bar: string;
  }
> = {
  land: {
    label: 'Land operations',
    shortLabel: 'Land',
    icon: Truck,
    hex: '#34d399',
    text: 'text-emerald-300',
    badge: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
    bar: 'bg-emerald-400',
  },
  marine: {
    label: 'Marine operations',
    shortLabel: 'Marine',
    icon: Ship,
    hex: '#38bdf8',
    text: 'text-sky-300',
    badge: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
    dot: 'bg-sky-400',
    bar: 'bg-sky-400',
  },
  aerial: {
    label: 'Aerial operations',
    shortLabel: 'Aerial',
    icon: Plane,
    hex: '#fbbf24',
    text: 'text-amber-300',
    badge: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
    bar: 'bg-amber-400',
  },
};

const statusStyles: Record<string, string> = {
  active: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  idle: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  standby: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  maintenance: 'border-rose-400/30 bg-rose-500/10 text-rose-300',
  offline: 'border-slate-500/30 bg-slate-500/10 text-slate-300',
  open: 'border-rose-400/30 bg-rose-500/10 text-rose-300',
  investigating: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  responding: 'border-orange-400/30 bg-orange-500/10 text-orange-300',
  monitoring: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  resolved: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  closed: 'border-slate-500/30 bg-slate-500/10 text-slate-300',
};

const priorityStyles: Record<string, string> = {
  critical: 'border-rose-400/40 bg-rose-500/15 text-rose-300',
  high: 'border-orange-400/40 bg-orange-500/15 text-orange-300',
  medium: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
  low: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
};

const severityStyles: Record<string, string> = {
  critical: 'bg-rose-400',
  high: 'bg-orange-400',
  medium: 'bg-amber-400',
  info: 'bg-sky-400',
};

export const statusClass = (status: string) =>
  statusStyles[status.toLowerCase()] || 'border-slate-500/30 bg-slate-500/10 text-slate-300';

export const priorityClass = (priority: string) =>
  priorityStyles[priority.toLowerCase()] || 'border-slate-500/30 bg-slate-500/10 text-slate-300';

export const severityDot = (severity: string) =>
  severityStyles[severity.toLowerCase()] || 'bg-slate-400';

export const formatRelative = (iso: string | null | undefined): string => {
  if (!iso) return '—';
  const timestamp = new Date(iso).getTime();
  if (Number.isNaN(timestamp)) return '—';
  const diff = Date.now() - timestamp;
  if (diff < 45 * 1000) return 'Just now';
  const minutes = Math.round(diff / 60000);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
};

export const formatDateTime = (iso: string | null | undefined): string => {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-AU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
};

export const formatTime = (iso: string | null | undefined): string => {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-AU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
};

export const formatEventType = (value: string): string =>
  value
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase())
    .replace(/\bGps\b/g, 'GPS')
    .replace(/\bAis\b/g, 'AIS');

const detailLabels: Record<string, string> = {
  speedKph: 'Speed (km/h)',
  speedKnots: 'Speed (knots)',
  altitudeM: 'Altitude (m)',
  batteryPct: 'Battery (%)',
  patrolArea: 'Patrol area',
};

export const formatDetailKey = (value: string): string =>
  detailLabels[value] ||
  value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());

export const formatDetailValue = (value: unknown): string => {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
};

export const OpsPanel: React.FC<{
  title: string;
  eyebrow?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}> = ({ title, eyebrow, action, children, className = '', bodyClassName = '' }) => (
  <section className={`min-w-0 rounded-2xl border border-white/10 bg-[#08131e] shadow-xl shadow-black/20 ${className}`}>
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
      <div>
        {eyebrow && <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">{eyebrow}</p>}
        <h2 className="text-sm font-bold text-slate-100">{title}</h2>
      </div>
      {action}
    </header>
    <div className={`p-4 sm:p-5 ${bodyClassName}`}>{children}</div>
  </section>
);

export const StatusPill: React.FC<{ status: string; className?: string }> = ({ status, className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${statusClass(status)} ${className}`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" />
    {status}
  </span>
);

export const PriorityPill: React.FC<{ priority: string }> = ({ priority }) => (
  <span
    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${priorityClass(priority)}`}
  >
    {priority}
  </span>
);

export const DomainPill: React.FC<{ domain: WasManDomain; compact?: boolean }> = ({ domain, compact = false }) => {
  const meta = domainMeta[domain];
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${meta.badge}`}
    >
      <Icon className="h-3 w-3" />
      {compact ? meta.shortLabel : meta.label}
    </span>
  );
};

export const StatCard: React.FC<{
  label: string;
  value: React.ReactNode;
  hint?: string;
  icon: LucideIcon;
  accent?: 'emerald' | 'sky' | 'amber' | 'rose' | 'slate';
}> = ({ label, value, hint, icon: Icon, accent = 'slate' }) => {
  const accents = {
    emerald: 'border-emerald-400/20 bg-emerald-500/5 text-emerald-300',
    sky: 'border-sky-400/20 bg-sky-500/5 text-sky-300',
    amber: 'border-amber-400/20 bg-amber-500/5 text-amber-300',
    rose: 'border-rose-400/20 bg-rose-500/5 text-rose-300',
    slate: 'border-white/10 bg-white/[0.02] text-slate-300',
  };
  return (
    <div className={`rounded-2xl border p-4 ${accents[accent]}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">{label}</p>
        <Icon className="h-4 w-4 shrink-0" />
      </div>
      <p className="mt-2 font-montserrat text-2xl font-extrabold tabular-nums text-white">{value}</p>
      {hint && <p className="mt-1 text-[11px] leading-snug text-slate-400">{hint}</p>}
    </div>
  );
};

export const EmptyState: React.FC<{ title: string; description: string; icon?: LucideIcon }> = ({
  title,
  description,
  icon: Icon,
}) => (
  <div className="flex min-h-[180px] flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-8 text-center">
    {Icon && <Icon className="mb-3 h-7 w-7 text-slate-500" />}
    <p className="text-sm font-bold text-slate-200">{title}</p>
    <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-400">{description}</p>
  </div>
);
