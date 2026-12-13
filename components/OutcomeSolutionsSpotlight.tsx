import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileSearch, Headset, Landmark, Shield, ShieldCheck, Sprout, Truck, Workflow } from 'lucide-react';

const outcomes = [
  {
    name: 'Managed IT Support',
    description: 'Proactive monitoring, incident response and operational uptime.',
    icon: Headset,
    href: '/solutions#details-managed-it',
    pills: ['24/7 monitoring', 'Incident response', 'Device management'],
  },
  {
    name: 'Digital Compliance',
    description: 'Data protection, regulatory alignment and audit readiness.',
    icon: ShieldCheck,
    href: '/solutions#details-compliance',
    pills: ['Obligations', 'Controls & policy', 'Audit trail'],
  },
  {
    name: 'Cloud & Automation',
    description: 'Workflow automation, cost optimisation and cloud-native transformation.',
    icon: Workflow,
    href: '/solutions#details-automation',
    pills: ['Workflow automation', 'Integrations', 'Approvals'],
  },
  {
    name: 'ICT Advisory',
    description: 'Strategic technology planning, digital roadmaps and architecture modernisation.',
    icon: FileSearch,
    href: '/solutions#details-advisory',
    pills: ['Maturity assessment', 'Digital roadmap', 'Architecture review'],
  },
  {
    name: 'Financial Institutions',
    description: 'SME-in-a-box SaaS, Kina-based subscriptions and fraud detection.',
    icon: Landmark,
    href: '/solutions#details-financial',
    pills: ['Accounts & KYC', 'Transactions', 'Fraud alerts'],
  },
  {
    name: 'Energy & Logistics',
    description: 'Route optimisation, predictive maintenance and fleet visibility.',
    icon: Truck,
    href: '/solutions#details-logistics',
    pills: ['Fleet tracking', 'Fuel management', 'Route dispatch'],
  },
  {
    name: 'Agribusiness',
    description: 'Traceability, export readiness and cold-chain telemetry.',
    icon: Sprout,
    href: '/solutions#details-agribusiness',
    pills: ['Farm & plot registry', 'Batch traceability', 'Buyer portal'],
  },
  {
    name: 'Security Solutions',
    description: 'Guard management, patrols, incidents and client reporting.',
    icon: Shield,
    href: '/solutions#details-security',
    pills: ['Guard management', 'Patrol tracking', 'Client portal'],
  },
];

const OutcomeSolutionsSpotlight: React.FC = () => (
  <section className="relative isolate overflow-hidden border-y border-sky-500/20 bg-gray-950 px-5 py-16 text-white md:px-6 md:py-24">
    <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
    <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
    <div className="relative mx-auto max-w-7xl">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.2em] text-sky-300"><Shield className="h-3.5 w-3.5" /> Outcome Solutions</div>
        <h2 className="font-montserrat text-3xl font-extrabold leading-tight md:text-5xl">One suite. <span className="text-sky-400">Every operation covered.</span></h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">Outcome-led services for Papua New Guinea and the Pacific — connecting teams, field operations and customers in one operating model.</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {outcomes.map(({ name, description, icon: Icon, href, pills }) => (
          <article key={name} className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-sky-400/30 hover:bg-white/10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300"><Icon className="h-6 w-6" /></span>
            <h3 className="mt-5 font-montserrat text-lg font-bold text-white">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            <div className="mt-4 flex flex-wrap gap-2">{pills.map(pill => <span key={pill} className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200">{pill}</span>)}</div>
            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
              <Link to={href} className="inline-flex items-center gap-1 text-sm font-bold text-sky-300 transition hover:text-sky-200">Explore <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default OutcomeSolutionsSpotlight;
