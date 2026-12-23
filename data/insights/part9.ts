import {
  Building2,
  Globe,
  GraduationCap,
  Landmark,
  Lightbulb,
  RefreshCw,
  Scale,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { bullets, callout, cards, checklist, p, section } from './types';
import type { InsightArticle } from './types';

const part9: InsightArticle = {
  slug: 'public-private-partnerships-digital-justice',
  part: 9,
  title: 'Collaboration – Bringing the Public and Private Sectors Together',
  subtitle:
    'How government, business, universities, development partners and local innovators can work together on digital justice — with transparency and independence intact.',
  cardTitle: 'Collaboration – Bringing the Public and Private Sectors Together',
  cardSummary:
    'No single sector can build a digitally inclusive justice system. Partnership works when roles, accountability and independence are clear.',
  focus: 'Collaboration',
  publishedAt: '2026-12-01',
  readingTime: '10 min read',
  hero: 'collaboration',
  sections: [
    section('introduction', 'Introduction', 'Complex problems need shared effort', [
      p(
        'Digital transformation of the justice sector is too large a task for any single institution. It requires connectivity, devices, software, skills, content, maintenance and trust. Some of these are best provided by government; others by private companies, universities, civil society or development partners. Progress depends on collaboration.',
      ),
      p(
        'But collaboration is not automatically beneficial. Partnerships can blur accountability, create dependency, favour particular vendors or compromise institutional independence. They can also fail to transfer skills, leaving institutions unable to sustain what was built.',
      ),
      p(
        'This article looks at how the public and private sectors can work together on digital justice in ways that are transparent, accountable and genuinely sustainable — and at the role of Papua New Guinean innovation within that.',
      ),
    ]),
    section('why-collaborate', 'The case', 'Why collaboration is necessary', [
      p(
        'The barriers to digital justice are interconnected. Connectivity is a telecommunications issue. Devices and power are infrastructure issues. Content and language are community issues. Records and processes are institutional issues. No single actor controls all of these, and no single actor can solve them alone.',
      ),
      cards(
        [
          { title: 'Government', description: 'Sets policy, safeguards rights and remains accountable for justice outcomes.', icon: Landmark },
          { title: 'Private sector', description: 'Builds and operates technology, networks and services at scale.', icon: Building2 },
          { title: 'Telecommunications', description: 'Provides connectivity and can support public-interest access.', icon: Globe },
          { title: 'Universities', description: 'Contribute research, evaluation and skills development.', icon: GraduationCap },
          { title: 'Civil society', description: 'Reaches communities, builds trust and represents vulnerable groups.', icon: Users },
          { title: 'Local innovators', description: 'Develop solutions grounded in PNG realities and languages.', icon: Lightbulb },
        ],
        2,
      ),
      p(
        'Each sector brings something the others lack. The value of collaboration lies in combining them around a shared public objective, with clear roles and mutual accountability.',
      ),
    ]),
    section('png-innovation', 'Local capability', 'PNG-owned innovation matters', [
      p(
        'Technology designed far from Papua New Guinea often misunderstands local conditions: connectivity patterns, languages, cultural expectations, power availability and the realities of small institutions. Locally developed solutions are more likely to fit, and local teams are more likely to be available to maintain them.',
      ),
      p(
        'Supporting PNG-owned innovation is also an investment in national capability. When local companies, universities and technologists build and operate systems, skills stay in the country and institutions are less dependent on distant providers. That does not mean excluding international expertise; it means ensuring it is transferred and embedded locally.',
      ),
      callout(
        'Build capability, not just systems',
        'A system that cannot be maintained locally becomes a liability. Every partnership should include a plan for skills transfer, documentation and local support.',
        'info',
      ),
    ]),
    section('knowledge', 'Knowledge', 'Knowledge-sharing and institutional capacity', [
      p(
        'Collaboration is most valuable when it transfers knowledge, not only deliverables. Workshops, joint design, documentation, peer learning and secondments can build the capacity of public institutions to specify, procure, operate and govern digital services.',
      ),
      bullets([
        'Involve public institutions in design, not only sign-off.',
        'Document systems so they can be maintained by others.',
        'Provide training that outlasts the project.',
        'Share evaluation findings openly where appropriate.',
        'Create peer networks across provinces and institutions.',
        'Retain institutional memory when staff change.',
      ]),
      p(
        'Capacity is not only technical. It includes the ability to write a clear requirement, assess a vendor, manage a contract, protect data and evaluate outcomes. These skills are essential if institutions are to remain in control of their digital systems.',
      ),
    ]),
    section('sustainability', 'Sustainability', 'Sustainable models and honest costs', [
      p(
        'Many digital projects fail not at launch but after it, when funding, support or attention moves elsewhere. Sustainability requires honest accounting of the full cost of ownership: hosting, maintenance, support, training, connectivity, devices, security updates and staff time.',
      ),
      cards(
        [
          { title: 'Total cost', description: 'Plan for operation and maintenance, not only the initial build.', icon: Scale },
          { title: 'Clear ownership', description: 'Someone must be accountable for each system after launch.', icon: ShieldCheck },
          { title: 'Exit and transition', description: 'Avoid lock-in and plan for changing providers.', icon: RefreshCw },
          { title: 'Local support', description: 'Ensure maintenance capacity exists within reach.', icon: Wrench },
        ],
        2,
      ),
      p(
        'Commercial models should be transparent. Hidden costs, exclusive arrangements or unclear pricing undermine trust and make services harder to sustain. Public institutions should understand what they are paying for and retain the ability to change providers without losing their data or their service.',
      ),
    ]),
    section('governance', 'Governance', 'Transparency, accountability and independence', [
      p(
        'Partnerships involving public institutions and private companies must protect the public interest. That requires transparent procurement, clear contracts, published objectives and independent oversight. It also requires guarding against conflicts of interest and undue influence.',
      ),
      checklist('Principles for public-private collaboration', [
        'Transparent procurement and selection processes.',
        'Clear roles, responsibilities and deliverables.',
        'Data ownership and access terms defined in advance.',
        'Institutional independence protected in decision-making.',
        'Independent evaluation of outcomes.',
        'Open reporting on costs and performance.',
        'Exit and data-portability provisions.',
        'Safeguards against conflicts of interest.',
      ], 'Independence is not a barrier to partnership. It is what allows a partnership to serve the public rather than a particular interest.'),
      p(
        'Institutional independence is especially important in the justice sector. Decisions about rights, cases and enforcement must not be influenced by commercial relationships. Technology partners should support the institution’s mandate, not shape it.',
      ),
      p(
        'Transparency also builds public trust. When people can see who is involved, what is being built and how it is governed, they are more likely to trust the service. Secrecy, by contrast, invites suspicion even when intentions are good.',
      ),
    ]),
    section('conclusion', 'Conclusion', 'Partnership with purpose', [
      p(
        'Collaboration between the public and private sectors is essential to digital justice in Papua New Guinea. It can bring connectivity, capability and innovation that no single institution could provide alone. It can also support local businesses and build national skills.',
      ),
      p(
        'But partnership is only valuable when it is purposeful and well governed. That means clear roles, honest costs, protected independence, transparent procurement and a genuine commitment to local capability. When those conditions are met, collaboration becomes more than a contract. It becomes a shared effort to build a justice system that reaches everyone.',
      ),
    ]),
  ],
  takeaways: [
    'Digital justice requires contributions from government, business, universities, civil society and local innovators.',
    'Prioritise PNG-owned innovation and local maintenance capability.',
    'Design partnerships to transfer skills and document systems.',
    'Account for total cost of ownership and avoid vendor lock-in.',
    'Protect transparency, accountability and institutional independence.',
  ],
  related: [6, 7, 10],
  seoTitle: 'Public-Private Collaboration for Digital Justice | Insights',
  seoDescription:
    'How government, private business, telecommunications, universities, development partners and local innovators can collaborate on digital justice in Papua New Guinea — transparently and sustainably.',
};

export default part9;
