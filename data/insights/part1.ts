import {
  BookOpen,
  Clock,
  FileText,
  Landmark,
  MapPin,
  MessageSquare,
  Mountain,
  Phone,
  Users,
  Waves,
} from 'lucide-react';
import { bullets, callout, cards, p, quote, section } from './types';
import type { InsightArticle } from './types';

const part1: InsightArticle = {
  slug: 'digital-transformation-access-to-justice',
  part: 1,
  title: 'Taking Justice Beyond Towns and Cities',
  subtitle:
    'How digital transformation can help improve access to justice for people living in rural and remote communities.',
  cardTitle: 'Taking Justice Beyond Towns and Cities',
  cardSummary:
    'Why geography still decides who can reach the justice system, and how digital tools can extend its reach without losing sight of PNG realities.',
  focus: 'Access to justice',
  publishedAt: '2026-10-06',
  readingTime: '9 min read',
  hero: 'justice-reach',
  sections: [
    section('introduction', 'Introduction', 'Justice that stops at the edge of town', [
      p(
        'For many people in Papua New Guinea, the justice system is not experienced as a building they can walk into. It is experienced as a distance. It is the hours of travel, the cost of transport, the river that cannot be crossed, the flight that may or may not leave, and the weeks spent waiting for a matter to be heard. For families in remote villages, the nearest courthouse, police station or lawyer may sit beyond a day of difficult travel.',
      ),
      p(
        'This distance is not only physical. It shapes what people know about their rights, whether they feel able to raise a concern, and whether they trust that raising it will lead anywhere. Access to justice is therefore about more than the existence of laws and institutions. It is about whether ordinary people can reach those institutions, understand them, and be heard by them.',
      ),
      p(
        'Digital transformation offers a genuine opportunity to close some of that distance. But it offers that opportunity only if it is designed around the realities of rural Papua New Guinea rather than imported from cities or from other countries. This series begins by looking at the problem in plain terms, and at where technology can help — and where it cannot.',
      ),
    ]),
    section('geography-barrier', 'The barrier', 'Geography is a daily barrier', [
      p(
        'Papua New Guinea is one of the most geographically complex countries in the world. High mountain ranges, deep valleys, wide rivers, dense forest, coastal settlements and scattered islands make movement slow and expensive. In many places, road access is seasonal or absent altogether, and small aircraft or boats become the only practical connection to services.',
      ),
      p(
        'These conditions affect every part of the justice journey. A person who wants to report a crime may need to travel to a station that is not staffed every day. A witness may be unable to reach a hearing. A community may have no resident magistrate, no legal aid office and no reliable way to ask a question about a process they do not understand.',
      ),
      cards(
        [
          {
            title: 'Distance',
            description: 'Courts, police and legal services are concentrated in provincial centres and towns.',
            icon: MapPin,
          },
          {
            title: 'Terrain',
            description: 'Mountains, rivers and islands make even short journeys slow, costly and sometimes unsafe.',
            icon: Mountain,
          },
          {
            title: 'Isolation',
            description: 'Remote communities may have limited transport, power and communications infrastructure.',
            icon: Waves,
          },
          {
            title: 'Time',
            description: 'Travel and waiting can remove days or weeks from a person’s livelihood and family life.',
            icon: Clock,
          },
        ],
        2,
      ),
      p(
        'It is tempting to treat these as logistical inconveniences. They are not. When the cost of reaching a service is higher than the value a person expects to gain from it, many people simply do not pursue the matter. Distance becomes a form of exclusion.',
      ),
    ]),
    section('what-access-requires', 'The whole picture', 'What access to justice actually requires', [
      p(
        'Access to justice is often described as if it begins and ends in a courtroom. In practice it is a chain of connected steps, and the chain breaks wherever the weakest link is. A person needs to know that a problem has a legal dimension. They need clear information about options. They need a way to make contact. They need advice from someone qualified. They need representation where required. They need records that are accurate. And they need follow-up so that a matter does not quietly disappear.',
      ),
      bullets([
        'Awareness — understanding that a situation may involve legal rights or obligations.',
        'Information — reliable, plain-language guidance on processes and options.',
        'Contact — a practical way to reach a relevant institution or professional.',
        'Advice — qualified legal guidance appropriate to the person’s circumstances.',
        'Representation — support in formal proceedings where necessary.',
        'Records — accurate documentation that institutions and individuals can rely on.',
        'Follow-up — coordination so that a matter moves forward rather than stalls.',
      ]),
      p(
        'Digital tools can strengthen several of these links at once. They can carry information into remote areas, reduce the need for unnecessary travel, connect people to professionals, and keep records consistent. But they cannot substitute for the institutions and qualified people at the end of the chain. Technology can shorten the distance; it cannot replace the destination.',
      ),
      quote(
        'Access to justice is not a single door. It is a path — and every gap along that path is a place where people turn back.',
      ),
    ]),
    section('where-digital-helps', 'Opportunity', 'Where digital tools can genuinely help', [
      p(
        'The most useful digital interventions are often the least glamorous. They are the ones that remove a specific, well-understood obstacle rather than the ones that promise to transform everything at once. Several areas stand out for rural and remote communities.',
      ),
      cards(
        [
          {
            title: 'Remote enquiries',
            description: 'A structured way to ask a question or report a concern without an immediate journey.',
            icon: MessageSquare,
          },
          {
            title: 'Legal information',
            description: 'Plain-language guidance that helps people understand processes before they travel.',
            icon: BookOpen,
          },
          {
            title: 'Referral and coordination',
            description: 'Connecting a community member to the right office, professional or support service.',
            icon: Users,
          },
          {
            title: 'Remote communication',
            description: 'Phone and video contact for advice, updates and some procedural steps.',
            icon: Phone,
          },
          {
            title: 'Digital records',
            description: 'Consistent documentation that reduces loss, duplication and delay.',
            icon: FileText,
          },
          {
            title: 'Institutional visibility',
            description: 'Helping services understand demand and gaps across wide geographic areas.',
            icon: Landmark,
          },
        ],
        2,
      ),
      p(
        'Each of these is explored in later parts of this series. The important point here is that they work best together. A legal information page without a referral pathway can leave a person informed but still stuck. A referral without reliable records can lose track of the person it was meant to help. A digital service without trust will simply not be used.',
      ),
    ]),
    section('png-realities', 'Design reality', 'Designing around PNG’s realities', [
      p(
        'A common mistake in digital projects is to design for the ideal user: someone with a recent smartphone, reliable electricity, affordable data, strong literacy and confidence with technology. Many rural Papua New Guineans do not fit that profile. A design that assumes they do will exclude exactly the people it was meant to reach.',
      ),
      p(
        'Good design starts by accepting constraints as design requirements rather than obstacles to be wished away. That means planning for intermittent connectivity, shared devices, limited data budgets, low literacy in English, and the need for local languages. It means offering alternatives for people who cannot or will not use a digital channel. And it means treating trust and cultural appropriateness as core features, not optional extras.',
      ),
      callout(
        'Digital first, not digital only',
        'A digital service should extend the justice system’s reach, not narrow it. Every digital pathway needs a companion pathway for people without connectivity, devices or confidence — including in-person, phone and community-based options.',
        'warning',
      ),
      p(
        'There is also a practical question of maintenance. A service that works in a pilot but cannot be sustained — because no one is funded to support it, update it or answer the enquiries it generates — will quickly lose the trust it earned. Sustainability has to be designed in from the beginning, alongside the technology.',
      ),
    ]),
    section('collaboration', 'Collaboration', 'No single institution can do this alone', [
      p(
        'Access to justice is delivered by many actors: courts, police, corrections, legal aid, the office of the public solicitor, community justice structures, civil society organisations, churches, and increasingly telecommunications providers and technology partners. Each holds part of the picture. None can close the distance alone.',
      ),
      p(
        'Collaboration matters because the barriers are interconnected. A connectivity problem is also an access problem. A records problem is also a trust problem. A language problem is also an information problem. Progress depends on institutions being willing to coordinate around the person at the centre rather than around organisational boundaries.',
      ),
      p(
        'That coordination is difficult, and it is slower than buying software. But it is the part that determines whether digital tools actually change outcomes for rural communities. The later parts of this series return to this theme repeatedly, because every technical decision is also an institutional one.',
      ),
    ]),
    section('conclusion', 'Conclusion', 'The measure is the difference in people’s lives', [
      p(
        'Digital transformation will not remove the mountains or the rivers. It will not turn a remote village into a provincial capital. But it can reduce the number of journeys a person must make, shorten the time they wait for an answer, and connect them to people who can help. Over time, those small reductions add up to a meaningful change in who is able to reach justice and who is left outside it.',
      ),
      p(
        'The rest of this series examines the specific building blocks — information, referral, mobile access, records, connectivity, artificial intelligence, protection, collaboration and national coordination. Each part stands on its own, but they are meant to be read together. The goal is not technology for its own sake. The goal is a justice system that reaches people wherever they live, and treats them with dignity when it does.',
      ),
    ]),
  ],
  takeaways: [
    'Geography is a justice barrier, not a minor inconvenience.',
    'Access to justice is a chain of steps; the weakest link determines the outcome.',
    'Digital tools can shorten distance but cannot replace institutions or qualified professionals.',
    'Design for connectivity, language, literacy and trust as core requirements.',
    'Every digital pathway needs a non-digital alternative.',
  ],
  related: [2, 6, 10],
  seoTitle: 'Taking Justice Beyond Towns and Cities | Insights & Perspectives',
  seoDescription:
    'How digital transformation can improve access to justice for rural and remote communities in Papua New Guinea — geography, institutions, digital platforms, connectivity and collaboration.',
};

export default part1;
