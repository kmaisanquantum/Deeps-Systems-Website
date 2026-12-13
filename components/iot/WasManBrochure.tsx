import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Camera,
  Check,
  ClipboardList,
  Download,
  Globe,
  Mail,
  MapPin,
  Monitor,
  Radar,
  ShieldCheck,
  Ship,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const DeepsSystemsLogo: React.FC = () => (
  <div className="flex items-center gap-3">
    <img src="/assets/logo.jpg" alt="" className="h-11 w-11 rounded-xl object-contain" />
    <div>
      <p className="font-montserrat text-xl font-extrabold tracking-tight text-gray-900">
        Deeps <span className="text-emerald-600">Systems</span>
      </p>
      <p className="text-[10px] font-semibold text-slate-500">Innovative Solutions. A Smarter PNG.</p>
    </div>
  </div>
);

const WasManMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 74" className={className} role="img" aria-label="WasMan shield">
    <path d="M32 2 60 12v22c0 18-12 30-28 36C16 64 4 52 4 34V12L32 2Z" fill="#0b3a6f" />
    <path d="M32 8 54 16v18c0 14-9 24-22 29C19 58 10 48 10 34V16L32 8Z" fill="#1e6bb8" />
    <path d="M8 44 Q30 36 56 20" fill="none" stroke="#f5c542" strokeWidth="4" strokeLinecap="round" />
    <text x="32" y="45" textAnchor="middle" fontSize="28" fontWeight="800" fill="#ffffff" fontFamily="Montserrat, sans-serif">W</text>
  </svg>
);

const brochureTiles: { label: string; icon: LucideIcon; color: string }[] = [
  { label: 'GPS Vehicle & Fleet Tracking', icon: MapPin, color: 'bg-sky-500' },
  { label: 'Boat, Vessel & Maritime Tracking', icon: Ship, color: 'bg-blue-600' },
  { label: 'Coastal & Sea Surveillance', icon: Waves, color: 'bg-cyan-500' },
  { label: 'CCTV & IP Camera Integration', icon: Camera, color: 'bg-violet-600' },
  { label: 'Remote Video Monitoring', icon: Monitor, color: 'bg-emerald-600' },
  { label: 'Smart Sensors, Alarms & Access Control', icon: ShieldCheck, color: 'bg-amber-500' },
  { label: 'Drone & Aerial Surveillance', icon: Radar, color: 'bg-green-600' },
  { label: 'Real-Time Alerts & Notifications', icon: Bell, color: 'bg-red-500' },
  { label: 'Incident Reporting & Response Management', icon: ClipboardList, color: 'bg-blue-700' },
];

const WasManBrochure: React.FC = () => (
  <section id="wasman-brochure" className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-100 px-5 py-16 md:px-6 md:py-24">
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-2xl shadow-blue-950/10">
      <div className="bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] px-6 py-5 text-white md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="rounded-2xl bg-white px-4 py-3 shadow-lg shadow-blue-950/20">
            <DeepsSystemsLogo />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/assets/wasman-brochure.pdf"
              download
              data-brochure-download
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0b3a6f] transition hover:bg-blue-50"
            >
              <Download className="h-4 w-4" /> Download brochure
            </a>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-blue-100">
              WasMan platform brochure
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-10 px-6 py-10 md:px-10 md:py-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 flex items-center gap-4">
            <WasManMark className="h-16 w-16 shrink-0" />
            <div>
              <p className="font-montserrat text-4xl font-extrabold leading-none">
                <span className="text-[#0b3a6f]">Was</span><span className="text-[#1e6bb8]">Man</span>
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#1e6bb8]">
                Unified Security &amp; Surveillance Platform
              </p>
            </div>
          </div>

          <h2 className="font-montserrat text-3xl font-extrabold leading-tight text-[#0b3a6f] md:text-4xl">
            One Platform. One Dashboard.
            <br />
            <span className="text-[#1e6bb8]">Complete Security Visibility.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            <strong className="text-[#0b3a6f]">WasMan</strong> brings together your GPS tracking, CCTV, marine
            surveillance and more — into one centralised security management platform.
          </p>

          <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
            <p className="text-sm leading-relaxed text-slate-700">
              For security companies in Papua New Guinea, <strong className="text-[#0b3a6f]">WasMan</strong> helps
              you modernise your operations with technology integration and smarter management.
            </p>
            <ul className="mt-4 grid gap-2">
              {['Smarter Security Operations', 'Greater Operational Control', 'Enhanced Public Safety'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-semibold text-[#0b3a6f]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1e6bb8] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid content-start gap-3 sm:grid-cols-2">
          {brochureTiles.map(({ label, icon: TileIcon, color }) => (
            <div key={label} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white ${color}`}>
                <TileIcon className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold leading-snug text-[#0b3a6f]">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#0b3a6f] px-6 py-5 text-white md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#0b3a6f] transition hover:bg-blue-50"
            >
              Contact Us Today <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="/assets/wasman-brochure.pdf"
              download
              data-brochure-download
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <Download className="h-4 w-4" /> Download brochure
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-blue-50">
            <a href="mailto:wokman@dspng.tech" className="inline-flex items-center gap-2 transition hover:text-white">
              <Mail className="h-4 w-4" /> wokman@dspng.tech
            </a>
            <a
              href="https://www.dspng.tech"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <Globe className="h-4 w-4" /> www.dspng.tech
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-blue-100 px-6 py-4 text-xs md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-bold italic text-[#0b3a6f]">
          WasMan – Connecting Security. Intelligence. Operations.
        </p>
        <div className="flex items-center gap-2">
          <img src="/assets/logo.jpg" alt="" className="h-8 w-8 rounded-lg object-contain" />
          <span className="font-semibold text-slate-500">
            Powered by <strong className="text-gray-900">Deeps <span className="text-emerald-600">Systems</span></strong>
          </span>
        </div>
      </div>
    </div>
  </section>
);

export default WasManBrochure;
