import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import Seo from '../../components/Seo';
import SocialShare from '../../components/SocialShare';
import {
  URBAN_SERIES_DESCRIPTION,
  URBAN_SERIES_TITLE,
  URBAN_SERIES_URL,
  urbanDevelopmentArticles,
} from '../../data/insights/urbanDevelopment';

const SITE_URL = 'https://dspng.tech';

const contents = [
  { id: 'why-it-matters-now', label: 'Why it matters now' },
  { id: 'safety-comes-first', label: 'Safety comes first' },
  { id: 'what-a-modern-bus-stop-needs', label: 'What a modern bus stop needs' },
  { id: 'infrastructure-needs-good-management', label: 'Infrastructure needs good management' },
  { id: 'going-digital', label: 'Going digital: using CCTV to bring order to buses and taxis' },
  { id: 'where-deeps-systems-can-help', label: 'Where Deeps Systems can help' },
  { id: 'a-practical-way-forward', label: 'A practical way forward' },
  { id: 'a-shared-responsibility', label: 'A shared responsibility' },
];

const ArticleLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 transition hover:text-emerald-900 dark:text-emerald-300 dark:decoration-emerald-500/50 dark:hover:text-emerald-200"
  >
    {children}
  </a>
);

const BulletList: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item, index) => (
      <li
        key={index}
        className="flex items-start gap-2.5 rounded-xl bg-gray-50 px-3.5 py-3 text-sm leading-relaxed dark:bg-white/[0.03]"
      >
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const NumberedList: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <ol className="space-y-3">
    {items.map((item, index) => (
      <li key={index} className="flex items-start gap-3 text-sm leading-relaxed">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-[11px] font-bold text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
          {index + 1}
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ol>
);

const ArticleSection: React.FC<{
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}> = ({ id, number, title, children }) => (
  <section id={id} className="scroll-mt-28 border-b border-gray-100 py-10 first:pt-0 last:border-0 dark:border-white/10">
    <div className="mb-3 flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-xs font-extrabold text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
        {number}
      </span>
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-700 dark:text-amber-300">
        Section {number}
      </p>
    </div>
    <h2 className="font-montserrat text-2xl font-bold leading-tight text-gray-900 dark:text-white md:text-3xl">
      {title}
    </h2>
    <div className="mt-5 space-y-5 text-base leading-relaxed text-gray-600 dark:text-slate-300">{children}</div>
  </section>
);

const UrbanDevelopmentArticlePage: React.FC = () => {
  const article = urbanDevelopmentArticles[0];
  const canonicalUrl = `${SITE_URL}${article.href}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    author: { '@type': 'Organization', name: 'Deeps Systems' },
    publisher: {
      '@type': 'Organization',
      name: 'Deeps Systems',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/logo.jpg` },
    },
    mainEntityOfPage: canonicalUrl,
    articleSection: URBAN_SERIES_TITLE,
    keywords: [
      'Urban development',
      'Public amenities',
      'Bus stops',
      'Public transport',
      'Port Moresby',
      'Papua New Guinea',
      'Systems integration',
      'Cybersecurity',
    ],
    isPartOf: { '@type': 'CreativeWorkSeries', name: URBAN_SERIES_TITLE, url: `${SITE_URL}${URBAN_SERIES_URL}` },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Insights & Perspectives', item: `${SITE_URL}/insights` },
      {
        '@type': 'ListItem',
        position: 3,
        name: URBAN_SERIES_TITLE,
        item: `${SITE_URL}${URBAN_SERIES_URL}`,
      },
      { '@type': 'ListItem', position: 4, name: article.title, item: canonicalUrl },
    ],
  };

  return (
    <div className="bg-white pt-16 dark:bg-[#0a0a0a] sm:pt-24">
      <Seo
        title={`${article.title} | Insights & Perspectives | Deeps Systems`}
        description={article.summary}
        canonicalUrl={canonicalUrl}
        type="article"
        articleSection={URBAN_SERIES_TITLE}
        tags={['Urban development', 'Public amenities', 'Bus stops', 'Public transport', 'Port Moresby', 'Papua New Guinea']}
        schema={[articleSchema, breadcrumbSchema]}
      />

      <header className="relative overflow-hidden px-5 pb-12 pt-8 md:px-6 md:pb-16 md:pt-12">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-amber-950/20 dark:via-[#0a0a0a] dark:to-emerald-950/20" />
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-gray-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="transition hover:text-emerald-600">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link to="/insights" className="transition hover:text-emerald-600">Insights &amp; Perspectives</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link to={URBAN_SERIES_URL} className="transition hover:text-emerald-600">{URBAN_SERIES_TITLE}</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="text-gray-900 dark:text-white">{article.title}</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <BookOpen className="h-3.5 w-3.5" /> Insights &amp; Perspectives
                </span>
                <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800 dark:text-amber-300">
                  {URBAN_SERIES_TITLE}
                </span>
                <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  Commentary
                </span>
              </div>

              <h1 className="font-montserrat text-3xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 max-w-2xl font-montserrat text-lg font-semibold italic leading-relaxed text-emerald-900 dark:text-emerald-100 md:text-xl">
                A city is judged by how it treats people who are waiting, walking and working in it.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <Building2 className="h-4 w-4" /> {URBAN_SERIES_TITLE}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> Port Moresby
                </span>
                <span>Deeps Systems · Insights &amp; Perspectives</span>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[1.75rem] border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-emerald-50 p-7 shadow-2xl shadow-amber-900/10 dark:border-white/10 dark:from-amber-500/[0.06] dark:via-white/[0.02] dark:to-emerald-500/[0.06] md:p-8">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
                  <Building2 className="h-7 w-7" />
                </span>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-300">
                  Publication topic
                </p>
                <p className="mt-2 font-montserrat text-2xl font-extrabold leading-tight text-gray-900 dark:text-white">
                  {URBAN_SERIES_TITLE}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
                  {URBAN_SERIES_DESCRIPTION}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="px-5 pb-16 md:px-6 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-slate-400">
                In this article
              </p>
              <nav aria-label="Article contents">
                <ol className="space-y-2">
                  {contents.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex gap-2 text-sm font-semibold leading-snug text-gray-600 transition hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300"
                      >
                        <span className="mt-0.5 text-[10px] font-bold text-gray-400 group-hover:text-amber-700 dark:text-slate-500">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="mt-5 border-t border-gray-200 pt-4 dark:border-white/10">
                <Link
                  to={URBAN_SERIES_URL}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-700 transition hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-100"
                >
                  Topic overview <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          <article className="min-w-0 w-full max-w-3xl">
            <div className="space-y-5 text-base leading-relaxed text-gray-600 dark:text-slate-300">
              <p>
                Every weekday, thousands of Port Moresby residents start and end their journey at a bus stop. Workers,
                students, mothers with young children, market vendors, the elderly and people with disabilities all pass
                through them. Yet too often a stop is little more than a patch of roadside, with limited shade, seating,
                lighting or information.
              </p>
              <p>
                Upgrading these spaces is one of the most practical ways to improve daily life in the National Capital
                District (NCD).
              </p>
            </div>

            <div className="mt-2">
              <ArticleSection id="why-it-matters-now" number="01" title="Why it matters now">
                <p>
                  The National Capital District Commission (NCDC) has set out a{' '}
                  <ArticleLink href="https://pnghausbung.com/ncdc-reveals-big-plans-to-transform-port-moresby/">
                    programme of city improvements
                  </ArticleLink>{' '}
                  ahead of the PNG Chiefs’ entry into the NRL in 2028. It has also reported{' '}
                  <ArticleLink href="https://www.ncdc.gov.pg/media/city_sivarai/parkop-secures-electric-buses-and-waste-to-energy-solution-for-port-moresby.html">
                    progress on securing electric buses
                  </ArticleLink>
                  . Better vehicles and major projects deserve better places to board them. Visitors will see our stadiums,
                  but residents will live with our footpaths, toilets and bus stops long after the games end.
                </p>
              </ArticleSection>

              <ArticleSection id="safety-comes-first" number="02" title="Safety comes first">
                <p>
                  A 2016{' '}
                  <ArticleLink href="https://asiapacific.unwomen.org/en/news-and-events/stories/2016/10/authorities-making-port-moresbys-bus-stops-and-markets-safe">
                    women’s safety audit supported by UN Women
                  </ArticleLink>{' '}
                  looked at markets and nearby bus stops, including at Gordons and Koki. Women identified disorganised crowds,
                  poor lighting, constant sexual harassment and blocked visibility as reasons they felt unsafe. They
                  recommended better lighting, shelter, seating, rubbish bins and consultation with people with disabilities.
                </p>
                <p>
                  Those recommendations remain a sound checklist. Any upgrade should be measured by one question: would a
                  woman or a child feel safe waiting here after dark?
                </p>
              </ArticleSection>

              <ArticleSection id="what-a-modern-bus-stop-needs" number="03" title="What a modern bus stop needs">
                <p>Modern does not have to mean expensive. A good Port Moresby stop should offer:</p>
                <BulletList
                  items={[
                    'A roofed shelter that gives real protection from sun and rain',
                    'Durable seating and level, accessible boarding areas',
                    'Solar lighting',
                    'A marked pull-in bay so buses stop safely, clear of traffic',
                    'A clear stop name and route information',
                    'Rubbish bins with a regular collection schedule',
                    'Open sightlines, so that no one is hidden from view',
                  ]}
                />
                <p>
                  Busier interchanges should add clean toilets, drinking water, organised vending spaces and a visible
                  security presence.
                </p>
              </ArticleSection>

              <ArticleSection id="infrastructure-needs-good-management" number="04" title="Infrastructure needs good management">
                <p>
                  A new shelter will not fix everything. A{' '}
                  <ArticleLink href="https://devpolicy.org/citizens-perceptions-of-public-transport-safety-in-port-moresby/">
                    2025 commentary on the Devpolicy Blog
                  </ArticleLink>{' '}
                  noted that PMV drivers often ignore designated stops despite repeated police appeals. Stops must be placed
                  where people actually need them, and the rules must be applied consistently.
                </p>
                <p>
                  Vendors are part of city life and many families depend on their income. In November 2026, NCDC announced a{' '}
                  <ArticleLink href="https://www.ncdc.gov.pg/media/city_sivarai/governor-parkop-announces-city-wide-enforcement-and-relocation-program-for-informal-markets-and-roadside-vendors.html">
                    programme to relocate, register and permit informal and roadside vendors
                  </ArticleLink>
                  . Its success will depend on giving traders workable places to go, close to their customers.
                </p>
              </ArticleSection>

              <ArticleSection
                id="going-digital"
                number="05"
                title="Going digital: using CCTV to bring order to buses and taxis"
              >
                <p>
                  Port Moresby does not have to start from zero. A{' '}
                  <ArticleLink href="https://www.pmnec.gov.pg/pm-marape-launches-port-moresby-cctv-command-centre-pledges-tougher-crackdown-on-crime/">
                    CCTV Command and Control Centre
                  </ArticleLink>{' '}
                  was launched in September 2025. In October 2026, Governor Powes Parkop described a{' '}
                  <ArticleLink href="https://au.news.yahoo.com/beefed-security-may-let-chiefs-200000277.html">
                    system of 400 AI-supported infrared cameras
                  </ArticleLink>
                  . The same network could help manage public transport, where coverage and image quality allow.
                </p>
                <p>A digital transport system could include:</p>
                <BulletList
                  items={[
                    <><strong>A single register</strong> of licensed buses and taxis, their owners, drivers, routes and permits</>,
                    <><strong>Number plate recognition</strong> to identify vehicles using designated stops and taxi ranks</>,
                    <><strong>Alerts</strong> for stopping in the road, blocking bays, skipping routes or operating without registration</>,
                    <><strong>QR codes</strong> on vehicles and at stops so passengers can verify an operator and report problems</>,
                    <><strong>A live dashboard</strong> to help NCDC, road transport officials and police see congestion and send officers where needed</>,
                  ]}
                />
                <p>
                  Cameras alone cannot create order. There must be marked bays and ranks, clear rules and officers who follow
                  up. Start with a pilot on one busy route or interchange. Issue warnings first, check every alert before any
                  penalty, and give operators a fair way to appeal.
                </p>
                <p>
                  Public trust matters too. Publish who can view the footage, how long it is kept and what it may be used for.
                  Transport management should focus on vehicles and should not need facial recognition.
                </p>
              </ArticleSection>

              <ArticleSection id="where-deeps-systems-can-help" number="06" title="Where Deeps Systems can help">
                <p>
                  Deeps Systems can also support the technology and technical work behind this agenda. That does not replace
                  the role of NCDC, national agencies, the police or the people who use these spaces. It means helping turn a
                  public-service plan into systems that work in Port Moresby conditions.
                </p>
                <p>Technical support can include:</p>
                <BulletList
                  items={[
                    <><strong>Technical audit and solution design.</strong> Reviewing existing stops, cameras, power and connectivity, then defining practical requirements and a reference design that can be procured and maintained locally.</>,
                    <><strong>Systems integration.</strong> Connecting cameras, vehicle and operator registers, GPS, alerts and dashboards through documented interfaces and common data standards.</>,
                    <><strong>Connectivity and power.</strong> Designing for solar power, intermittent networks and edge processing where a site cannot rely on constant broadband.</>,
                    <><strong>Data protection and cybersecurity.</strong> Role-based access, audit logs, retention rules, encryption and privacy-by-design. Transport systems should focus on vehicles, not facial recognition.</>,
                    <><strong>Control-room and reporting tools.</strong> Alert triage, operator workflows, performance reporting and maintenance schedules that fit the way teams actually work.</>,
                    <><strong>Delivery support.</strong> Procurement specifications, vendor evaluation, testing, pilot design, rollout planning and service-level agreements.</>,
                  ]}
                />
                <p>
                  We can also work with local firms, document the systems and train the people who will run them. A system
                  that cannot be maintained locally will not stay useful for long.
                </p>
                <p>
                  If you are planning a stop upgrade, a transport pilot or a CCTV-enabled interchange, we are happy to
                  discuss the technical options before procurement begins.
                </p>
              </ArticleSection>

              <ArticleSection id="a-practical-way-forward" number="07" title="A practical way forward">
                <NumberedList
                  items={[
                    <><strong>Audit every stop.</strong> Record its condition, passenger numbers, lighting, access and safety concerns.</>,
                    <><strong>Pilot before scaling.</strong> Upgrade a few busy locations, learn what works and publish the results.</>,
                    <><strong>Standardise the design.</strong> Use a small set of sturdy, repairable designs that local firms can build and maintain.</>,
                    <><strong>Budget for upkeep.</strong> Name who cleans, repairs and secures each site, and fund that work every year.</>,
                    <><strong>Invite partners.</strong> Businesses could sponsor and maintain shelters in return for modest, regulated advertising.</>,
                    <><strong>Listen to users.</strong> Involve women, youth, vendors, PMV operators and people with disabilities from the start.</>,
                  ]}
                />
              </ArticleSection>

              <ArticleSection id="a-shared-responsibility" number="08" title="A shared responsibility">
                <p>
                  NCDC can lead, but it cannot do this alone. National agencies, police, businesses, PMV operators and
                  communities all have a part to play. Residents can help by using designated stops, keeping them clean and
                  reporting damage.
                </p>
                <p>
                  Modernising bus stops is about more than concrete and steel. It is about dignity, safety and pride in our
                  capital. If we get the everyday places right, Port Moresby will be a better city for everyone who calls it
                  home.
                </p>
              </ArticleSection>
            </div>

            <SocialShare url={canonicalUrl} title={article.title} accent="emerald" className="mt-10" />
          </article>
        </div>
      </div>

      <section aria-label="Article navigation" className="border-y border-gray-100 bg-gray-50 px-5 py-10 dark:border-white/10 dark:bg-white/[0.02] md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Link
            to={URBAN_SERIES_URL}
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-800 transition hover:text-amber-600 dark:text-amber-300 dark:hover:text-amber-100"
          >
            <ArrowLeft className="h-4 w-4" /> Back to {URBAN_SERIES_TITLE}
          </Link>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-100"
          >
            All insights <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="px-5 pb-20 pt-14 md:px-6 md:pb-28 md:pt-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber-700 via-amber-800 to-slate-900 px-6 py-14 text-white md:px-12 md:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-amber-200">
              Insights &amp; Perspectives
            </p>
            <h2 className="mb-4 font-montserrat text-3xl font-bold leading-tight md:text-5xl">
              Continue the conversation on urban services.
            </h2>
            <p className="mb-8 max-w-2xl text-sm leading-relaxed text-amber-100 md:text-base">
              If you would like to share a perspective or discuss collaboration on public infrastructure and service
              delivery, get in touch.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-amber-900 transition hover:bg-amber-50"
              >
                Contact Deeps Systems <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={URBAN_SERIES_URL}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <BookOpen className="h-4 w-4" /> Explore the topic
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UrbanDevelopmentArticlePage;
