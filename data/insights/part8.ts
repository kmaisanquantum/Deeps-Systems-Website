import {
  Eye,
  HeartHandshake,
  KeyRound,
  Lock,
  MessageSquare,
  UserCheck,
  Users,
} from 'lucide-react';
import { bullets, callout, cards, checklist, numbered, p, section } from './types';
import type { InsightArticle } from './types';

const part8: InsightArticle = {
  slug: 'digital-protection-human-safety',
  part: 8,
  title: 'Digital Protection – Innovation Must Never Compromise Human Safety',
  subtitle:
    'Designing digital justice services around the safety and dignity of vulnerable people — especially survivors of violence and children.',
  cardTitle: 'Digital Protection – Innovation Must Never Compromise Human Safety',
  cardSummary:
    'Digital services can widen access, but they can also create new risks. Safety, confidentiality and dignity must be designed in from the start.',
  focus: 'Digital safeguarding',
  publishedAt: '2026-11-24',
  readingTime: '10 min read',
  hero: 'digital-protection',
  sections: [
    section('introduction', 'Introduction', 'Innovation is not neutral for people at risk', [
      p(
        'For many people, a digital service is simply a convenience. For someone living with violence, for a child, or for a person facing retaliation, it can be a lifeline — or a new danger. The same message that helps someone find legal support can be seen by the person harming them. The same record that enables follow-up can expose a survivor’s location.',
      ),
      p(
        'This is why digital protection is not an add-on to digital transformation. It is a core design requirement. A service that improves access on paper but compromises safety in practice has failed the people it most needs to protect.',
      ),
      p(
        'This article examines digital safeguarding in the justice sector. It focuses on survivors of gender-based violence, children and other vulnerable people, and on the practical choices that keep them safe.',
      ),
    ]),
    section('who-is-at-risk', 'Risk', 'Who is placed at risk by careless design', [
      p(
        'Digital services collect and transmit information about people in vulnerable situations. If that information is exposed, intercepted or misinterpreted, the consequences can include retaliation, further violence, loss of housing, family breakdown or harm to children.',
      ),
      cards(
        [
          {
            title: 'Survivors of violence',
            description: 'Contact records and case details can reveal help-seeking to an abuser.',
            icon: HeartHandshake,
          },
          {
            title: 'Children',
            description: 'Young people may lack the ability to assess risk or protect their own information.',
            icon: Users,
          },
          {
            title: 'People with disabilities',
            description: 'Access needs may require support that itself introduces privacy risks.',
            icon: UserCheck,
          },
          {
            title: 'Isolated communities',
            description: 'In small communities, anonymity is fragile and information travels quickly.',
            icon: Eye,
          },
        ],
        2,
      ),
      p(
        'Risk is not only about malicious attacks. It also comes from ordinary design choices: a default notification that displays a message on a shared phone, a confirmation email that reveals a case reference, or a public form that records a home address.',
      ),
    ]),
    section('safety-by-design', 'Principles', 'Safety by design', [
      p(
        'Safety by design means identifying risks before building, and building to reduce them. It treats the person’s physical safety as the primary requirement, ahead of convenience, analytics or engagement metrics. Several principles follow from this.',
      ),
      numbered([
        'Ask how contact will be made and whether it is safe, before sending anything.',
        'Collect the minimum information necessary, and avoid recording details that could endanger someone.',
        'Provide discreet communication options that do not reveal the purpose of contact.',
        'Give the person control over what is shared and with whom.',
        'Design for shared devices, where messages and history may be seen by others.',
        'Provide a quick, safe way to leave a page or clear a screen.',
        'Make safeguarding routes visible and easy to reach.',
        'Test the design with people who understand the risks.',
      ]),
      callout(
        'Safety over engagement',
        'A service that is easy to use but unsafe is not accessible. Where convenience and safety conflict, safety must win. This is a deliberate design choice, not a trade-off to be optimised away.',
        'warning',
      ),
    ]),
    section('safe-communication', 'Communication', 'Safe communication and consent', [
      p(
        'Communication is often where risk is highest. An unexpected call, a text message with an obvious subject, or a voicemail can reveal that someone has sought help. Services should agree a safe channel, a safe time and a safe way to identify themselves before making contact.',
      ),
      bullets([
        'Agree the contact method, number and time in advance.',
        'Use neutral language that does not reveal the purpose of contact.',
        'Avoid leaving detailed voicemail messages.',
        'Offer code words or discreet check-in options where appropriate.',
        'Confirm the person is alone and able to talk before discussing details.',
        'Respect a request to stop contact, with a clear route to re-engage later.',
      ]),
      p(
        'Consent should be informed and ongoing. People should understand what will be shared, with whom, and why. Consent obtained at intake may not cover later sharing, and a person’s circumstances can change. Where a child is involved, safeguarding obligations may require careful decisions about consent and confidentiality.',
      ),
    ]),
    section('confidentiality', 'Confidentiality', 'Protecting information at every layer', [
      p(
        'Confidentiality in a digital service depends on many layers working together: what is collected, how it is stored, who can access it, how it is shared and how long it is kept. A weakness at any layer can expose the person the service is trying to protect.',
      ),
      cards(
        [
          { title: 'Minimisation', description: 'Collect only what is needed; do not store what is not required.', icon: Lock },
          { title: 'Encryption', description: 'Protect information in transit and at rest.', icon: KeyRound },
          { title: 'Access control', description: 'Limit access to named people with a legitimate need.', icon: UserCheck },
          { title: 'Secure sharing', description: 'Use protected channels for referrals and case information.', icon: MessageSquare },
        ],
        2,
      ),
      p(
        'Retention also matters. Information kept longer than necessary is information that can leak later. Sensitive records should have a clear retention period and a secure disposal process, aligned with legal obligations and the person’s safety.',
      ),
    ]),
    section('cybersecurity', 'Security', 'Cybersecurity is safeguarding', [
      p(
        'A breach of a justice service is not only a technical incident. It can expose survivors, reveal protected locations, and put children at risk. Cybersecurity must therefore be treated as part of safeguarding, with proportionate investment in the systems that hold sensitive information.',
      ),
      bullets([
        'Use strong authentication for staff and partner access.',
        'Keep systems patched and monitored.',
        'Test backups and recovery procedures.',
        'Have a clear incident response plan that includes safeguarding actions.',
        'Limit integration with third-party services that increase exposure.',
        'Train staff to recognise phishing and unsafe data handling.',
      ]),
      p(
        'An incident response plan should include how affected people will be informed and protected, not only how systems will be restored. A breach that is technically contained but leaves a survivor exposed has not been properly handled.',
      ),
    ]),
    section('responsible-handling', 'Practice', 'Responsible information handling in practice', [
      p(
        'Safeguarding depends as much on people and processes as on technology. Staff and community intermediaries need clear guidance on what to record, what not to record, how to share safely and when to escalate. They need to know who to contact when they are unsure.',
      ),
      checklist('Safeguarding practices for digital services', [
        'A written safeguarding policy that covers digital channels.',
        'Clear escalation routes for immediate risk.',
        'Regular training for staff and intermediaries.',
        'Private spaces for remote conversations.',
        'Secure, minimal record-keeping.',
        'A process for handling requests to correct or delete information.',
        'Monitoring for misuse or unauthorised access.',
        'Feedback from service users on safety concerns.',
      ], 'Safeguarding should be reviewed regularly, because risks change as services and technologies change.'),
      p(
        'Finally, dignity matters. People seeking help should be treated with respect, not as data points or risks to be managed. Clear language, privacy, choice and the ability to say no are part of protecting both safety and dignity.',
      ),
    ]),
    section('conclusion', 'Conclusion', 'Safety is the measure of a good service', [
      p(
        'Digital innovation can make justice more accessible, but only if it does not make vulnerable people less safe. The risks are real, and they are highest for the people who have the least power to protect themselves.',
      ),
      p(
        'Safety by design, informed consent, discreet communication, strong confidentiality and cybersecurity are not obstacles to innovation. They are what makes innovation responsible. A digital justice service should be judged not only by how many people it reaches, but by whether the people it reaches are safer and more dignified as a result.',
      ),
    ]),
  ],
  takeaways: [
    'Digital services can create new risks for survivors, children and isolated people.',
    'Design for safety before convenience, and test with people who understand the risks.',
    'Agree safe contact methods and times, and use discreet communication.',
    'Minimise collection, encrypt sensitive data and limit access.',
    'Treat cybersecurity incidents as safeguarding events with a human response.',
  ],
  related: [3, 5, 7],
  seoTitle: 'Digital Protection and Human Safety in Justice Services | Insights',
  seoDescription:
    'Digital safeguarding in Papua New Guinea’s justice sector — protecting survivors of gender-based violence, children and vulnerable people through safe design, confidentiality and cybersecurity.',
};

export default part8;
