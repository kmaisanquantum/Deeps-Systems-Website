import React from 'react';
import { ArrowRight, CheckCircle2, Info, Layers } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Part2VisualStage {
  label: string;
  detail: string;
  icon: LucideIcon;
}

export interface Part2VisualConnection {
  label: string;
  icon: LucideIcon;
}

interface Part2TopicIllustrationProps {
  label: string;
  title: string;
  stages: Part2VisualStage[];
  connections: Part2VisualConnection[];
  outputs: string[];
  note: string;
}

const Part2TopicIllustration: React.FC<Part2TopicIllustrationProps> = ({
  label,
  title,
  stages,
  connections,
  outputs,
  note,
}) => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label={`Conceptual illustration for ${title}`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">{label}</span>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">
          Conceptual view
        </span>
      </div>

      <div className="mb-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <p className="font-montserrat text-sm font-bold leading-snug text-white">{title}</p>
        <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-slate-400">
          Platform context · supported interfaces · role-based access
        </p>
      </div>

      <div className="grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl border border-white/10 bg-[#0a2444] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Core flow</span>
            <span className="text-[8px] font-semibold text-slate-500">Information to action</span>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {stages.map(({ label: stageLabel, detail, icon: Icon }, index) => (
              <div key={stageLabel} className="rounded-lg border border-white/5 bg-white/[0.04] p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[8px] font-bold text-slate-600">0{index + 1}</span>
                </div>
                <p className="text-[9px] font-bold text-slate-100">{stageLabel}</p>
                <p className="mt-0.5 text-[8px] leading-relaxed text-slate-400">{detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-1 text-[8px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            <ArrowRight className="h-3 w-3 text-cyan-400" /> Structured information supports a coordinated response
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-cyan-300/20 bg-gradient-to-b from-cyan-400/10 to-white/[0.03] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-100">Connected areas</span>
              <span className="text-[8px] font-semibold text-slate-500">Where supported</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {connections.map(({ label: connectionLabel, icon: Icon }) => (
                <span
                  key={connectionLabel}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-[#0a2444] px-2 py-1.5 text-[8px] font-semibold text-slate-300"
                >
                  <Icon className="h-3 w-3 shrink-0 text-cyan-300" /> {connectionLabel}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Operational outputs</span>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
            </div>
            <div className="space-y-1.5">
              {outputs.map((output) => (
                <div key={output} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-300" />
                  <span className="text-[8px] font-semibold text-slate-300">{output}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
        <div>
          <p className="text-[10px] font-bold text-amber-100">Capability note</p>
          <p className="text-[9px] leading-relaxed text-slate-400">{note}</p>
        </div>
      </div>
    </div>
    <figcaption className="mt-2 text-center text-[10px] font-medium text-gray-500 dark:text-slate-500">
      Conceptual illustration. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default Part2TopicIllustration;
