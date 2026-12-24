import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Rocket,
  Cloud,
  Shield,
  Sun,
  Moon,
  ArrowRight,
  BookOpen,
  Building2,
  ShieldCheck
} from 'lucide-react';
import { servicesItems, advantageItems, insightsItems } from './navbarData';
import { SERIES_TITLE } from '../data/insights';
import {
  WASMAN_SERIES_TITLE,
  WASMAN_SERIES_URL,
  wasmanArticleCount,
  wasmanPart1Articles,
  wasmanPart2Articles,
} from '../data/wasmanArticles';
import {
  URBAN_SERIES_TITLE,
  URBAN_SERIES_URL,
  urbanDevelopmentArticles,
} from '../data/insights/urbanDevelopment';
import { AI_CYBERSECURITY_TITLE, AI_CYBERSECURITY_URL } from '../data/insights/aiCybersecurity';

export const NAVBAR_HEIGHT_MOBILE_CLASS = 'pt-[64px]';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileActiveSubmenu, setMobileActiveSubmenu] = useState<string | null>(null);
  const [insightsSeriesOpen, setInsightsSeriesOpen] = useState(false);
  const [wasmanSeriesOpen, setWasmanSeriesOpen] = useState(false);
  const [urbanSeriesOpen, setUrbanSeriesOpen] = useState(false);
  const [mobileSeriesOpen, setMobileSeriesOpen] = useState(false);
  const [mobileWasmanSeriesOpen, setMobileWasmanSeriesOpen] = useState(false);
  const [mobileUrbanSeriesOpen, setMobileUrbanSeriesOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const location = useLocation();
  const isWasManSection =
    location.pathname === '/connected-solutions/wasman' ||
    location.pathname.startsWith('/connected-solutions/wasman/');
  const isInsightsSection =
    location.pathname === '/insights' ||
    location.pathname.startsWith('/insights/') ||
    location.pathname.startsWith('/articles/');
  const leaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const insightsToggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setMobileActiveSubmenu(null);
    setActiveDropdown(null);
    setInsightsSeriesOpen(false);
    setWasmanSeriesOpen(false);
    setUrbanSeriesOpen(false);
    setMobileSeriesOpen(false);
    setMobileWasmanSeriesOpen(false);
    setMobileUrbanSeriesOpen(false);
  }, [location]);

  useEffect(() => {
    if (activeDropdown !== 'insights') {
      setInsightsSeriesOpen(false);
      setWasmanSeriesOpen(false);
      setUrbanSeriesOpen(false);
    }
  }, [activeDropdown]);

  useEffect(() => {
    if (mobileActiveSubmenu !== 'insights') {
      setMobileSeriesOpen(false);
      setMobileWasmanSeriesOpen(false);
      setMobileUrbanSeriesOpen(false);
    }
  }, [mobileActiveSubmenu]);

  // Lock background scroll while the mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Synchronize theme on mount
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleMouseEnter = (menu: string) => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    leaveTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleLinkClick = (e: React.MouseEvent | React.FocusEvent | React.KeyboardEvent, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        (element as HTMLElement).focus();
      }
    } else if (href.includes('#')) {
      const [path, hash] = href.split('#');
      if (location.pathname === path) {
        e.preventDefault();
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          (element as HTMLElement).focus();
        }
      } else {
        // Different page hash navigation. Let the router handle navigating to the page.
        // ScrollToTop component will handle the scroll to the correct section.
      }
    }
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleWasManNav = (e: React.MouseEvent) => {
    if (location.pathname === '/connected-solutions/wasman') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
      setActiveDropdown(null);
      return;
    }
    handleLinkClick(e, '/connected-solutions/wasman');
  };

  const toggleMobileSubmenu = (menu: string) => {
    setMobileActiveSubmenu(mobileActiveSubmenu === menu ? null : menu);
  };

  const handleKeyDown = (e: React.KeyboardEvent, menu: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveDropdown(activeDropdown === menu ? null : menu);
    } else if (e.key === 'Escape') {
      setActiveDropdown(null);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${(scrolled || isMobileMenuOpen) ? 'bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-gray-100 dark:border-white/5 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between relative z-50">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Deeps Systems Home"
        >
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-white group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-emerald-500/20">
            <img src="/assets/logo.jpg" alt="" className="w-full h-full object-contain" />
          </div>
          <span className="text-lg lg:text-2xl font-montserrat font-extrabold tracking-tight text-gray-900 dark:text-white group-hover:text-emerald-600 transition-colors">
            Deeps <span className="text-emerald-600 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Systems</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-0.5 lg:gap-2" role="menubar">

          <div className="relative group" onMouseEnter={() => handleMouseEnter('advantages')} onMouseLeave={handleMouseLeave}>
            <button 
              aria-expanded={activeDropdown === 'advantages'}
              aria-haspopup="true"
              onKeyDown={(e) => handleKeyDown(e, 'advantages')}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${activeDropdown === 'advantages' ? 'text-emerald-600' : 'text-gray-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white'}`}
            >
              Advantages <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'advantages' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'advantages' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[480px] max-w-[calc(100vw-2rem)] z-50"
                role="menu"
              >
                <div className="bg-white dark:bg-[#0d0d0d] rounded-2xl border border-gray-100 dark:border-white/10 shadow-2xl p-6 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {advantageItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href} aria-current={location.pathname === item.href.split("#")[0] ? "page" : undefined}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-emerald-50 dark:hover:bg-white/5 border border-transparent transition-all group/item"
                        role="menuitem"
                      >
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 group-hover/item:scale-110 transition-all">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-gray-900 dark:text-white mb-0.5 group-hover/item:text-emerald-600 transition-colors">{item.name}</div>
                          <div className="text-xs text-gray-600 dark:text-slate-300 leading-tight">{item.desc}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative group" onMouseEnter={() => handleMouseEnter('services')} onMouseLeave={handleMouseLeave}>
            <button 
              aria-expanded={activeDropdown === 'services'}
              aria-haspopup="true"
              onKeyDown={(e) => handleKeyDown(e, 'services')}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${activeDropdown === 'services' ? 'text-emerald-600' : 'text-gray-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white'}`}
            >
              Outcome Solutions <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'services' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[480px] max-w-[calc(100vw-2rem)] z-50"
                role="menu"
              >
                <div className="bg-white dark:bg-[#0d0d0d] rounded-2xl border border-gray-100 dark:border-white/10 shadow-2xl p-6 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {servicesItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href} aria-current={location.pathname === item.href.split("#")[0] ? "page" : undefined}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-emerald-50 dark:hover:bg-white/5 border border-transparent transition-all group/item"
                        role="menuitem"
                      >
                        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 group-hover/item:scale-110 transition-all">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white group-hover/item:text-emerald-600 transition-colors">{item.name}</div>
                          <div className="text-xs text-gray-600 dark:text-slate-400 leading-tight">{item.desc}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-bold text-gray-900 dark:text-white">Need a solution that fits your operation?</p>
                      <p className="text-[11px] text-gray-500 dark:text-slate-400">Talk to Deeps Systems about your priorities.</p>
                    </div>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500"
                    >
                      Talk to us <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative group" onMouseEnter={() => handleMouseEnter('platforms')} onMouseLeave={handleMouseLeave}>
            <button
              aria-expanded={activeDropdown === 'platforms'}
              aria-haspopup="true"
              onClick={() => setActiveDropdown(activeDropdown === 'platforms' ? null : 'platforms')}
              onKeyDown={(e) => handleKeyDown(e, 'platforms')}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${isWasManSection ? 'text-emerald-600' : 'text-gray-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white'}`}
            >
              Platforms <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'platforms' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'platforms' && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[340px] max-w-[calc(100vw-2rem)] z-50"
                role="menu"
              >
                <div className="bg-white dark:bg-[#0d0d0d] rounded-2xl border border-gray-100 dark:border-white/10 shadow-2xl p-4 animate-in fade-in slide-in-from-top-2 duration-200">
                  <Link
                    to="/connected-solutions/wasman"
                    aria-current={location.pathname === '/connected-solutions/wasman' ? 'page' : undefined}
                    onClick={handleWasManNav}
                    className="flex items-start gap-3 rounded-xl p-3 transition-all hover:bg-emerald-50 dark:hover:bg-white/5 group/item"
                    role="menuitem"
                  >
                    <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-600 transition-transform group-hover/item:scale-110">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-900 transition-colors group-hover/item:text-emerald-600 dark:text-white">
                        WasMan
                      </div>
                      <div className="text-xs leading-tight text-gray-600 dark:text-slate-400">
                        Unified Security &amp; Surveillance Platform
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative group flex items-center"
            onMouseEnter={() => handleMouseEnter('insights')}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              to="/insights"
              aria-current={isInsightsSection ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, '/insights')}
              className={`flex items-center pl-3 pr-1 py-2 text-sm font-medium transition-all duration-300 rounded-lg whitespace-nowrap ${isInsightsSection ? 'text-emerald-600' : 'text-gray-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white'}`}
            >
              <span className="hidden xl:inline">Insights &amp; Perspectives</span>
              <span className="xl:hidden">Insights</span>
            </Link>
            <button
              ref={insightsToggleRef}
              type="button"
              aria-label="Toggle Insights & Perspectives article menu"
              aria-expanded={activeDropdown === 'insights'}
              onClick={() => setActiveDropdown(activeDropdown === 'insights' ? null : 'insights')}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setActiveDropdown(null);
                  insightsToggleRef.current?.focus();
                } else {
                  handleKeyDown(e, 'insights');
                }
              }}
              className={`p-1.5 rounded-lg transition-colors ${activeDropdown === 'insights' ? 'text-emerald-600' : 'text-gray-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white'}`}
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'insights' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'insights' && (
              <div
                className="absolute top-full right-0 pt-2 w-[min(44rem,calc(100vw-2rem))] z-50"
              >
                <div className="bg-white dark:bg-[#0d0d0d] rounded-2xl border border-gray-100 dark:border-white/10 shadow-2xl p-4 animate-in fade-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-7rem)] overflow-y-auto">
                  <div className="mb-3 flex items-center justify-between gap-3 px-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                        Insights &amp; Perspectives
                      </p>
                      <p className="text-xs leading-snug text-gray-600 dark:text-slate-400">
                        Thought leadership &amp; publications
                      </p>
                    </div>
                    <Link
                      to="/insights"
                      onClick={(e) => handleLinkClick(e, '/insights')}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-500"
                    >
                      All articles <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <Link
                    to={AI_CYBERSECURITY_URL}
                    aria-current={location.pathname === AI_CYBERSECURITY_URL ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, AI_CYBERSECURITY_URL)}
                    className="mb-2 flex items-center gap-3 rounded-xl border border-cyan-200 bg-cyan-50/70 p-3 transition-colors hover:bg-cyan-100/70 dark:border-cyan-400/20 dark:bg-cyan-400/[0.06] dark:hover:bg-cyan-400/10"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-sm font-bold leading-snug text-gray-900 dark:text-white">
                        {AI_CYBERSECURITY_TITLE}
                        <span className="rounded-full bg-cyan-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-white">
                          New
                        </span>
                      </span>
                      <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-700/80 dark:text-cyan-300/80">
                        AI &amp; Cybersecurity · Commentary
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300" />
                  </Link>
                  <div className="rounded-xl border border-gray-100 bg-gray-50/70 dark:border-white/10 dark:bg-white/[0.02]">
                    <button
                      type="button"
                      onClick={() => {
                        setInsightsSeriesOpen((open) => !open);
                        setWasmanSeriesOpen(false);
                        setUrbanSeriesOpen(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setActiveDropdown(null);
                          setInsightsSeriesOpen(false);
                          insightsToggleRef.current?.focus();
                        }
                      }}
                      aria-expanded={insightsSeriesOpen}
                      aria-controls="desktop-insights-series"
                      className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-emerald-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 dark:hover:bg-white/5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                        <BookOpen className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold leading-snug text-gray-900 dark:text-white">
                          {SERIES_TITLE}
                        </span>
                        <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-slate-400">
                          10-part series
                        </span>
                      </span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-gray-500 transition-transform dark:text-slate-400 ${insightsSeriesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {insightsSeriesOpen && (
                      <div id="desktop-insights-series" className="border-t border-gray-100 p-2 dark:border-white/10">
                        <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
                          {insightsItems.map((item) => (
                            <Link
                              key={item.part}
                              to={item.href}
                              aria-current={location.pathname === item.href ? 'page' : undefined}
                              onClick={(e) => handleLinkClick(e, item.href)}
                              className={`flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
                                location.pathname === item.href
                                  ? 'bg-emerald-50 dark:bg-emerald-500/10'
                                  : 'hover:bg-emerald-50 dark:hover:bg-white/5'
                              }`}
                            >
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                                {item.part}
                              </span>
                              <span className="text-xs font-semibold leading-snug text-gray-800 dark:text-slate-200">
                                {item.shortTitle}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-2 rounded-xl border border-gray-100 bg-gray-50/70 dark:border-white/10 dark:bg-white/[0.02]">
                    <button
                      type="button"
                      onClick={() => {
                        setWasmanSeriesOpen((open) => !open);
                        setInsightsSeriesOpen(false);
                        setUrbanSeriesOpen(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setActiveDropdown(null);
                          setWasmanSeriesOpen(false);
                          insightsToggleRef.current?.focus();
                        }
                      }}
                      aria-expanded={wasmanSeriesOpen}
                      aria-controls="desktop-wasman-series"
                      className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-sky-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 dark:hover:bg-white/5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300">
                        <Shield className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold leading-snug text-gray-900 dark:text-white">
                          {WASMAN_SERIES_TITLE}
                        </span>
                        <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-slate-400">
                          {wasmanArticleCount} articles · Part 1 &amp; 2
                        </span>
                      </span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-gray-500 transition-transform dark:text-slate-400 ${wasmanSeriesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {wasmanSeriesOpen && (
                      <div id="desktop-wasman-series" className="border-t border-gray-100 p-2 dark:border-white/10">
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                          {[
                            {
                              part: 1,
                              label: 'Part 1 · The operational case',
                              articles: wasmanPart1Articles,
                              accent: 'text-[#1e6bb8] dark:text-sky-300',
                            },
                            {
                              part: 2,
                              label: 'Part 2 · Connecting the technologies',
                              articles: wasmanPart2Articles,
                              accent: 'text-cyan-700 dark:text-cyan-300',
                            },
                          ].map((group) => (
                            <div key={group.part}>
                              <p className={`mb-1 px-2 text-[10px] font-bold uppercase tracking-[0.16em] ${group.accent}`}>
                                {group.label}
                              </p>
                              <div className="grid gap-1">
                                {group.articles.map((article) => (
                                  <Link
                                    key={article.id}
                                    to={article.href}
                                    aria-current={location.pathname === article.href ? 'page' : undefined}
                                    onClick={(e) => handleLinkClick(e, article.href)}
                                    className={`flex items-start gap-2.5 rounded-lg p-2 transition-colors ${
                                      location.pathname === article.href
                                        ? 'bg-sky-50 dark:bg-sky-500/10'
                                        : 'hover:bg-sky-50 dark:hover:bg-white/5'
                                    }`}
                                  >
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sky-500/10 text-[9px] font-extrabold text-sky-700 dark:text-sky-300">
                                      {article.number}
                                    </span>
                                    <span className="text-xs font-semibold leading-snug text-gray-800 dark:text-slate-200">
                                      {article.shortTitle}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        <Link
                          to={WASMAN_SERIES_URL}
                          onClick={(e) => handleLinkClick(e, WASMAN_SERIES_URL)}
                          className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-700 transition hover:bg-sky-100 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200 dark:hover:bg-sky-500/15"
                        >
                          Series overview
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                  <div className="mt-2 rounded-xl border border-gray-100 bg-gray-50/70 dark:border-white/10 dark:bg-white/[0.02]">
                    <button
                      type="button"
                      onClick={() => {
                        setUrbanSeriesOpen((open) => !open);
                        setInsightsSeriesOpen(false);
                        setWasmanSeriesOpen(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setActiveDropdown(null);
                          setUrbanSeriesOpen(false);
                          insightsToggleRef.current?.focus();
                        }
                      }}
                      aria-expanded={urbanSeriesOpen}
                      aria-controls="desktop-urban-series"
                      className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-amber-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 dark:hover:bg-white/5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300">
                        <Building2 className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold leading-snug text-gray-900 dark:text-white">
                          {URBAN_SERIES_TITLE}
                        </span>
                        <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-slate-400">
                          {urbanDevelopmentArticles.length} article · Commentary
                        </span>
                      </span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-gray-500 transition-transform dark:text-slate-400 ${urbanSeriesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {urbanSeriesOpen && (
                      <div id="desktop-urban-series" className="border-t border-gray-100 p-2 dark:border-white/10">
                        <div className="grid gap-1">
                          {urbanDevelopmentArticles.map((article) => (
                            <Link
                              key={article.id}
                              to={article.href}
                              aria-current={location.pathname === article.href ? 'page' : undefined}
                              onClick={(e) => handleLinkClick(e, article.href)}
                              className={`flex items-start gap-2.5 rounded-lg p-2 transition-colors ${
                                location.pathname === article.href
                                  ? 'bg-amber-50 dark:bg-amber-500/10'
                                  : 'hover:bg-amber-50 dark:hover:bg-white/5'
                              }`}
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300">
                                <Building2 className="h-3 w-3" />
                              </span>
                              <span className="text-xs font-semibold leading-snug text-gray-800 dark:text-slate-200">
                                {article.shortTitle}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <Link
                          to={URBAN_SERIES_URL}
                          onClick={(e) => handleLinkClick(e, URBAN_SERIES_URL)}
                          className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200 dark:hover:bg-amber-500/15"
                        >
                          Topic overview
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="ml-1 pl-2 lg:ml-2 lg:pl-4 border-l border-gray-100 dark:border-white/10 flex items-center gap-2 lg:gap-4">
            {/* Desktop Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white transition-colors active-click"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link
              to="/contact" aria-current={location.pathname === "/contact" ? "page" : undefined}
              className="px-5 py-2.5 rounded-full quantum-gradient text-white text-sm font-bold relative btn-cta-pulse active-click shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <button 
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="text-gray-900 dark:text-white p-2 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/10"
            onClick={() => {
              if (isMobileMenuOpen) {
                setMobileActiveSubmenu(null);
              }
              setIsMobileMenuOpen(!isMobileMenuOpen);
            }}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-0 left-0 right-0 h-[100dvh] min-h-screen h-screen pt-[64px] bg-white dark:bg-[#0a0a0a] backdrop-blur-3xl z-[45] flex flex-col animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex-grow overflow-y-auto px-6 py-8 pb-[calc(6rem+env(safe-area-inset-bottom))] space-y-4">
            
            {/* Theme Toggle in Mobile */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/10 mb-2">
              <span className="font-bold text-sm uppercase tracking-widest text-gray-900 dark:text-white">Theme Mode</span>
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-full bg-white dark:bg-white/10 border border-gray-100 dark:border-white/10 text-gray-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white transition-colors active-click"
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => toggleMobileSubmenu('advantages')}
                aria-expanded={mobileActiveSubmenu === 'advantages'}
                className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-900 dark:text-white border border-gray-100 dark:border-white/10"
              >
                <div className="flex items-center gap-3">
                   <Cloud className="w-5 h-5 text-emerald-600" />
                   <span className="font-bold text-sm uppercase tracking-widest">Advantages</span>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileActiveSubmenu === 'advantages' ? 'rotate-180' : ''}`} />
              </button>

              {mobileActiveSubmenu === 'advantages' && (
                <div className="grid grid-cols-1 gap-2 pt-2 px-1">
                  {advantageItems.map(item => (
                    <Link
                      key={item.name}
                      to={item.href} aria-current={location.pathname === item.href.split("#")[0] ? "page" : undefined}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="flex items-center gap-4 p-4 bg-white dark:bg-white/5 rounded-xl text-gray-900 dark:text-white border border-gray-100 dark:border-white/10"
                    >
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600">{item.icon}</div>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">{item.name}</span>
                        <span className="text-xs text-gray-600 dark:text-slate-400">{item.desc}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <button 
                onClick={() => toggleMobileSubmenu('services')}
                aria-expanded={mobileActiveSubmenu === 'services'}
                className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-900 dark:text-white border border-gray-100 dark:border-white/10"
              >
                <div className="flex items-center gap-3">
                   <Rocket className="w-5 h-5 text-emerald-600" />
                   <span className="font-bold text-sm uppercase tracking-widest">Outcome Solutions</span>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileActiveSubmenu === 'services' ? 'rotate-180' : ''}`} />
              </button>
              
              {mobileActiveSubmenu === 'services' && (
                <div className="grid grid-cols-1 gap-2 pt-2 px-1">
                  {servicesItems.map(item => (
                    <Link
                      key={item.name} 
                      to={item.href} aria-current={location.pathname === item.href.split("#")[0] ? "page" : undefined}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="flex items-center gap-4 p-4 bg-white dark:bg-white/5 rounded-xl text-gray-900 dark:text-white border border-gray-100 dark:border-white/10"
                    >
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600">{item.icon}</div>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">{item.name}</span>
                        <span className="text-xs text-gray-600 dark:text-slate-400">{item.desc}</span>
                      </div>
                    </Link>
                  ))}

                  <Link
                    to="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3.5 text-sm font-bold text-white"
                  >
                    Talk to us <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <button
                onClick={() => toggleMobileSubmenu('platforms')}
                aria-expanded={mobileActiveSubmenu === 'platforms'}
                className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-900 dark:text-white border border-gray-100 dark:border-white/10"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-emerald-600" />
                  <span className="font-bold text-sm uppercase tracking-widest">Platforms</span>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileActiveSubmenu === 'platforms' ? 'rotate-180' : ''}`} />
              </button>

              {mobileActiveSubmenu === 'platforms' && (
                <div className="grid grid-cols-1 gap-2 pt-2 px-1">
                  <Link
                    to="/connected-solutions/wasman"
                    aria-current={location.pathname === '/connected-solutions/wasman' ? 'page' : undefined}
                    onClick={handleWasManNav}
                    className={`flex items-center gap-4 rounded-xl border p-4 transition-colors ${
                      location.pathname === '/connected-solutions/wasman'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
                        : 'border-gray-100 bg-white text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white'
                    }`}
                  >
                    <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-600">
                      <Shield className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold uppercase tracking-widest">WasMan</span>
                      <span className="text-xs text-gray-600 dark:text-slate-400">Unified Security &amp; Surveillance Platform</span>
                    </div>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0" />
                  </Link>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="relative">
                <Link
                  to="/insights"
                  aria-current={isInsightsSection ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, '/insights')}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-4 pr-12 transition-colors ${
                    isInsightsSection
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
                      : 'border-gray-100 bg-gray-50 text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white'
                  }`}
                >
                  <BookOpen className="h-5 w-5 shrink-0 text-emerald-600" />
                  <span className="font-bold text-sm uppercase tracking-widest">Insights &amp; Perspectives</span>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleMobileSubmenu('insights')}
                  aria-expanded={mobileActiveSubmenu === 'insights'}
                  aria-label="Toggle Insights & Perspectives article menu"
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-gray-900 transition-colors hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 dark:text-white dark:hover:bg-white/10"
                >
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileActiveSubmenu === 'insights' ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {mobileActiveSubmenu === 'insights' && (
                <div className="grid grid-cols-1 gap-2 pt-2 px-1">
                  <Link
                    to={AI_CYBERSECURITY_URL}
                    aria-current={location.pathname === AI_CYBERSECURITY_URL ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, AI_CYBERSECURITY_URL)}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                      location.pathname === AI_CYBERSECURITY_URL
                        ? 'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200'
                        : 'border-cyan-200 bg-cyan-50/70 text-gray-900 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-white'
                    }`}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-sm font-semibold leading-snug">
                        {AI_CYBERSECURITY_TITLE}
                        <span className="rounded-full bg-cyan-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-white">
                          New
                        </span>
                      </span>
                      <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-700/80 dark:text-cyan-300/80">
                        AI &amp; Cybersecurity · Commentary
                      </span>
                    </span>
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSeriesOpen((open) => !open);
                      setMobileWasmanSeriesOpen(false);
                      setMobileUrbanSeriesOpen(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setMobileSeriesOpen(false);
                    }}
                    aria-expanded={mobileSeriesOpen}
                    aria-controls="mobile-insights-series"
                    className="flex w-full items-start gap-3 rounded-xl border border-gray-100 bg-white p-3.5 text-left transition-colors hover:border-emerald-200 hover:bg-emerald-50/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 dark:border-white/10 dark:bg-white/5 dark:hover:border-emerald-500/30 dark:hover:bg-emerald-500/5"
                  >
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug text-gray-900 dark:text-white">
                        {SERIES_TITLE}
                      </span>
                      <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-slate-400">
                        10-part series
                      </span>
                    </span>
                    <ChevronDown className={`mt-0.5 h-4 w-4 shrink-0 text-gray-500 transition-transform dark:text-slate-400 ${mobileSeriesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileSeriesOpen && (
                    <div id="mobile-insights-series" className="grid grid-cols-1 gap-2">
                      <Link
                        to="/insights"
                        aria-current={location.pathname === '/insights' ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, '/insights')}
                        className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200"
                      >
                        Series overview
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </Link>
                      {insightsItems.map((item) => (
                        <Link
                          key={item.part}
                          to={item.href}
                          aria-current={location.pathname === item.href ? 'page' : undefined}
                          onClick={(e) => handleLinkClick(e, item.href)}
                          className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                            location.pathname === item.href
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200'
                              : 'border-gray-100 bg-white text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white'
                          }`}
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                            {item.part}
                          </span>
                          <span className="text-sm font-semibold leading-snug">{item.shortTitle}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileWasmanSeriesOpen((open) => !open);
                      setMobileSeriesOpen(false);
                      setMobileUrbanSeriesOpen(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setMobileWasmanSeriesOpen(false);
                    }}
                    aria-expanded={mobileWasmanSeriesOpen}
                    aria-controls="mobile-wasman-series"
                    className="flex w-full items-start gap-3 rounded-xl border border-gray-100 bg-white p-3.5 text-left transition-colors hover:border-sky-200 hover:bg-sky-50/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-500/30 dark:hover:bg-sky-500/5"
                  >
                    <Shield className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug text-gray-900 dark:text-white">
                        {WASMAN_SERIES_TITLE}
                      </span>
                      <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-slate-400">
                        {wasmanArticleCount} articles · Part 1 &amp; 2
                      </span>
                    </span>
                    <ChevronDown className={`mt-0.5 h-4 w-4 shrink-0 text-gray-500 transition-transform dark:text-slate-400 ${mobileWasmanSeriesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileWasmanSeriesOpen && (
                    <div id="mobile-wasman-series" className="grid grid-cols-1 gap-2">
                      <Link
                        to={WASMAN_SERIES_URL}
                        aria-current={location.pathname === WASMAN_SERIES_URL ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, WASMAN_SERIES_URL)}
                        className="flex items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 p-3.5 text-sm font-bold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200"
                      >
                        Series overview
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </Link>
                      {[
                        { part: 1, label: 'Part 1 · The operational case', articles: wasmanPart1Articles },
                        { part: 2, label: 'Part 2 · Connecting the technologies', articles: wasmanPart2Articles },
                      ].map((group) => (
                        <div key={group.part} className="grid gap-2">
                          <p className="px-1 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-slate-400">
                            {group.label}
                          </p>
                          {group.articles.map((article) => (
                            <Link
                              key={article.id}
                              to={article.href}
                              aria-current={location.pathname === article.href ? 'page' : undefined}
                              onClick={(e) => handleLinkClick(e, article.href)}
                              className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                                location.pathname === article.href
                                  ? 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200'
                                  : 'border-gray-100 bg-white text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white'
                              }`}
                            >
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-sky-500/10 text-[10px] font-extrabold text-sky-700 dark:text-sky-300">
                                {article.number}
                              </span>
                              <span className="text-sm font-semibold leading-snug">{article.shortTitle}</span>
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileUrbanSeriesOpen((open) => !open);
                      setMobileSeriesOpen(false);
                      setMobileWasmanSeriesOpen(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setMobileUrbanSeriesOpen(false);
                    }}
                    aria-expanded={mobileUrbanSeriesOpen}
                    aria-controls="mobile-urban-series"
                    className="flex w-full items-start gap-3 rounded-xl border border-gray-100 bg-white p-3.5 text-left transition-colors hover:border-amber-200 hover:bg-amber-50/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40 dark:border-white/10 dark:bg-white/5 dark:hover:border-amber-500/30 dark:hover:bg-amber-500/5"
                  >
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug text-gray-900 dark:text-white">
                        {URBAN_SERIES_TITLE}
                      </span>
                      <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-gray-500 dark:text-slate-400">
                        {urbanDevelopmentArticles.length} article · Commentary
                      </span>
                    </span>
                    <ChevronDown className={`mt-0.5 h-4 w-4 shrink-0 text-gray-500 transition-transform dark:text-slate-400 ${mobileUrbanSeriesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileUrbanSeriesOpen && (
                    <div id="mobile-urban-series" className="grid grid-cols-1 gap-2">
                      <Link
                        to={URBAN_SERIES_URL}
                        aria-current={
                          location.pathname === '/insights' && location.hash === '#urban-development-public-services'
                            ? 'page'
                            : undefined
                        }
                        onClick={(e) => handleLinkClick(e, URBAN_SERIES_URL)}
                        className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm font-bold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
                      >
                        Topic overview
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </Link>
                      {urbanDevelopmentArticles.map((article) => (
                        <Link
                          key={article.id}
                          to={article.href}
                          aria-current={location.pathname === article.href ? 'page' : undefined}
                          onClick={(e) => handleLinkClick(e, article.href)}
                          className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                            location.pathname === article.href
                              ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200'
                              : 'border-gray-100 bg-white text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white'
                          }`}
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300">
                            <Building2 className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-sm font-semibold leading-snug">{article.shortTitle}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="pt-8">
              <Link
                to="/contact" aria-current={location.pathname === "/contact" ? "page" : undefined}
                className="block w-full text-center py-4 rounded-2xl quantum-gradient text-white font-bold text-lg shadow-xl shadow-emerald-500/20"
              >
                Start Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
