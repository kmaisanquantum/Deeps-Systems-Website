import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, KeyRound, LockKeyhole, ShieldCheck } from 'lucide-react';
import WasManMark from '../iot/WasManMark';

interface WasManOpsLoginProps {
  onLogin: (accessCode: string) => Promise<void> | void;
  isLoggingIn: boolean;
  error: string | null;
}

const WasManOpsLogin: React.FC<WasManOpsLoginProps> = ({ onLogin, isLoggingIn, error }) => {
  const [accessCode, setAccessCode] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!accessCode.trim() || isLoggingIn) return;
    void onLogin(accessCode.trim());
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#040b12] px-4 py-12 text-slate-100">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.06) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <WasManMark className="h-11 w-10" />
            <div>
              <p className="font-montserrat text-xl font-extrabold leading-none">
                <span className="text-white">Was</span><span className="text-sky-400">Man</span>
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                Unified security operations
              </p>
            </div>
          </div>
          <Link
            to="/connected-solutions/wasman"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-semibold text-slate-400 transition hover:border-white/20 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> WasMan
          </Link>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#07131f]/95 p-6 shadow-2xl shadow-black/50 sm:p-8">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-400">
            Article 1.3 prototype
          </p>
          <h1 className="font-montserrat text-2xl font-extrabold leading-tight text-white sm:text-3xl">
            Operations command centre
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            This is a protected working prototype of the WasMan unified dashboard. All land, marine and aerial
            records are simulated.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="wasman-access-code" className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                Prototype access code
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="wasman-access-code"
                  type="password"
                  value={accessCode}
                  onChange={(event) => setAccessCode(event.target.value)}
                  autoComplete="current-password"
                  autoFocus
                  placeholder="Enter access code"
                  className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-10 pr-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2.5 text-xs font-semibold text-rose-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={!accessCode.trim() || isLoggingIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-[#03110c] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoggingIn ? 'Opening command centre…' : 'Enter command centre'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-sky-400/15 bg-sky-500/[0.06] px-3.5 py-3">
            <div className="flex items-start gap-2.5">
              <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <div>
                <p className="text-[11px] font-bold text-sky-200">Prototype access only</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Demo code: <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-sky-200">wasman-demo</code>
                  <span className="block">Replace this gate with organisation SSO before any production use.</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          Simulated data · No live GPS, AIS or drone feeds connected
        </p>
      </div>
    </div>
  );
};

export default WasManOpsLogin;
