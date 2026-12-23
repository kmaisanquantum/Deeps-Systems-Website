import {
  Eye,
  FileText,
  Gauge,
  Languages,
  Scale,
  Search,
  Users,
  Workflow,
} from 'lucide-react';
import { bullets, callout, cards, checklist, p, section } from './types';
import type { InsightArticle } from './types';

const part7: InsightArticle = {
  slug: 'responsible-ai-law-justice',
  part: 7,
  title: 'Artificial Intelligence – Opportunity, Responsibility and Human Judgement',
  subtitle:
    'Where AI can support the law and justice sector, and why accuracy, confidentiality, fairness and human oversight must come first.',
  cardTitle: 'Artificial Intelligence – Opportunity, Responsibility and Human Judgement',
  cardSummary:
    'AI can reduce administrative burden and widen access to information. It must never replace qualified professionals or decide legal rights.',
  focus: 'Responsible AI',
  publishedAt: '2026-11-17',
  readingTime: '11 min read',
  hero: 'responsible-ai',
  sections: [
    section('introduction', 'Introduction', 'A tool with real potential and real limits', [
      p(
        'Artificial intelligence is now part of everyday digital life, and it is beginning to appear in the justice sector. It can summarise documents, answer questions, translate text, search large collections of information and automate routine administrative work. Used carefully, these capabilities could reduce the burden on overstretched institutions and make legal information easier to access.',
      ),
      p(
        'AI also introduces serious risks. Systems can produce confident but incorrect answers. They can reflect biases in their training data. They can leak confidential information if used carelessly. And they can create an illusion of authority that leads people to rely on output they should not trust.',
      ),
      p(
        'This article explores the responsible use of AI in the law and justice sector. Its central argument is simple: AI can assist human professionals, but it must not replace them, and it must never independently determine a person’s legal rights.',
      ),
    ]),
    section('opportunities', 'Opportunity', 'Where AI can genuinely assist', [
      p(
        'The most credible uses of AI in the justice sector are supportive rather than substitutive. They help people find, organise and understand information, while leaving judgement and decision-making with qualified humans.',
      ),
      cards(
        [
          {
            title: 'Legal research support',
            description: 'Surfacing relevant material for a professional to review and verify.',
            icon: Search,
          },
          {
            title: 'Document management',
            description: 'Classifying, summarising and organising large volumes of documents.',
            icon: FileText,
          },
          {
            title: 'Information accessibility',
            description: 'Explaining general legal concepts in plain language.',
            icon: Users,
          },
          {
            title: 'Translation',
            description: 'Drafting translations for human review, including Tok Pisin and local languages.',
            icon: Languages,
          },
          {
            title: 'Administrative efficiency',
            description: 'Reducing repetitive data entry, scheduling and routing work.',
            icon: Workflow,
          },
          {
            title: 'Institutional productivity',
            description: 'Helping teams manage workload and identify patterns for human analysis.',
            icon: Gauge,
          },
        ],
        2,
      ),
      p(
        'Each of these uses should be understood as assistance. A research summary still needs verification. A translation still needs a fluent speaker to check it. A document classification still needs review. The human professional remains responsible for the outcome.',
      ),
    ]),
    section('accuracy', 'Accuracy', 'Confident answers are not necessarily correct answers', [
      p(
        'AI systems can generate fluent, plausible text that is factually wrong. This is a particular danger in law, where precision matters and an incorrect statement can mislead someone about their rights or obligations. A system that sounds authoritative is not the same as a system that is accurate.',
      ),
      p(
        'Any AI output used in a legal context should be treated as a draft or a lead, not a conclusion. It should be checked against authoritative sources, reviewed by a qualified person, and never presented to a member of the public as definitive legal advice. Where AI is used to answer questions, the limits of its reliability should be made clear.',
      ),
      callout(
        'Verify before you rely',
        'Treat every AI output as unverified until it has been checked against an authoritative source. Fluent language is not evidence of correctness.',
        'warning',
      ),
      p(
        'Institutions should also monitor for systematic errors. If a system consistently misstates a particular area of law, that pattern needs to be identified and corrected, not left for individual users to discover.',
      ),
    ]),
    section('confidentiality', 'Confidentiality', 'Sensitive information needs strict handling', [
      p(
        'Justice work involves confidential information about real people. Entering that information into an AI service can mean sending it to a third party, storing it in an unfamiliar location, or using it to train a model. Each of these can breach confidentiality and data protection obligations.',
      ),
      bullets([
        'Do not enter identifiable case information into unapproved AI tools.',
        'Use approved systems with clear data handling terms.',
        'Prefer tools that do not retain or train on submitted data.',
        'Anonymise or minimise information before processing where possible.',
        'Restrict access to AI tools to authorised staff.',
        'Record when AI has been used in a matter.',
      ]),
      p(
        'Confidentiality is not only about institutional policy. It is about the safety of the people whose information is held. A leak in a sensitive family or protection matter can have serious consequences. The same caution applied to paper files must apply to AI prompts.',
      ),
    ]),
    section('bias', 'Fairness', 'Bias and unequal impact', [
      p(
        'AI systems learn from data and from human decisions. If that data reflects historical bias, the system can reproduce and even amplify it. In a justice context, this risks unequal treatment of people based on language, gender, disability, geography or other characteristics.',
      ),
      p(
        'Bias is difficult to eliminate entirely, which is one reason AI should not make decisions about legal rights. Where AI is used to support decisions, its outputs should be monitored for disparate impact, and humans should be able to question and override them. Transparency about how a system works, and what it is and is not used for, is part of accountability.',
      ),
      cards(
        [
          { title: 'Unequal data', description: 'Under-represented groups may be poorly served by a system.', icon: Users },
          { title: 'Language bias', description: 'Systems often perform worse in Tok Pisin and local languages.', icon: Languages },
          { title: 'Historical bias', description: 'Past decisions can encode unfair patterns.', icon: Scale },
          { title: 'Opaque reasoning', description: 'Outputs may be hard to explain or challenge.', icon: Eye },
        ],
        2,
      ),
    ]),
    section('oversight', 'Oversight', 'Accountability and human judgement', [
      p(
        'The defining principle for AI in the justice sector is human oversight. A qualified person must remain accountable for decisions, advice and actions. AI may inform a decision, but it must not be the decision-maker. This is not a limitation to be worked around; it is a safeguard that protects the legitimacy of the system.',
      ),
      checklist('Human oversight requirements', [
        'A named human is accountable for each AI-assisted output.',
        'AI-generated material is reviewed before it is relied upon.',
        'Decisions affecting rights are made by qualified people.',
        'Users can challenge or appeal a decision.',
        'AI use is logged and auditable.',
        'Systems are tested and monitored for errors and bias.',
        'Staff are trained on the limits of AI tools.',
        'The public is told when AI is used in a service.',
      ], 'Oversight is not a one-off approval. It is an ongoing practice of review, monitoring and correction.'),
      p(
        'Human judgement brings something AI cannot reliably provide: an understanding of context, culture, relationships and the lived consequences of a decision. In Papua New Guinea, where legal matters are deeply embedded in community life, that contextual judgement is essential.',
      ),
    ]),
    section('not-a-replacement', 'The boundary', 'AI must not replace professionals or decide rights', [
      p(
        'It should be stated plainly: AI must not replace qualified legal professionals. It cannot take responsibility for advice, cannot be held accountable in the way a professional can, and cannot understand a person’s circumstances with the depth that ethical legal practice requires. Access to justice depends on human professionals, not on automated substitutes.',
      ),
      p(
        'Nor should AI independently determine legal rights. Decisions about guilt, liability, custody, land, protection or entitlements must be made by authorised humans through established legal processes. AI may support the work around those decisions — organising information, drafting, translating, summarising — but the decision itself belongs to the human system.',
      ),
      callout(
        'Assist, do not decide',
        'AI can help people find and understand information, and help institutions work more efficiently. It must not be the authority that determines what a person is entitled to or what happens to them.',
        'info',
      ),
    ]),
    section('conclusion', 'Conclusion', 'Opportunity with responsibility', [
      p(
        'Artificial intelligence offers real opportunities to reduce administrative burden and widen access to legal information in Papua New Guinea. It also carries real risks that fall hardest on the people least able to challenge a wrong answer.',
      ),
      p(
        'The responsible path is neither uncritical adoption nor blanket rejection. It is careful, supervised use: clear boundaries, verified outputs, protected information, monitored fairness and accountable human judgement. Technology should make the justice system more capable, not less human. The final authority must always rest with qualified people and fair processes.',
      ),
    ]),
  ],
  takeaways: [
    'AI is best used to assist, not substitute for, qualified professionals.',
    'Treat AI output as unverified until checked against authoritative sources.',
    'Never enter confidential case information into unapproved tools.',
    'Monitor for bias, especially across languages and under-represented groups.',
    'Keep a named human accountable and never let AI determine legal rights.',
  ],
  related: [2, 5, 8],
  seoTitle: 'Responsible AI in Law and Justice | Insights',
  seoDescription:
    'How artificial intelligence can support legal research, translation and administration in Papua New Guinea — while keeping accuracy, confidentiality, fairness and human oversight central.',
};

export default part7;
