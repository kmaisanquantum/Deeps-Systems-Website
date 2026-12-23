import {
  BatteryCharging,
  CreditCard,
  Info,
  Languages,
  Lock,
  MessageSquare,
  Signal,
  Smartphone,
  Users,
  Video,
} from 'lucide-react';
import { bullets, callout, cards, p, section } from './types';
import type { InsightArticle } from './types';

const part4: InsightArticle = {
  slug: 'mobile-technology-access-to-justice',
  part: 4,
  title: 'Mobile Technology – Bringing Justice Closer to the People',
  subtitle:
    'How mobile phones and communication technologies can improve access to legal assistance — and the limits that must be designed for.',
  cardTitle: 'Mobile Technology – Bringing Justice Closer to the People',
  cardSummary:
    'The phone is the most widely available digital tool in PNG. Used well, it can carry information, enquiries and advice across the last mile.',
  focus: 'Mobile access',
  publishedAt: '2026-10-27',
  readingTime: '9 min read',
  hero: 'mobile-access',
  sections: [
    section('introduction', 'Introduction', 'The device already in people’s hands', [
      p(
        'Mobile phones have changed how Papua New Guineans communicate, trade and access services. Even in communities without reliable roads or electricity, a phone is often present. It may be a basic handset shared among family members, or a smartphone used carefully to conserve data. Either way, the mobile phone is the most widely available digital channel in the country.',
      ),
      p(
        'For the justice sector, this matters. A phone can carry a question to a professional, deliver an answer, provide a reminder about a hearing, or share information about rights. It can reduce the need for a journey that would otherwise take days. It can also, if used carelessly, expose people to risk or leave them more confused than before.',
      ),
      p(
        'This article looks at how mobile technology can bring legal assistance closer to rural communities, and at the limitations that any responsible design must acknowledge.',
      ),
    ]),
    section('sms', 'Basic reach', 'SMS and simple channels reach the widest audience', [
      p(
        'Not everyone has a smartphone or affordable data. SMS works on almost every handset, requires no app, and uses very little credit. For many rural users, a text message is the most reliable digital channel available. It is also familiar, which reduces the confidence barrier that more complex services create.',
      ),
      p(
        'SMS is best suited to short, structured communication: confirming that an enquiry was received, sharing a reference number, reminding someone of an appointment, or sending a short piece of information. It is less suited to detailed explanations or sensitive disclosures. Design should play to its strengths.',
      ),
      bullets([
        'Acknowledgement messages confirming that a request was received.',
        'Appointment and hearing reminders.',
        'Short referral messages with a contact number.',
        'Simple keyword-based information requests.',
        'Two-way confirmation where a reply is safe and appropriate.',
      ]),
      p(
        'USSD and interactive voice response can extend reach further for people who cannot read comfortably or who use feature phones. A recorded menu in a local language can guide a caller to the right information without requiring literacy or data.',
      ),
    ]),
    section('platforms', 'Platforms', 'Mobile-friendly services and digital enquiries', [
      p(
        'Where smartphones and data are available, a mobile-friendly service can do more: explain a process, collect a structured enquiry, share a document, or connect to a professional by voice or video. The key word is mobile-friendly. A desktop website that is hard to read on a small screen will not serve people who rely on their phones.',
      ),
      cards(
        [
          { title: 'Structured enquiries', description: 'Short forms that capture the essentials and route the matter correctly.', icon: MessageSquare },
          { title: 'Service information', description: 'Clear details of offices, hours, contacts and what to bring.', icon: Info },
          { title: 'Voice and video', description: 'Remote conversations where bandwidth and privacy allow.', icon: Video },
          { title: 'Document sharing', description: 'Simple, secure ways to send or receive a document.', icon: Smartphone },
        ],
        2,
      ),
      p(
        'Digital enquiries should be designed for interruption. A person may lose signal mid-form, run out of credit, or need to stop and attend to something else. Saving progress, keeping forms short, and confirming receipt all help. A service that loses an enquiry because the connection dropped has wasted the person’s effort and damaged trust.',
      ),
    ]),
    section('service-information', 'Visibility', 'Making services visible on a phone', [
      p(
        'Much of the difficulty in accessing justice is simply not knowing where to go. A mobile-accessible directory of courts, police stations, legal aid offices, community justice centres and support services can remove a significant barrier. It should include practical details: location, opening hours, contact numbers, the types of matters handled, and whether remote contact is possible.',
      ),
      p(
        'Directories only help if they are accurate and maintained. An outdated phone number or a closed office does more harm than no listing at all, because it sends someone on a wasted journey and undermines confidence in the whole system. Responsibility for keeping listings current should be explicit.',
      ),
      callout(
        'Accuracy is a service, not an administrative task',
        'A directory is only useful if someone is accountable for keeping it current. Assign ownership, review schedules and a simple way to report incorrect details.',
        'info',
      ),
    ]),
    section('remote-communication', 'Communication', 'Remote advice and communication', [
      p(
        'Phone and video contact can bring a qualified professional closer without requiring the person to travel. For initial advice, procedural explanations, document review and follow-up, remote communication can be effective and efficient. It can also support remote hearings and mediation where the process and the participants allow.',
      ),
      p(
        'Remote communication is not simply a phone call. It requires a private space, a reliable connection, a clear understanding of who is on the call, and a record of what was agreed. For sensitive matters, the professional must be confident that the person can speak freely and is not being overheard or coerced.',
      ),
      bullets([
        'Agree a time and channel in advance, and confirm it by SMS.',
        'Check that the person is somewhere private and safe to talk.',
        'Explain who is present and what will be recorded.',
        'Keep a simple record of the conversation and next steps.',
        'Provide a fallback channel if the connection fails.',
        'Follow up in writing where possible, in plain language.',
      ]),
    ]),
    section('limitations', 'Limits', 'Affordability, coverage, literacy and privacy', [
      p(
        'It would be misleading to present mobile technology as a complete solution. Several limitations are significant, and they fall hardest on the people already least served.',
      ),
      cards(
        [
          {
            title: 'Affordability',
            description: 'Data and airtime costs can exceed what a household can spare for a legal enquiry.',
            icon: CreditCard,
          },
          {
            title: 'Coverage',
            description: 'Many remote areas have weak, intermittent or no mobile signal.',
            icon: Signal,
          },
          {
            title: 'Digital literacy',
            description: 'Confidence with menus, forms and apps varies widely.',
            icon: Languages,
          },
          {
            title: 'Power',
            description: 'Charging a phone may require travel or shared solar facilities.',
            icon: BatteryCharging,
          },
          {
            title: 'Shared devices',
            description: 'A phone may be shared, so privacy cannot be assumed.',
            icon: Users,
          },
          {
            title: 'Privacy and safety',
            description: 'Messages and call logs can be seen by others in a household.',
            icon: Lock,
          },
        ],
        2,
      ),
      p(
        'These limitations are not reasons to avoid mobile technology. They are reasons to design carefully. A toll-free or low-cost line, offline information, SMS alternatives and community-based support can all reduce the burden. Privacy safeguards — such as asking how and when it is safe to contact someone — are essential where devices are shared.',
      ),
      callout(
        'Ask before you contact',
        'Where a device may be shared, agree a safe contact method and time. An unexpected message about a sensitive legal matter can place someone at risk.',
        'warning',
      ),
    ]),
    section('conclusion', 'Conclusion', 'Closer, but not automatic', [
      p(
        'Mobile technology can bring legal assistance closer to people in rural and remote Papua New Guinea. It can carry information, acknowledge enquiries, connect people to professionals and reduce unnecessary travel. Used thoughtfully, it can make the justice system feel less distant and more responsive.',
      ),
      p(
        'But proximity on a screen is not the same as access. Affordability, coverage, literacy, power and privacy all shape whether a mobile service actually helps. The most effective services will combine mobile channels with community support, offline options and in-person pathways. The phone is a bridge, not a destination — and a bridge is only useful if it reaches both sides safely.',
      ),
    ]),
  ],
  takeaways: [
    'SMS and voice channels reach the widest audience, including basic handsets.',
    'Design mobile services for interruption, low data and small screens.',
    'Keep service directories accurate and clearly owned.',
    'Agree safe contact methods where devices are shared.',
    'Combine mobile channels with community and in-person options.',
  ],
  related: [2, 3, 6],
  seoTitle: 'Mobile Technology and Access to Justice in PNG | Insights',
  seoDescription:
    'How mobile phones, SMS and mobile-friendly platforms can bring legal assistance closer to rural Papua New Guinea — with attention to affordability, coverage, literacy and privacy.',
};

export default part4;
