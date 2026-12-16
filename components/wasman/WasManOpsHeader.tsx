import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, LogOut, Radio, RefreshCw, ShieldCheck } from 'lucide-react';
import WasManMark from '../iot/WasManMark';
import { formatRelative, formatTime } from './wasmanOpsPrimitives';

interface WasManOpsHeaderProps {
  operator: { name: string; role: string } | null;
  lastUpdated: string | null;
  isRefreshing: boolean;
  onRefresh: () => void;
  onLogout: () => void;
}

const WasManOpsHeader: React.FC<WasManOpsHeaderProps> = ({
  operator,
  lastUpdated,
  isRefreshing,
  onRefresh,
  onLogout,
}) => {
  const [clock, setClock] = useState(() => new Date().toISOString());

  useEffect(() => {
    const interval = window.setInterval(() => setClock(new Date().toISOString()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const initials = (operator?.name || 'Operations Operator')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040b12]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/connected-solutions/wasman"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-white/20 hover:text-white"
            aria-label="Back to WasMan"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <WasManMark className="hidden h-9 w-8 shrink-0 sm:block" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-montserrat text-sm font-extrabold leading-none text-white sm:text-base">
                WasMan <span className="text-sky-400">Command</span>
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Live simulation
              </span>
            </div>
            <p className="mt-1 truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Unified security operations · Article 1.3 prototype
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 lg:flex">
            <Radio className="h-3.5 w-3.5 text-sky-300" />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">Last sync</p>
              <p className="text-[11px] font-semibold text-slate-200">
                {lastUpdated ? formatRelative(lastUpdated) : 'Awaiting data'}
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 sm:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">Local time</p>
              <p className="font-mono text-[11px] font-semibold tabular-nums text-slate-200">{formatTime(clock)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-white/20 hover:text-white disabled:opacity-50"
            aria-label="Refresh operations data"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-2.5 py-1.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-[10px] font-extrabold text-emerald-300">
              {initials}
            </div>
            <div className="hidden sm:block">
              <p className="text-[10px] font-bold text-slate-200">{operator?.name || 'Operations Operator'}</p>
              <p className="text-[9px] text-slate-500">{operator?.role || 'Prototype operator'}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-[11px] font-semibold text-slate-400 transition hover:border-rose-400/30 hover:text-rose-200"
          >
            <LogOut className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default WasManOpsHeader;
