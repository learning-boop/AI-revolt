// All site copy lives here. Edit this file to change the words on the page.

// Confirm this mailbox is live before launch: every form and contact link uses it.
export const CHANGE_URL = 'https://change-ngo.vercel.app/'
export const EMAIL = 'hello@airevolt.org'

export const NAV = [
  ['Pillars', '/#pillars'],
  ['Campaigns', '/#campaigns'],
  ['Charter', '/#charter'],
  ['AI Law Watch', '/#laws'],
  ['Roadmap', '/#roadmap'],
]

export const TENSIONS = [
  ['Medical discoveries', 'Health misinformation'],
  ['Education for everyone', 'Digital inequality'],
  ['Productivity', 'Job displacement'],
  ['Accessibility', 'Discrimination'],
  ['Better public services', 'Privacy violations'],
  ['Creative innovation', 'Lost ownership'],
  ['Automation', 'Concentrated power'],
]

// name, full text, campaign, and the short text on the card
export const PILLARS = [
  ['Human rights and AI', 'Protect freedom, dignity, privacy, identity, equality and democratic rights in the AI era.', 'My Rights in the AI Age'],
  ['Future of work', 'Study job displacement, push for reskilling and worker protection, and share the economic benefits of AI fairly.', 'Humans at Work', 'Prepare for AI-\u2060driven changes and support workers.'],
  ['Children and future generations', 'Protect children from deepfakes, cyberbullying, manipulation, inappropriate AI content and privacy abuse.', 'Childhood Before Algorithms', 'Protect children from AI risks and build a safe digital future.'],
  ['AI for human welfare', 'Promote responsible AI in healthcare, education, agriculture, disability inclusion and poverty reduction.', 'AI for All', 'Use AI for healthcare, education and the greater good.'],
  ['Ethics and accountability', 'Promote responsible standards, independent research, risk assessments and remedies that work.', 'Who Is Responsible?', 'Ensure transparency and responsibility in AI.'],
  ['Digital democracy', 'Address misinformation, algorithmic discrimination, public manipulation and threats to democratic participation.', 'Truth Before Algorithms', 'Prevent misuse and protect information integrity.'],
  ['Responsible AI future', 'Bring innovators, researchers, governments, citizens and institutions to the same table.', 'Build AI. Protect Humanity.', 'Build a sustainable and inclusive AI future for all.'],
]

export const PROTECTIONS = [
  ['Human dignity', 'AI cannot undermine human dignity.'],
  ['Privacy', 'Personal information stays protected.'],
  ['Human review', 'You can challenge automated decisions that matter.'],
  ['Transparency', 'You know when AI is being used.'],
  ['Explanation', 'You can understand significant AI decisions.'],
  ['Equality', 'Algorithms must not discriminate.'],
  ['Consent', 'Your data and biometrics need your agreement.'],
  ['Identity', 'Nobody impersonates you without permission.'],
  ['Digital safety', 'Protection against AI-enabled abuse.'],
  ['Child protection', 'Special safeguards for every child.'],
  ['Fair employment', 'Fair treatment when AI helps decide on jobs.'],
  ['Education', 'Everyone can learn how AI works.'],
  ['Accessibility', 'AI that includes persons with disabilities.'],
  ['Honest information', 'Deceptive synthetic content is addressed.'],
  ['Intellectual property', 'Creative work and ownership are respected.'],
  ['Accountability', 'Someone is responsible when AI causes harm.'],
  ['Remedy', 'Complaints lead to real redress.'],
  ['Safety', 'Risks are assessed and systems tested.'],
  ['Democratic participation', 'Elections stay free from AI manipulation.'],
  ['Environment', 'The environmental cost of AI is addressed.'],
]

export const LAWS_CHECKED = '29 December 2026'

export const CONSULTATION = {
  closes: '2027-01-31T23:59:59+05:30',
  url: 'https://www.meity.gov.in/static/uploads/2026/12/39be1989d4b9e7bbf5232c02ea4886ee.pdf',
}

export const JURISDICTIONS = [
  {
    name: 'India',
    at: [22, 79],
    summary: 'AI guidelines plus general laws that reach AI. The government is now asking whether an AI-specific law is needed.',
    rows: [
      ['Digital Personal Data Protection Act, 2023', 'Personal data, consent and privacy', 'Law, phased in', 'partial'],
      ['IT Amendment Rules, 2026', 'Labels and safeguards for synthetic content and deepfakes', 'In force since 20 February 2026'],
      ['Information Technology Act, 2000', 'Cybercrime, electronic records and platforms', 'In force'],
      ['Consumer Protection Act, 2019', 'Misleading and unfair practices, including those using AI', 'In force'],
      ['India AI Governance Guidelines, 2025', 'National framework for safe and inclusive AI', 'Guidance, not law', 'soft'],
    ],
    source: ['MeitY consultation paper', 'https://www.meity.gov.in/static/uploads/2026/12/39be1989d4b9e7bbf5232c02ea4886ee.pdf'],
  },
  {
    name: 'European Union',
    at: [50, 10],
    summary: 'One comprehensive, risk-based law. The higher the risk to people, the stricter the duties.',
    rows: [
      ['Unacceptable risk', 'Certain AI practices are banned', 'Applies now'],
      ['Limited risk', 'People must be told about certain AI uses', 'Phasing in since August 2026', 'partial'],
      ['High risk, standalone systems', 'Strict requirements and safeguards', 'From 2 December 2027', 'partial'],
      ['High risk, inside regulated products', 'Strict requirements and safeguards', 'From 2 August 2028', 'partial'],
    ],
    source: ['AI Act, Regulation 2024/1689', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'],
  },
  {
    name: 'United States',
    at: [39, -98],
    summary: 'No single comprehensive AI statute. Rules come from federal policy, existing laws, agencies and individual states.',
    rows: [
      ['Consumer protection', 'Deceptive AI practices', 'Existing federal law'],
      ['Civil rights', 'Discrimination, including automated decisions', 'Existing federal law'],
      ['State AI laws', 'Deepfakes, elections, employment and privacy', 'Varies by state', 'partial'],
    ],
  },
  {
    name: 'China',
    at: [35, 104],
    summary: 'Separate rules for separate technologies, backed by national data laws.',
    rows: [
      ['Generative AI measures', 'Public generative AI services', 'In force'],
      ['Algorithm recommendation rules', 'Feeds and automated recommendations', 'In force'],
      ['Deep synthesis rules', 'Synthetic media and deepfakes', 'In force'],
      ['Personal Information Protection Law', 'Personal data', 'In force'],
    ],
  },
  {
    name: 'International',
    summary: 'One treaty that binds the states that join it, and two sets of shared principles.',
    rows: [
      ['Council of Europe Framework Convention on AI', 'Human rights, democracy and the rule of law', 'Treaty, binds its parties', 'partial'],
      ['UNESCO Recommendation on the Ethics of AI', 'Dignity, equality, privacy and sustainability', 'Recommendation, not binding', 'soft'],
      ['OECD AI Principles', 'Trustworthy, transparent and accountable AI', 'Policy principles', 'soft'],
    ],
    source: ['Council of Europe', 'https://www.coe.int/en/web/artificial-intelligence/the-framework-convention-on-artificial-intelligence'],
  },
]

export const LAW_AGENDA = [
  ['Accountability', 'Assign responsibility for AI harm'],
  ['Transparency', 'Disclose AI-generated content where it matters'],
  ['Child protection', 'Keep children safe from AI exploitation'],
  ['Deepfakes', 'Stop impersonation and non-consensual media'],
  ['Privacy', 'Safeguard personal and biometric data'],
  ['Employment', 'Protect workers from unfair automated decisions'],
  ['Discrimination', 'Prevent algorithmic bias'],
  ['Safety standards', 'Require proper testing and risk management'],
  ['Healthcare', 'Keep clinicians accountable and in control'],
  ['Election integrity', 'Address deceptive AI political content'],
  ['Consumers', 'Protect people from manipulative AI services'],
  ['Creative rights', 'Settle training data and ownership'],
]

// [id used in links, slogan, one-line explanation, colour]
// id, slogan, what it is about, board colour, and the slogan's last words, which are highlighted
export const CAMPAIGNS = [
  ['ai-for-humans', 'AI for humans. Not humans for AI.', 'Humanity First, our flagship campaign.', 'blue', 'Not humans for AI.'],
  ['my-child', 'My child is not an algorithm', 'Child safety and protection from online manipulation.', 'white', 'algorithm'],
  ['my-job', 'My job. My future.', 'Public dialogue on automation and reskilling.', 'sky', 'My future.'],
  ['stop-deepfakes', 'Stop AI deepfake abuse', 'Action against impersonation, fraud and fake intimate media.', 'red', 'abuse'],
  ['know-when-ai-decides', 'Know when AI decides', 'Disclosure and explanations when AI affects your life.', 'paper', 'AI decides'],
  ['human-before-machine', 'Human before machine', 'Real human oversight in high-impact decisions.', 'white', 'machine'],
  ['ai-for-everyone', 'AI for everyone', 'AI education and tools for underserved communities.', 'sky', 'everyone'],
  ['my-data', 'My data. My rights.', 'Privacy, consent and personal data awareness.', 'red', 'My rights.'],
  ['truth', 'Truth in the age of AI', 'Media literacy, verification and misinformation awareness.', 'blue', 'the age of AI'],
  ['humanity-pact', 'The Humanity Pact', 'Citizens, companies and institutions sign the Charter.', 'paper', 'Pact'],
]

export const SEATS = [
  ['Independent chairperson', 1, '#ffffff'],
  ['AI and technology', 2, '#4f66ff'],
  ['Human rights and law', 2, '#c7d0ff'],
  ['Education and social development', 2, '#8a9bff'],
  ['Youth', 2, '#4f66ff'],
  ['Civil society', 2, '#c7d0ff'],
]

export const RULES = [
  'No donor controls research conclusions.',
  'No company can buy a favourable rating.',
  'No party, government or donor can purchase control.',
  'Audited accounts and major donors must be published every year.',
]

export const ROADMAP = [
  ['Months 1 to 3', 'Foundation', 'Approve the founding charter, set up interim governance and recruit advisors and volunteers.', '25', 'founding advisors and volunteers'],
  ['Months 4 to 6', 'India launch', 'Start in Vijayawada. Hold the first national conference, open city chapters and launch the AI Humanity Academy.', '10', 'city chapters'],
  ['Months 7 to 12', 'International expansion', 'Recruit country coordinators, open the AI Humanity Observatory and publish its first findings.', '1st', 'AI and Humanity Report'],
  ['Months 13 to 18', 'Independent institution', 'Establish independent legal governance and launch AI Voice worldwide.', '25', 'country networks'],
  ['Months 19 to 24', 'Global movement', 'Hold the first Global AI REVOLT Summit and launch the Humanity Pact internationally.', '50', 'country networks'],
]

export const DECLARATION =
  'We welcome progress. We welcome innovation. But in the race to build intelligent machines, are we protecting the future of humanity? This is not a war against machines. This is a peaceful revolution for humanity.'

export const MEMBERSHIPS = ['Global citizen', 'Student', 'Professional', 'Institution', 'Partner organisation']
