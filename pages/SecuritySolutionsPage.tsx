import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity, ArrowRight, BarChart3, Building2, Camera, ClipboardList,
  Lock, MapPin, Route, Shield, ShieldCheck, Users,
} from 'lucide-react';
import Seo from '../components/Seo';

const capabilities = [
  { title: 'Guard Management', description: 'Organise guard profiles, assignments, qualifications and deployment details.', icon: ShieldCheck },
  { title: 'Workforce Management', description: 'Coordinate teams, rosters, attendance and day-to-day security operations.', icon: Users },
  { title: 'GPS & Patrol Tracking', description: 'View field team locations, patrol schedules and checkpoint activity.', icon: MapPin },
  { title: 'CCTV Integration', description: 'Bring camera monitoring into a connected security operations workflow.', icon: Camera },
  { title: 'Incident Management', description: 'Capture incident reports, response actions and outcomes in one record.', icon: Activity },
  { title: 'Client Reporting', description: 'Give clients a clear, restricted view of the services and sites that concern them.', icon: Building2 },
  { title: 'Site & Access Control', description: 'Coordinate site access, visitor activity and security procedures.', icon: Lock },
  { title: 'Operational Reporting', description: 'Turn security activity into practical reports for managers and clients.', icon: BarChart3 },
  { title: 'Response Coordination', description: 'Connect alerts, field teams and escalation paths for faster response.', icon: ClipboardList },
];

const steps = [
  { title: 'Assess your security operations', detail: 'We review your sites, teams, patrols, reporting and client requirements.', icon: ClipboardList },
  { title: 'Design the operating model', detail: 'We map the right combination of people, process and technology for your company.', icon: Route },
  { title: 'Connect your security functions', detail: 'Guards, patrols, CCTV, incidents and client reporting work from one operational view.', icon: ShieldCheck },
  { title: 'Improve with clear reporting', detail: 'Managers and clients get consistent records, visibility and service reporting.', icon: BarChart3 },
];

const SecuritySolutionsPage: React.FC = () => (
  <div className="bg-white pt-16 dark:bg-[#0a0a0a] sm:pt-24">
    <Seo
      title="Security Solutions | Security Operations for PNG Companies | Deeps Systems"
      description="Deeps Systems provides integrated security solutions for security companies and organisations in Papua New Guinea — guard management, patrols, CCTV, incident reporting and client visibility."
      canonicalUrl="https://dspng.tech/security-solutions"
    />

    <section className="relative overflow-hidden px-5 py-16 md:px-6 md:py-24">
      <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-300"><Shield className="h-4 w-4"/> Security solutions</div>
          <h1 className="mb-6 font-montserrat text-4xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-6xl">Security Solutions</h1>
          <p className="mb-8 max-w-xl text-lg font-semibold text-gray-600 dark:text-slate-300 md:text-xl">Integrated security operations for security companies and organisations.</p>
          <p className="mb-8 max-w-xl leading-relaxed text-gray-600 dark:text-slate-400">Deeps Systems helps security companies and organisations coordinate guards, patrols, sites, incidents and client reporting from one operational view. The result is clearer visibility, faster response and consistent service reporting across Papua New Guinea and the Pacific.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-blue-700 px-7 py-3.5 font-bold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-500 hover:to-blue-600">Discuss your security operations <ArrowRight className="h-4 w-4"/></Link>
            <Link to="/solutions#details-security" className="inline-flex items-center gap-2 rounded-full border border-sky-600/30 px-6 py-3.5 font-bold text-sky-700 transition hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-white/5">See the outcome overview <ArrowRight className="h-4 w-4 text-sky-300"/></Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-gray-950 shadow-2xl shadow-blue-950/20 dark:border-white/10">
          <div className="grid gap-px bg-white/5 sm:grid-cols-2">
            {[{ value:'One view', label:'Security operations' },{ value:'Multi-site', label:'Teams and locations' },{ value:'Live', label:'Field and guard visibility' },{ value:'Client-ready', label:'Service reporting' }].map(stat => (
              <div key={stat.label} className="bg-gray-950 px-6 py-8"><p className="font-montserrat text-2xl font-extrabold text-sky-300">{stat.value}</p><p className="mt-2 text-xs font-semibold uppercase tracking-widest text-slate-400">{stat.label}</p></div>
            ))}
          </div>
          <div className="border-t border-white/10 bg-black/40 px-5 py-3"><span className="text-xs text-slate-400">Security operations · Capability overview</span></div>
        </div>
      </div>
    </section>

    <section className="px-5 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-300">Capabilities</p>
          <h2 className="mb-4 font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-5xl">What we bring together</h2>
          <p className="text-gray-600 dark:text-slate-400">Connect the people, sites and systems that keep your security operation running.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, description, icon: Icon }) => (
            <article key={title} className="group rounded-2xl border border-gray-100 bg-gray-50/80 p-6 transition hover:-translate-y-1 hover:border-sky-500/30 hover:shadow-xl hover:shadow-blue-950/5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-5 inline-flex rounded-xl bg-sky-500/10 p-3 text-sky-600 transition group-hover:bg-sky-600 group-hover:text-white"><Icon className="h-5 w-5"/></div>
              <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-gray-50 px-5 py-16 dark:bg-white/[0.02] md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-300">Our approach</p>
          <h2 className="mb-4 font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-5xl">Built around your operation</h2>
          <p className="text-gray-600 dark:text-slate-400">We start with how your security company works today, then connect the functions that need a shared view.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {steps.map(({ title, detail, icon: Icon }, index) => (
            <article key={title} className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-6 dark:border-white/10 dark:bg-[#0a0a0a]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-300"><Icon className="h-5 w-5"/></div>
              <div><span className="mb-2 block text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-300">0{index + 1}</span><h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">{title}</h3><p className="text-sm leading-relaxed text-gray-600 dark:text-slate-400">{detail}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="px-5 pb-20 md:px-6 md:pb-28">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gray-950 px-6 py-14 text-center text-white md:px-12 md:py-20">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300"><Shield className="h-7 w-7"/></div>
        <h2 className="mx-auto mb-5 max-w-4xl font-montserrat text-3xl font-bold leading-tight md:text-5xl">Let's build a security operation that fits your company.</h2>
        <p className="mb-8 text-sm font-medium tracking-wide text-slate-300">Talk to Deeps Systems about your sites, teams, reporting and response requirements.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-7 py-3.5 font-bold text-white transition hover:bg-sky-500">Discuss your requirements <ArrowRight className="h-4 w-4"/></Link>
          <Link to="/solutions#details-security" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-bold text-white">Back to Outcome Solutions <ArrowRight className="h-4 w-4"/></Link>
        </div>
      </div>
    </section>
  </div>
);

export default SecuritySolutionsPage;
