import {
  Building2,
  Download,
  MapPin,
  Mountain,
  Radio,
  Satellite,
  Signal,
  Users,
  Wifi,
  WifiOff,
  Zap,
} from 'lucide-react';
import { bullets, callout, cards, p, section } from './types';
import type { InsightArticle } from './types';

const part6: InsightArticle = {
  slug: 'rural-connectivity-digital-inclusion',
  part: 6,
  title: 'Connectivity – The Foundation of Digital Inclusion',
  subtitle:
    'The infrastructure and geography behind rural connectivity in Papua New Guinea — and why digital transformation must not exclude people without reliable internet.',
  cardTitle: 'Connectivity – The Foundation of Digital Inclusion',
  cardSummary:
    'Every digital justice service depends on connectivity. For rural PNG, that foundation is uneven — and must be built with inclusion in mind.',
  focus: 'Connectivity',
  publishedAt: '2026-11-10',
  readingTime: '9 min read',
  hero: 'connectivity',
  sections: [
    section('introduction', 'Introduction', 'No connection, no digital service', [
      p(
        'Every digital service discussed in this series depends on a connection. Information portals, referral networks, mobile enquiries, remote advice and digital records all assume that data can move between people and institutions. Where that assumption fails, the service fails — regardless of how well it is designed.',
      ),
      p(
        'In Papua New Guinea, connectivity is uneven. Towns and provincial centres often have usable mobile data and fixed broadband. Many rural and remote communities do not. The reasons are physical, economic and institutional: difficult terrain, sparse populations, the cost of extending infrastructure, limited electricity and the economics of serving small markets.',
      ),
      p(
        'This article examines the connectivity foundation. It argues that digital transformation in the justice sector must be planned around the reality of uneven access, not around the assumption that coverage will eventually solve itself.',
      ),
    ]),
    section('challenge', 'The challenge', 'Geography makes infrastructure expensive', [
      p(
        'Laying fibre across mountains, rivers and islands is costly. Building and powering mobile towers in areas with low population density is difficult to justify commercially. Maintaining equipment in remote locations is expensive and slow. These are not temporary problems; they are structural features of the country.',
      ),
      cards(
        [
          { title: 'Terrain', description: 'Mountains, rivers and islands make physical build-out difficult.', icon: Mountain },
          { title: 'Distance', description: 'Sparse populations spread infrastructure costs across few users.', icon: MapPin },
          { title: 'Power', description: 'Sites may lack reliable electricity for network equipment.', icon: Zap },
          { title: 'Maintenance', description: 'Remote repairs are slow and expensive to organise.', icon: WifiOff },
        ],
        2,
      ),
      p(
        'The result is a patchwork. A community may have signal at the top of a hill but not in the village. Coverage may exist but be too expensive for daily use. A school may have a connection while the health post next door does not. Any justice service that assumes uniform connectivity will misjudge where and how it can be used.',
      ),
    ]),
    section('partnerships', 'Partnerships', 'Telecommunications partnerships and shared infrastructure', [
      p(
        'No justice institution can build a national network on its own. Progress depends on partnerships with telecommunications operators, internet service providers, development partners and community organisations. These partnerships can extend coverage, reduce costs and align investment with public priorities.',
      ),
      p(
        'Useful partnership models include co-locating services at existing connected sites, negotiating subsidised or zero-rated access to essential public information, and sharing infrastructure such as towers, power and backhaul. Community networks, where local organisations operate small-scale connectivity, can also reach places commercial operators may not prioritise.',
      ),
      bullets([
        'Agree public-interest access terms for essential legal information.',
        'Co-locate digital access points in schools, health facilities and community centres.',
        'Share power and backhaul where infrastructure already exists.',
        'Support community network models where appropriate.',
        'Plan for maintenance and operating costs, not only installation.',
      ]),
      callout(
        'Connectivity is an operating cost, not a one-off project',
        'A connection that is installed but not maintained, powered or funded will not deliver services. Budget for ongoing operation from the outset.',
        'warning',
      ),
    ]),
    section('satellite', 'Satellite', 'Satellite and alternative connectivity', [
      p(
        'Satellite connectivity has become more practical for remote areas, with lower-cost services and smaller terminals than in the past. It can provide a connection where terrestrial infrastructure is absent or unreliable. For isolated communities, a satellite link at a shared community site may be the difference between being connected and being cut off.',
      ),
      p(
        'Satellite is not a universal answer. It can be affected by weather, has latency that varies by technology, and requires power, equipment and maintenance. Costs and data allowances must be managed carefully. It is best used as part of a mix: satellite for the most remote sites, mobile data where coverage exists, and fixed links where they are available.',
      ),
      cards(
        [
          { title: 'Satellite', description: 'Reaches locations beyond terrestrial coverage.', icon: Satellite },
          { title: 'Mobile data', description: 'Practical where coverage exists and is affordable.', icon: Signal },
          { title: 'Fixed broadband', description: 'Useful for institutions and shared access points.', icon: Wifi },
          { title: 'Radio and mesh', description: 'Can support local links and community networks.', icon: Radio },
        ],
        2,
      ),
    ]),
    section('low-bandwidth', 'Design', 'Building for low bandwidth', [
      p(
        'A service designed for fast connections will be painful or unusable on a slow one. Low-bandwidth design is therefore a form of inclusion. It means keeping pages small, avoiding unnecessary media, compressing where possible, and allowing users to complete tasks without loading large amounts of data.',
      ),
      bullets([
        'Lightweight pages that load on slow connections.',
        'Text-first content with optional media.',
        'Forms that save progress and work with interruptions.',
        'Compressed images and minimal third-party scripts.',
        'Clear feedback while content loads or sends.',
        'Graceful degradation when a connection drops.',
      ]),
      p(
        'These choices also reduce cost for users on metered data. A service that consumes less data is more likely to be used repeatedly, especially by people who must pay for every megabyte.',
      ),
    ]),
    section('offline', 'Inclusion', 'Offline and shared community connectivity', [
      p(
        'Where connectivity is absent or unreliable, offline resources and shared access points keep people connected to information and services. A community centre with a computer, a tablet or a trained facilitator can serve people who have no device or no data. Downloaded materials can be carried to areas with no connection at all.',
      ),
      cards(
        [
          { title: 'Community access points', description: 'Shared devices and assisted access at trusted local sites.', icon: Building2 },
          { title: 'Downloadable packs', description: 'Information that can be saved and used without a live connection.', icon: Download },
          { title: 'Local facilitators', description: 'Trained people who help others use digital services safely.', icon: Users },
          { title: 'Printed materials', description: 'Reliable fallback for areas with no digital access.', icon: WifiOff },
        ],
        2,
      ),
      p(
        'Shared access must be managed with privacy in mind. A person discussing a sensitive legal matter needs a private space and a facilitator who understands confidentiality. Shared connectivity should not become shared exposure.',
      ),
    ]),
    section('exclusion', 'Safeguard', 'Digital transformation must not exclude', [
      p(
        'There is a real risk that digital transformation widens the gap it was meant to close. If services move online before connectivity and digital literacy reach rural areas, the people with the least access may find it even harder to obtain help. A justice system that becomes “digital by default” without a supported alternative becomes less accessible, not more.',
      ),
      p(
        'The principle should be digital as an addition, never as a replacement for every other channel. In-person services, phone lines, community intermediaries and printed information must remain available for people who cannot use digital services, whether because of coverage, cost, disability, literacy or choice. Inclusion means designing for the people who are hardest to reach, not only for those who are easiest to serve.',
      ),
      callout(
        'Design for the least connected',
        'If a service works for a community with no reliable internet and no personal device, it will also work for everyone else. Designing for the hardest case is a reliable path to genuine inclusion.',
        'success',
      ),
    ]),
    section('conclusion', 'Conclusion', 'The foundation has to be built deliberately', [
      p(
        'Connectivity is the foundation of digital inclusion, and in rural Papua New Guinea that foundation is still incomplete. It will not be completed by market forces alone, and it will not be completed quickly. Progress requires partnerships, sustained investment, alternative technologies and a realistic approach to maintenance.',
      ),
      p(
        'In the meantime, justice services must be designed for the connectivity that exists, not the connectivity we hope for. That means low-bandwidth services, offline resources, shared access points and continued non-digital channels. The goal is not to wait for universal coverage before acting. It is to ensure that every step toward digital transformation also moves the system closer to inclusion, rather than further away from it.',
      ),
    ]),
  ],
  takeaways: [
    'Connectivity is a precondition for every digital justice service.',
    'Partnerships and shared infrastructure are essential to extend coverage.',
    'Use a mix of satellite, mobile, fixed and community connectivity.',
    'Design low-bandwidth services to reduce cost and improve reliability.',
    'Keep non-digital channels available so digital transformation does not exclude.',
  ],
  related: [1, 4, 10],
  seoTitle: 'Rural Connectivity and Digital Inclusion in PNG | Insights',
  seoDescription:
    'The connectivity challenge behind digital justice in rural Papua New Guinea — infrastructure, satellite, low-bandwidth design, shared access and why inclusion must come first.',
};

export default part6;
