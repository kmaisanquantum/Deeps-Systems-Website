import {
  BookOpen,
  FileText,
  Languages,
  MessageSquare,
  Radio,
  Scale,
  Users,
} from 'lucide-react';
import { bullets, callout, cards, p, section } from './types';
import type { InsightArticle } from './types';

const part2: InsightArticle = {
  slug: 'digital-legal-information',
  part: 2,
  title: 'Digital Legal Information – Making Knowledge Accessible to Everyone',
  subtitle:
    'How reliable legal information can reach more people through digital channels — without confusing general information with professional legal advice.',
  cardTitle: 'Digital Legal Information – Making Knowledge Accessible to Everyone',
  cardSummary:
    'Reliable legal information is the first step toward justice. How mobile-friendly content, local languages and community partnerships can make it reachable.',
  focus: 'Legal information',
  publishedAt: '2026-10-13',
  readingTime: '9 min read',
  hero: 'legal-information',
  sections: [
    section('introduction', 'Introduction', 'Knowledge is the first form of access', [
      p(
        'Before a person can seek justice, they need to recognise that a problem may have a legal dimension. They need to know that certain behaviour is unlawful, that a process exists, or that a right can be claimed. Without that knowledge, the rest of the justice system may as well not exist — even when it is functioning well.',
      ),
      p(
        'In rural and remote Papua New Guinea, legal knowledge has often travelled through word of mouth, community leaders, church networks and the occasional visit from an official. These channels remain important. Digital channels can add reach and consistency, but only if the information is accurate, understandable and available in forms that fit how people actually live.',
      ),
      p(
        'This article looks at what it takes to make legal information genuinely accessible. It also draws an important line: general legal information is not the same as professional legal advice, and confusing the two can cause real harm.',
      ),
    ]),
    section('information-vs-advice', 'A clear boundary', 'Legal information is not legal advice', [
      p(
        'Legal information explains how the law and legal processes generally work. It might describe what a court process involves, what a particular right means in principle, or where to go for help. It is educational. It is not tailored to a person’s specific circumstances, and it does not replace the judgement of a qualified legal professional.',
      ),
      p(
        'Legal advice applies the law to a particular situation. It considers the facts, the person’s objectives, the available options and the risks. It carries professional responsibility and should come from someone qualified to give it. The distinction matters because acting on general information as though it were advice can lead people to make decisions that harm their interests.',
      ),
      cards(
        [
          {
            title: 'General legal information',
            description: 'Explains processes, rights and options in plain language. Educational and broad in scope.',
            icon: BookOpen,
          },
          {
            title: 'Professional legal advice',
            description: 'Applies the law to a specific situation and carries professional responsibility.',
            icon: Scale,
          },
          {
            title: 'Self-help guidance',
            description: 'Practical steps people can take themselves, with clear limits on what it covers.',
            icon: FileText,
          },
          {
            title: 'Referral',
            description: 'A route to qualified help when a matter needs more than general information.',
            icon: Users,
          },
        ],
        2,
      ),
      callout(
        'Say what it is — and what it is not',
        'Every page should state clearly that it provides general information, not legal advice, and point readers to a qualified professional or support service. A visible disclaimer is not a legal technicality; it is part of respecting the reader.',
        'warning',
      ),
    ]),
    section('mobile-friendly', 'Delivery', 'Design for the phone in someone’s hand', [
      p(
        'For many people, the mobile phone is the primary — sometimes the only — computing device. Legal information should therefore be built mobile-first: readable on a small screen, fast to load, and usable on a modest data budget. A page that assumes a desktop computer and a fast connection will lose a large share of its intended audience.',
      ),
      bullets([
        'Short pages that load quickly on slow connections.',
        'Large, legible text with clear headings and simple navigation.',
        'Lightweight pages that avoid unnecessary images, scripts and trackers.',
        'Content that works with older devices and browsers.',
        'Clear next steps, such as a phone number or referral link.',
        'A printable or downloadable summary for people who share devices or have limited data.',
      ]),
      p(
        'Accessibility also means supporting people who use screen readers, magnification or other assistive tools. Clear structure, descriptive headings and meaningful link text help everyone, and are essential for some.',
      ),
    ]),
    section('language', 'Language', 'Language determines who is actually reached', [
      p(
        'Papua New Guinea is home to more than eight hundred languages. English and Tok Pisin are widely used in formal settings, but many people are most comfortable — and most confident — reading and discussing legal matters in their own language or in Tok Pisin. Information available only in formal English will not reach everyone it needs to.',
      ),
      p(
        'Translation is not a simple word-for-word exercise. Legal concepts often have no direct equivalent, and a poor translation can mislead. Good practice involves working with local speakers, testing understanding with community members, and being honest about where a concept is difficult to express. Audio and simple visual explanations can be more effective than dense text for some audiences.',
      ),
      cards(
        [
          { title: 'Tok Pisin', description: 'Widely understood and often the most practical bridge language.', icon: Languages },
          { title: 'Local languages', description: 'Reaches people with limited literacy in English or Tok Pisin.', icon: Users },
          { title: 'Audio formats', description: 'Useful for low-literacy audiences and shared listening.', icon: Radio },
          { title: 'Plain language', description: 'Short sentences and everyday words reduce misunderstanding.', icon: MessageSquare },
        ],
        2,
      ),
    ]),
    section('community-portals', 'Platforms', 'Community information portals and partnerships', [
      p(
        'A well-designed information portal can act as a trusted starting point: a place where people find plain-language explanations, contact details and referral routes. But a portal is only as useful as its distribution. If no one knows it exists, or no one trusts it, it will not be used.',
      ),
      p(
        'Community partnerships are how information travels the last mile. Local leaders, church groups, women’s groups, youth groups, schools and civil society organisations already hold trust and reach. Working with them to share and explain legal information is usually more effective than expecting people to find a website on their own.',
      ),
      bullets([
        'Provide short, shareable summaries that community workers can distribute.',
        'Equip local contacts with accurate answers to common questions.',
        'Use trusted messengers rather than anonymous official channels.',
        'Gather feedback so content reflects the questions people actually ask.',
        'Keep contact details current, because outdated information erodes trust quickly.',
      ]),
    ]),
    section('offline', 'Inclusion', 'Offline resources still matter', [
      p(
        'Not everyone has reliable internet. Some communities have no coverage; others have coverage that is expensive or intermittent. An information strategy that depends entirely on live connectivity will exclude people in exactly the places where access is hardest. Offline resources are therefore not a legacy fallback — they are an essential part of an inclusive design.',
      ),
      p(
        'Practical offline options include printable leaflets and posters, downloadable packs that can be stored on a phone, radio segments in local languages, and community notice boards. Physical materials can be carried by community workers and displayed in places people already visit. The aim is to make the same reliable information available through several channels, so that no single point of failure excludes a whole community.',
      ),
      callout(
        'One message, many channels',
        'Digital, print, radio and face-to-face channels should carry consistent information. Inconsistency between channels creates confusion and weakens trust in all of them.',
        'info',
      ),
    ]),
    section('conclusion', 'Conclusion', 'Information that respects the reader', [
      p(
        'Accessible legal information is one of the most cost-effective forms of digital transformation in the justice sector. It does not require replacing institutions or restructuring courts. It requires taking accurate information and presenting it in forms that people can actually find, read, hear and trust.',
      ),
      p(
        'That means mobile-first design, local languages, community partnerships and offline options — and it means being honest about the boundary between information and advice. When those conditions are met, legal information stops being something that only reaches the already-advantaged and becomes a genuine first step toward justice for everyone else.',
      ),
    ]),
  ],
  takeaways: [
    'Legal information explains the law in general; legal advice applies it to a specific situation.',
    'Always label content as general information and provide a route to qualified help.',
    'Build mobile-first, lightweight and accessible pages.',
    'Use Tok Pisin, local languages and audio to reach more people.',
    'Keep print, radio and face-to-face channels consistent with digital content.',
  ],
  related: [1, 3, 4],
  seoTitle: 'Digital Legal Information – Making Knowledge Accessible to Everyone | Insights',
  seoDescription:
    'How reliable legal information can reach rural Papua New Guinea through mobile-friendly content, local languages, community portals and offline resources — and why information is not legal advice.',
};

export default part2;
