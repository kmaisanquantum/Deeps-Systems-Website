import {
  Building2,
  Compass,
  Globe,
  Handshake,
  Layers,
  Lightbulb,
  Network,
  ShieldCheck,
  Sprout,
  Target,
  Users,
} from 'lucide-react';
import { bullets, callout, cards, p, quote, section } from './types';
import type { InsightArticle } from './types';

const part10: InsightArticle = {
  slug: 'digitally-inclusive-justice-system-png',
  part: 10,
  title: 'The Bigger Picture – Building a Digitally Inclusive Justice System',
  subtitle:
    'Bringing the series together: national digital inclusion, institutional coordination, innovation, governance and the difference technology makes in people’s lives.',
  cardTitle: 'The Bigger Picture – Building a Digitally Inclusive Justice System',
  cardSummary:
    'Technology is an enabler, not the objective. The measure of digital transformation is the positive difference it makes in people’s lives.',
  focus: 'The bigger picture',
  publishedAt: '2026-12-08',
  readingTime: '10 min read',
  hero: 'inclusive-system',
  sections: [
    section('introduction', 'Introduction', 'From parts to a whole', [
      p(
        'The nine preceding articles examined separate pieces of a large puzzle: access, information, referral, mobile technology, records, connectivity, artificial intelligence, protection and collaboration. Each matters on its own. But the reason for examining them separately is to understand how they fit together.',
      ),
      p(
        'A digitally inclusive justice system is not the sum of isolated projects. It is a system in which information, people, institutions and infrastructure work together so that a person can move from a problem to a resolution without being lost along the way. This final article draws the threads together and asks what success should actually look like.',
      ),
    ]),
    section('recap', 'The series', 'What the ten parts have shown', [
      p(
        'Each part of this series pointed to the same underlying lesson: technology helps when it is designed around people and institutions, and harms when it is treated as a substitute for them.',
      ),
      cards(
        [
          { title: 'Reach', description: 'Geography is a barrier that digital tools can shorten but not erase.', icon: Compass },
          { title: 'Information', description: 'Knowledge must be accessible, localised and clearly distinguished from advice.', icon: Layers },
          { title: 'Referral', description: 'Connections between people and professionals need structure and follow-up.', icon: Network },
          { title: 'Mobility', description: 'The phone is the widest channel, but affordability and privacy shape its use.', icon: Globe },
          { title: 'Records', description: 'Trustworthy records underpin fairness, continuity and accountability.', icon: Building2 },
          { title: 'Connectivity', description: 'Infrastructure is the foundation, and inclusion must not be assumed.', icon: Globe },
          { title: 'AI', description: 'Assistive technology must remain under accountable human judgement.', icon: Lightbulb },
          { title: 'Protection', description: 'Safety and dignity must be designed in, especially for vulnerable people.', icon: ShieldCheck },
          { title: 'Collaboration', description: 'Partnerships work when roles, costs and independence are clear.', icon: Handshake },
        ],
        3,
      ),
      p(
        'Read together, these themes describe a single challenge: building a justice system that is reachable, understandable, trustworthy and safe for everyone, including the people who are hardest to reach.',
      ),
    ]),
    section('inclusion', 'Inclusion', 'National digital inclusion is the precondition', [
      p(
        'Digital justice cannot be more inclusive than the digital environment it depends on. If connectivity, devices, electricity and digital skills are unevenly distributed, digital services will mirror and perhaps deepen that inequality. National digital inclusion is therefore not a separate policy area; it is the foundation of digital justice.',
      ),
      p(
        'Inclusion requires attention to the people who are usually last: remote communities, women and girls, people with disabilities, older people, and those with low literacy or limited income. It requires designing for shared devices, local languages and intermittent power. And it requires keeping non-digital channels open for those who cannot or choose not to use digital services.',
      ),
      callout(
        'Inclusion is a design test',
        'A justice service is inclusive only if the people facing the greatest barriers can actually use it. If it works only for the connected and literate, it is not inclusive — however advanced it is.',
        'success',
      ),
    ]),
    section('coordination', 'Coordination', 'Institutional coordination around the person', [
      p(
        'Many of the failures described in this series are coordination failures. A person is referred but not followed up. A record is created but not shared. A service exists but no one knows about it. Information is available but not in a language people understand. These are not primarily technical problems; they are problems of institutions working in isolation.',
      ),
      p(
        'A digitally inclusive justice system requires coordination around the person’s journey rather than around organisational boundaries. That means shared standards, interoperable systems where appropriate, agreed referral protocols and a common commitment to follow-up. It also means recognising that community justice structures, civil society and local leaders are part of the system, not outsiders to it.',
      ),
      bullets([
        'Agree shared standards for data, identity and referral.',
        'Define clear responsibilities at each stage of a matter.',
        'Coordinate across courts, police, legal aid, corrections and community services.',
        'Include civil society and community structures in planning.',
        'Measure the journey from the person’s perspective, not only institutional outputs.',
      ]),
    ]),
    section('innovation', 'Innovation', 'Innovation with local participation', [
      p(
        'Innovation in the justice sector should be grounded in local reality. Solutions designed with Papua New Guinean institutions, communities and technologists are more likely to fit the context and more likely to be sustained. Local participation is not a courtesy; it is a condition for relevance.',
      ),
      p(
        'Innovation also means being willing to learn from what does not work. Pilots should be evaluated honestly, and successful approaches should be scaled carefully rather than assumed to work everywhere. The goal is not novelty but improvement that lasts.',
      ),
      cards(
        [
          { title: 'Local design', description: 'Build with the people who understand the context.', icon: Users },
          { title: 'Honest evaluation', description: 'Measure outcomes and learn from failure.', icon: Target },
          { title: 'Careful scaling', description: 'Adapt before expanding to new contexts.', icon: Sprout },
          { title: 'Shared learning', description: 'Publish what works and what does not.', icon: Lightbulb },
        ],
        2,
      ),
    ]),
    section('governance', 'Governance', 'Partnerships, governance and trust', [
      p(
        'The series has repeatedly returned to trust. People use services they believe will protect them. Institutions adopt systems they believe they can govern. Partners collaborate when roles and accountability are clear. Trust is built through transparency, consistency and demonstrated competence.',
      ),
      p(
        'Governance is how trust is sustained. It covers data protection, procurement, access control, audit, safeguarding, retention and accountability. It also covers the harder questions: who decides, who is responsible when something goes wrong, and how the public can hold the system to account.',
      ),
      quote(
        'A justice system earns trust not by adopting technology, but by using it in ways that are fair, safe and accountable.',
      ),
      p(
        'Governance must keep pace with technology. New tools create new questions about data, bias and responsibility. Institutions need the capacity to ask those questions and the authority to act on the answers.',
      ),
    ]),
    section('sustainable-development', 'Sustainability', 'Digital justice and sustainable development', [
      p(
        'Access to justice is a foundation for sustainable development. When people can resolve disputes fairly, protect their rights and hold institutions to account, they are better able to participate in the economy, protect their families and contribute to their communities. Digital transformation that improves access can therefore support broader development goals.',
      ),
      p(
        'But sustainability requires more than a successful project. It requires institutions with the capacity to operate and maintain systems, funding models that cover ongoing costs, and local skills that remain after external support ends. It also requires environmental responsibility: digital infrastructure consumes energy and produces waste, and choices about devices, hosting and disposal should reflect that.',
      ),
    ]),
    section('enabler', 'The principle', 'Technology is an enabler, not the objective', [
      p(
        'It is easy to confuse the means with the end. A new platform, a new app or a new database can feel like progress. But technology is only valuable if it improves an outcome that matters to people. A system that is modern but unreachable, or efficient but unfair, has not achieved digital transformation in any meaningful sense.',
      ),
      p(
        'The objective is a justice system that people can reach, understand and trust. Technology is one of the tools for achieving that. It should be adopted where it helps, adapted where it does not fit, and set aside where a non-digital approach serves people better.',
      ),
      callout(
        'Measure what matters',
        'Judge digital transformation by whether people can resolve their matters more easily, more fairly and more safely — not by the number of systems deployed.',
        'info',
      ),
    ]),
    section('conclusion', 'Conclusion', 'The measure is the difference in people’s lives', [
      p(
        'This series began with a simple observation: for many people in rural and remote Papua New Guinea, justice is a distance. Ten articles later, the conclusion is equally simple. Digital transformation can shorten that distance, but only if it is designed around people, grounded in local reality, governed with care and judged by the difference it makes.',
      ),
      p(
        'The ultimate measure of digital transformation is not the sophistication of the technology. It is whether a woman in a remote village can find out about her rights, reach someone who can help, and be treated with dignity along the way. It is whether a community can resolve a dispute without losing weeks to travel. It is whether institutions can keep accurate records, act fairly and remain accountable.',
      ),
      p(
        'Those outcomes are achievable. They require patience, collaboration and a willingness to put inclusion before novelty. The work is not primarily technical. It is institutional, cultural and human. Technology can support it, but it cannot replace it. And that, in the end, is the perspective this series hopes to leave with its readers.',
      ),
    ]),
  ],
  takeaways: [
    'Digital justice depends on national digital inclusion.',
    'Coordinate institutions around the person’s journey, not organisational boundaries.',
    'Ground innovation in local participation and honest evaluation.',
    'Sustain progress through governance, funding and local capability.',
    'Measure success by the difference in people’s lives, not by technology deployed.',
  ],
  related: [1, 6, 9],
  seoTitle: 'Building a Digitally Inclusive Justice System in PNG | Insights',
  seoDescription:
    'The conclusion to the ten-part series: national digital inclusion, institutional coordination, innovation, governance and why technology is an enabler, not the objective.',
};

export default part10;
