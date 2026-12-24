import {
  Bug,
  Fingerprint,
  GraduationCap,
  Handshake,
  Landmark,
  LifeBuoy,
  Radar,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { bullets, callout, cards, numbered, p, quote, section } from './types';
import type { InsightSection } from './types';

export interface AiCybersecurityArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: string;
  summary: string;
  intro: string[];
  sections: InsightSection[];
  takeaways: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  href: string;
}

export const AI_CYBERSECURITY_TITLE = 'AI & Cybersecurity Guardrails';
export const AI_CYBERSECURITY_CATEGORY = 'AI & Cybersecurity';
export const AI_CYBERSECURITY_URL = '/insights/ai-cybersecurity-guardrails';
export const AI_CYBERSECURITY_DESCRIPTION =
  'Practical commentary on AI governance, cyber resilience and the security guardrails organisations need in an era of AI-enabled threats.';

export const aiCybersecurityArticle: AiCybersecurityArticle = {
  slug: 'ai-cybersecurity-guardrails',
  title: 'Don’t Blame AI for Your Cybersecurity Weaknesses. Build Your Guardrails.',
  subtitle:
    'AI is transforming the cybersecurity landscape. Organisations must evolve their people, policies, infrastructure and security operations to keep pace.',
  category: AI_CYBERSECURITY_CATEGORY,
  author: 'Deeps Systems',
  publishedAt: '2026-12-24',
  readingTime: '14 min read',
  summary:
    'AI is changing cybersecurity. This article examines why blaming AI can hide deeper weaknesses, and how organisations can build governance, identity, monitoring, testing and oversight that make them harder to breach.',
  intro: [
    'Every few weeks, another organisation discovers that its systems, data or services have been compromised. The explanation often follows a familiar pattern: the attackers were sophisticated, they moved quickly, and they used artificial intelligence. Sometimes that is true. Often it is not the whole story.',
    'AI is genuinely changing the cybersecurity landscape. It is lowering the cost of some attacks, increasing their speed and making social engineering more convincing. But AI is not a magic explanation for every breach, and it is not an excuse for weak controls, unclear ownership or underfunded security teams.',
    'The more useful question is not “Did the attackers use AI?” It is “What would have made this attack harder, slower or easier to detect?” That question leads to guardrails: the policies, identities, processes, contracts and oversight that keep technology within safe boundaries.',
  ],
  sections: [
    section('why-ai-gets-blamed', 'The blame reflex', 'Why AI gets blamed first', [
      p(
        'When an organisation discloses a cyber incident, the explanation matters. “AI-powered attackers” is a compelling story. It signals sophistication, explains scale and moves attention away from ordinary failures that are harder to discuss.',
      ),
      p(
        'Corporations and government institutions face particular pressure to explain incidents in ways that protect confidence. A board wants to know why the organisation was targeted. A regulator wants to know what happened. Citizens and customers want to know whether their information is safe. In that environment, AI can become a convenient explanation for a failure that had more ordinary causes.',
      ),
      p(
        'AI is part of the threat landscape. But attributing every incident to AI can hide the controls that were missing, the systems that were not patched, the access that was not reviewed or the supplier that was not held to account.',
      ),
      quote(
        'AI may be the headline. The root cause is often a control that was missing, unmanaged or never tested.',
        'Deeps Systems',
      ),
      p(
        'The blame reflex is dangerous because it changes the question. Instead of asking “What did we leave exposed?”, leaders ask “How could we possibly defend against AI?” The first question leads to action. The second leads to fatalism.',
      ),
    ]),
    section('how-ai-changes-threats', 'The threat landscape', 'How AI is changing the threat landscape', [
      p(
        'AI is not a single attack technique. It is a set of capabilities that can be applied across the work an attacker already does: research, persuasion, reconnaissance, exploitation, persistence and evasion.',
      ),
      p(
        'It can help draft convincing phishing messages at scale, personalise social engineering, generate deepfakes and synthetic voices, analyse exposed information, automate reconnaissance and vary malicious code to avoid simple signatures. It can shorten the time between finding a weakness and using it.',
      ),
      p(
        'Those capabilities matter. But they do not replace the fundamentals. Attackers still rely on unpatched systems, weak or reused passwords, exposed services, misconfigured cloud storage, excessive privileges, flat networks and people working under pressure. AI may make those weaknesses easier to find and faster to exploit. It does not remove the need for them to exist.',
      ),
      callout(
        'The defender’s advantage',
        'The same technology can help defenders. AI can support alert triage, anomaly detection, incident summarisation, threat hunting and faster response — provided the organisation has the data, processes and people to use it responsibly.',
        'success',
      ),
      p(
        'The practical question is not whether attackers have access to AI. It is whether the organisation can detect, contain and recover from attacks that move at machine speed. That is a question about controls, visibility and readiness.',
      ),
    ]),
    section('the-weakness-closer-to-home', 'The internal gap', 'The weakness is usually closer to home', [
      p(
        'Blaming AI can distract an organisation from the weaknesses it can actually control. Many incidents begin with conditions that existed long before AI entered the conversation.',
      ),
      p('Common examples include:'),
      bullets([
        'Systems that are no longer supported or regularly patched',
        'Identity controls that are weak, inconsistent or poorly governed',
        'Administrator rights that are too broad and too rarely reviewed',
        'Networks that allow unnecessary movement between systems',
        'Logs that are collected but not monitored, or alerts that are not acted on',
        'Cloud services and data stores that are misconfigured or unknown to IT',
        'Security responsibilities that are unclear between internal teams and suppliers',
        'Security treated as a one-off project rather than a continuous practice',
      ]),
      p(
        'None of these are exotic. They are the everyday conditions that give an attacker a way in and a way to move. They are also the conditions that a serious security programme can find, prioritise and fix.',
      ),
      quote(
        'The most expensive vulnerability is often the one everyone assumed someone else was managing.',
        'Deeps Systems',
      ),
    ]),
    section('who-is-responsible', 'Accountability', 'Who is responsible for the guardrails?', [
      p(
        'Cybersecurity is a shared responsibility, but shared responsibility cannot become no responsibility. When an incident happens, it is not enough to ask which vendor, tool or team failed. The more useful question is whether the organisation assigned clear ownership before the incident.',
      ),
      p(
        'Internal IT teams usually understand the organisation’s systems, data and operational constraints better than anyone else. They own the environment in practice: asset inventories, patching, access management, backups, change control and day-to-day support. That ownership needs authority, budget and executive backing, not only blame when something breaks.',
      ),
      p(
        'Security teams own the control framework: monitoring, threat detection, vulnerability management, testing, incident response and security advice. They need a clear mandate, enough people and the ability to escalate risk to leadership without being treated as an obstacle.',
      ),
      p(
        'Managed service providers can extend capability, but they cannot absorb accountability. Contracts should define security obligations, access limits, reporting, incident notification, audit rights and exit arrangements. Performance should be reviewed against evidence, not assurances.',
      ),
      p(
        'The same principle applies to AI vendors and cloud providers. Organisations should know where their data goes, how it is used, who can access it, what happens when the service changes and how they would leave.',
      ),
      quote('Outsourcing a service does not outsource accountability.', 'Deeps Systems'),
      p(
        'A useful test is to ask, for each critical system: who is responsible for keeping it secure, who is accountable when it is not, and how would we know? If the answer is unclear, the guardrail is not in place.',
      ),
    ]),
    section('the-guardrails-that-matter', 'The control set', 'The guardrails that matter', [
      p(
        'Guardrails are not only technical controls. They are the policies, identities, processes, contracts and oversight that keep technology within safe boundaries. For AI, they need to cover both the AI an organisation uses and the AI an attacker may use against it.',
      ),
      cards(
        [
          {
            title: 'AI governance and acceptable-use policies',
            description:
              'Define which AI tools may be used, with what data, by whom and under what oversight. Make the policy practical, not a shelf document.',
            icon: Scale,
          },
          {
            title: 'Zero-trust security and identity management',
            description:
              'Assume no network or user is automatically trusted. Enforce strong identity, least privilege, device health and continuous verification.',
            icon: Fingerprint,
          },
          {
            title: 'Continuous security monitoring and threat detection',
            description:
              'Collect and correlate logs across cloud, endpoints, identity and network. Detect unusual behaviour before it becomes an incident.',
            icon: Radar,
          },
          {
            title: 'AI-powered defensive security operations',
            description:
              'Use AI to triage alerts, summarise incidents, hunt anomalies and speed response — with human review and clear escalation.',
            icon: ShieldCheck,
          },
          {
            title: 'Penetration testing and vulnerability assessments',
            description:
              'Test systems, identities and applications regularly. Prioritise findings by real business risk, not only severity scores.',
            icon: Bug,
          },
          {
            title: 'Staff awareness and continuous IT professional development',
            description:
              'Train everyone on phishing, deepfakes and data handling. Give IT and security teams time to maintain current skills.',
            icon: GraduationCap,
          },
          {
            title: 'Third-party and managed service provider accountability',
            description:
              'Contracts should define security obligations, access limits, reporting, incident notification, audit rights and exit plans.',
            icon: Handshake,
          },
          {
            title: 'Incident response, disaster recovery and business continuity',
            description:
              'Prepare, test and update plans for containment, communication, recovery and restoration of critical services.',
            icon: LifeBuoy,
          },
          {
            title: 'Executive and board-level cybersecurity oversight',
            description:
              'Treat cyber risk as enterprise risk. Boards should see clear metrics, own the risk appetite and challenge assumptions.',
            icon: Landmark,
          },
        ],
        3,
      ),
      p(
        'These nine areas are connected. A policy without identity controls is a suggestion. Monitoring without response is a dashboard. Testing without remediation is theatre.',
      ),
      p('The goal is not to eliminate risk. It is to make risk visible, owned and manageable.'),
    ]),
    section('building-your-ai-security-guardrails', 'Practical steps', 'Building Your AI Security Guardrails', [
      p(
        'A practical programme can start before an organisation has a large security team or a large budget. The sequence matters more than the size of the first step.',
      ),
      numbered([
        'Assign ownership at the top. The board or executive team should own the risk appetite and receive regular, plain-language reporting. Security needs a named executive sponsor.',
        'Inventory AI use and data flows. Record which AI tools are used, what data they touch, who can access them, where data is stored and which vendors are involved.',
        'Write an acceptable-use policy. Define approved tools, prohibited data, review requirements, disclosure expectations and human oversight for consequential decisions.',
        'Enforce identity and zero trust. Require strong authentication, least privilege, privileged access management, device health checks and conditional access.',
        'Harden and monitor the basics. Patch supported systems, remove unsupported ones, segment networks, secure cloud configuration, protect endpoints and review logs continuously.',
        'Test defences and response. Run vulnerability assessments and penetration tests, then exercise incident response, communication and restoration. Fix what the tests reveal.',
        'Train people and develop the IT team. Teach everyone about phishing, deepfakes and data handling. Give IT and security staff time and budget to maintain current skills.',
        'Hold third parties to evidence. Put security requirements in contracts, require incident notification, review reports, test exit plans and manage supplier risk continuously.',
      ]),
      callout(
        'A guardrail is only real when it is tested',
        'Policies, backups and incident plans should be exercised, not just written. The first test should not be the real incident.',
        'warning',
      ),
      p(
        'Progress should be measured in evidence: the percentage of systems that are inventoried and supported; the time taken to patch critical weaknesses; identity and multi-factor coverage; the number of privileged accounts; the age of open alerts; the time to detect and contain incidents; the success rate of restoration tests; and the closure of third-party findings.',
      ),
      p(
        'These measures do not need to be perfect. They need to be honest, visible and improving. Reported to leadership in plain language, they turn cyber risk from a vague concern into a managed part of the organisation.',
      ),
    ]),
    section('the-real-question', 'Conclusion', 'The Real Question Is Whether We Are Ready', [
      p(
        'AI is not waiting for organisations to catch up. It is already in productivity tools, customer service, software development, analytics and security operations. It is also in the hands of attackers.',
      ),
      p(
        'The question is not whether AI will be part of your environment. It already is. The question is whether your organisation is ready to govern it, secure it and respond when it is used against you.',
      ),
      quote('AI is the new reality. Cyber resilience must become the new organisational culture.', 'Deeps Systems'),
      p(
        'That culture is built through consistent choices: policies that are followed, identities that are verified, systems that are patched, logs that are reviewed, suppliers that are held to account, people who are trained, and leaders who ask difficult questions before an incident.',
      ),
      p(
        'AI is a technological revolution, not an excuse for poor cybersecurity preparedness. Organisations that treat it as an excuse will keep explaining breaches. Organisations that treat it as a reason to build better guardrails will be harder to breach and faster to recover.',
      ),
      p('The real question is whether we are ready. If the answer is not yet, the work starts now.'),
    ]),
  ],
  takeaways: [
    'AI changes the speed and scale of attacks, but it does not replace basic security failures.',
    'Blaming AI can hide missing controls, unclear ownership and weak third-party oversight.',
    'Guardrails combine governance, identity, monitoring, testing, training, contracts and executive oversight.',
    'Cyber resilience is a culture, not a product.',
  ],
  seoTitle: 'Don’t Blame AI for Cybersecurity Weaknesses | Build Your Guardrails',
  seoDescription:
    'AI is changing cybersecurity. Discover why corporations, governments and IT service providers must strengthen AI governance, security guardrails and cyber resilience.',
  keywords: [
    'AI governance',
    'Cybersecurity',
    'Zero trust',
    'Security operations',
    'Cyber resilience',
    'Papua New Guinea',
    'Deeps Systems',
  ],
  href: AI_CYBERSECURITY_URL,
};
