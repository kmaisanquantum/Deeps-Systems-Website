import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

const OutcomeConsultation: React.FC = () => (
  <section className="bg-white px-5 py-16 dark:bg-[#0a0a0a] md:px-6 md:py-20">
    <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gray-950 p-7 text-white shadow-2xl shadow-emerald-950/20 md:p-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-emerald-300">
            <Sparkles className="h-4 w-4" /> Outcome-led delivery
          </div>
          <h2 className="max-w-3xl font-montserrat text-3xl font-extrabold leading-tight md:text-5xl">
            Start with the outcome, not the product.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            Tell us the operational result you need. Deeps Systems will map it to the right combination of managed support, compliance, automation, advisory, financial, logistics, agribusiness or security capabilities.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-300">
            {['Outcome-first scoping', 'Integrated delivery', 'Local PNG support', 'Measurable reporting'].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" /> {item}
              </span>
            ))}
          </div>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-4 font-bold text-gray-950 transition hover:bg-emerald-400"
        >
          Discuss your outcome <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </section>
);

export default OutcomeConsultation;
