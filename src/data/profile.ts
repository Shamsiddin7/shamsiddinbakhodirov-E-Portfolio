export interface CaseStudy {
  id: string
  badge: string
  period: string
  title: string
  subtitle: string
  summary: string
  role: string
  metrics: { label: string; value: string }[]
  context: string
  execution: string[]
  impact: string[]
  tags: string[]
  liveUrl?: string
  liveLabel?: string
  accent: 'sky' | 'violet' | 'emerald' | 'amber'
}

export interface RepoShowcase {
  id: string
  name: string
  tagline: string
  description: string
  stack: string[]
  demoUrl: string
  repoUrl: string
  year: string
  visualTheme: 'burger' | 'cinema' | 'parallax'
}

export type DossierCategory = 'all' | 'work-tech' | 'leadership-debate' | 'academics-honors' | 'service-sport'

export interface DossierItem {
  id: string
  category: Exclude<DossierCategory, 'all'>
  period: string
  title: string
  organization: string
  location?: string
  badge: string
  summary: string
  highlights: string[]
  tags: string[]
}

export const PROFILE = {
  fullName: 'Shamsiddin Bakhodirov',
  monogram: 'SB.',
  roleHeadline: 'Front-End Developer, AI Builder & Strategist',
  statusText:
    'Class of 2027 · Full-Ride Merit Scholar · Rustam Bosimov International School (RBIS)',
  location: 'Gulistan, Uzbekistan',
  timezone: 'UTC+5',
  email: 'shamsiddinbahodirov06@gmail.com',
  githubUrl: 'https://github.com/Shamsiddin7',
  githubHandle: 'Shamsiddin7',
  linkedinUrl: 'https://www.linkedin.com/in/shamsiddin-bahodirov/',
  telegramUrl: 'https://t.me/soez7',
  telegramHandle: '@soez7',
  cvPath: './Shamsiddin_Bakhodirov_CV.pdf',
  portraitPath: './portrait.jpg',
  heroBio:
    "I'm a high school student from Uzbekistan focused on front-end engineering and applied AI, eager to explore the human connection to technology. I build clean web interfaces and study how well-crafted software shapes the way people think and work.",
}

export const HERO_METRICS = [
  {
    id: 'scholar',
    value: 'Top 5%',
    label: 'National Scholar',
    detail: 'Top 1,500 of ~30,000 nationwide · Renessans Camp (2025 & 2026)',
    targetSection: '#dossier',
  },
  {
    id: 'mentor',
    value: '50+',
    label: 'Students Mentored',
    detail: 'Full-time Front-End Mentor & Web Dev @ IT Live Academy',
    targetSection: '#work',
  },
  {
    id: 'swimming',
    value: '6 Years',
    label: 'Competitive Swimming',
    detail: 'Team Captain & Multi-Medalist · Gulistan Youth Sports Complex',
    targetSection: '#dossier',
  },
  {
    id: 'smarter',
    value: 'CIS Sales',
    label: 'Remote Sales & CRM · SMARTER',
    detail: '6 months · High-volume CIS outreach, CRM pipelines & consistent KPIs',
    targetSection: '#work',
  },
]

export const FLAGSHIP_CASES: CaseStudy[] = [
  {
    id: 'it-live-academy',
    badge: 'Engineering & Mentorship',
    period: 'Jun – Aug 2026 · Full-Time',
    title: 'IT Live Academy Platform & Front-End Mentorship',
    subtitle: 'Official Academy Web Platform + Teaching 50+ Foundation Students',
    summary:
      'Progressed from a 160-hour diploma graduate to full-time Front-End Mentor and Web Developer—shipping the academy’s official website while teaching HTML, CSS, and Python across three cohorts.',
    role: 'Front-End Mentor, Web Developer & Teaching Assistant Intern',
    metrics: [
      { label: 'Students Taught', value: '50+' },
      { label: 'Tech Seminars Led', value: '4 × 40+' },
      { label: 'Full-Time Schedule', value: '92 Days' },
    ],
    context:
      'After completing IT Live Academy’s 160-hour Front-End Web Development Diploma in January 2026, I was invited back full-time (8 hrs/day, 5 days/week) to both contribute to production web engineering and mentor incoming cohorts.',
    execution: [
      'Developed the responsive front-end interface and contributed to system-based back-end logic for IT Live Academy’s official production site (itliveacademy.uz).',
      'Led daily instruction in HTML5, CSS3, and Python fundamentals for 50+ students across three foundation cohorts, advancing from Teaching Assistant to primary group Mentor.',
      'Proposed, organized, and co-led four campus-wide tech seminars (40+ attendees each) covering web engineering study roadmaps, AI architecture, and computer systems.',
      'Created interactive classroom quizzes, coding sprints, and educational games to strengthen student retention and hands-on fluency.',
    ],
    impact: [
      'Live institutional web presence serving prospective students and parents across Syrdarya Region.',
      'Guided three full cohorts from zero prior coding experience to building responsive multi-section web interfaces.',
      'Earned formal Internship Certificate & Director Recommendation from IT Live Academy.',
    ],
    tags: ['HTML5 / CSS3', 'JavaScript', 'Python', 'Web Architecture', 'Mentorship'],
    liveUrl: 'https://itliveacademy.uz/',
    liveLabel: 'Visit Live Website',
    accent: 'sky',
  },
  {
    id: 'smarter-outsourcing',
    badge: 'Commercial & CRM Operations',
    period: 'Dec 2025 – May 2026 · 6 Months',
    title: 'SMARTER Outsourcing Contact Center',
    subtitle: 'Remote CIS-Region Sales, Lead Conversion & CRM Pipeline Execution',
    summary:
      'Operated in a fast-paced remote contact center serving the CIS region—handling high-volume inbound and outbound sales calls, managing CRM pipelines, and consistently meeting or exceeding monthly KPI targets.',
    role: 'Remote Sales & Customer Support Representative (Part-Time)',
    metrics: [
      { label: 'Tenure', value: '6 Months' },
      { label: 'Market Scope', value: 'CIS Region' },
      { label: 'Performance', value: 'KPI Target+' },
    ],
    context:
      'Balancing full high school coursework alongside a commercial remote sales role across the CIS market required disciplined time management, persuasive communication, and strict CRM accountability.',
    execution: [
      'Conducted high-volume inbound and outbound calls across the CIS region, pitching products and converting prospective leads into closed sales.',
      'Maintained structured customer profiles, follow-up queues, and end-to-end sales pipelines inside CRM software.',
      'Resolved client inquiries and built customer rapport through clear communication and tailored product recommendations.',
    ],
    impact: [
      'Consistently met or exceeded monthly sales and support KPI targets across a 182-day tenure.',
      'Built practical commercial resilience, pipeline discipline, and cross-border client communication skills rare at the high school level.',
    ],
    tags: ['CRM Pipelines', 'B2C Sales', 'CIS Market', 'KPI Execution', 'Client Support'],
    accent: 'violet',
  },
  {
    id: 'ustoz-ai',
    badge: '1st Place & Best Captain',
    period: 'October 2026 · Regional Competition',
    title: 'Ustoz AI Regional Competition',
    subtitle: 'Architecture, Rapid Prototyping & Executive Pitch Leadership',
    summary:
      'Captained a 6-member engineering squad to 1st Place out of 5 regional teams (30 participants total), earning individual recognition as Best Team Captain.',
    role: 'Team Leader & Product Architect',
    metrics: [
      { label: 'Final Placement', value: '1st Place' },
      { label: 'Individual Honor', value: 'Best Captain' },
      { label: 'Field Size', value: '5 Teams (30)' },
    ],
    context:
      'In a high-pressure regional AI competition in Syrdarya Region, teams of six had to architect, prototype, test, and pitch an applied AI solution within tight tournament constraints.',
    execution: [
      'Defined end-to-end solution architecture and divided parallel engineering, research, and presentation tracks across all six teammates.',
      'Managed rapid prototyping sprints and iterative testing cycles to eliminate UX and logic bottlenecks ahead of jury evaluation.',
      'Structured and delivered the final product pitch, defending technical feasibility and real-world impact under Q&A.',
    ],
    impact: [
      'Defeated 4 competing 6-member teams to claim 1st Place overall.',
      'Awarded Best Team Captain for decisive delegation, calm execution under deadline, and cohesive team leadership.',
    ],
    tags: ['Applied AI', 'Prompt Engineering', 'Team Leadership', 'Rapid Prototyping', 'Pitching'],
    accent: 'emerald',
  },
  {
    id: 'openboard-chess',
    badge: 'Founder & Operations',
    period: 'December 2026 · National Scale',
    title: 'National OpenBoard Chess Tournament 2',
    subtitle: 'Co-Founder & Tournament Director for 90+ Nationwide Competitors',
    summary:
      'Co-launched a student-run chess community at RBIS and scaled its second edition into a single-day national eight-round knockout Olympiad with 90+ players and live Telegram coverage.',
    role: 'Co-Founder & Tournament Organizer',
    metrics: [
      { label: 'Competitors', value: '90+ Players' },
      { label: 'Format', value: '8-Round KO' },
      { label: 'Turnaround', value: '1 Full Day' },
    ],
    context:
      'Student-run tournaments frequently stall on bracket logistics and long player waits. We designed OpenBoard to run with Olympiad precision while feeling welcoming and energetic.',
    execution: [
      'Directed live tournament bracket operations, pairing verification, and round scheduling across eight consecutive knockout rounds in one day.',
      'Organized full-day coffee and refreshment stations plus side mini-games between rounds to eliminate player downtime.',
      'Coordinated live match updates and community engagement via the OpenBoard Telegram channel.',
    ],
    impact: [
      'Successfully scaled a school initiative into a 90+ player nationwide tournament hosted at Rustam Bosimov International School.',
      'Zero schedule derailments across all eight elimination rounds.',
    ],
    tags: ['Operations', 'Community Building', 'Event Logistics', 'Leadership'],
    liveUrl: 'https://t.me/TheOpenBoard_com',
    liveLabel: 'OpenBoard Channel',
    accent: 'amber',
  },
]

export const REPO_SHOWCASE: RepoShowcase[] = [
  {
    id: 'burger-js',
    name: 'Burger_Js',
    tagline: 'Interactive Ordering & Calorie Calculator',
    description:
      'Dynamic food ordering interface powered by vanilla JavaScript—featuring live item quantity state, add-on toppings, instant calorie/price recalculation, and interactive receipt modal.',
    stack: ['JavaScript', 'CSS3', 'HTML5', 'DOM State'],
    demoUrl: 'https://shamsiddin7.github.io/Burger_Js/',
    repoUrl: 'https://github.com/Shamsiddin7/Burger_Js',
    year: '2025',
    visualTheme: 'burger',
  },
  {
    id: 'vue-cinema',
    name: 'Vue_Cinema',
    tagline: 'Responsive Streaming & Cinema UI',
    description:
      'High-contrast movie showcase and ticket booking web interface crafted with responsive flexbox/grid layouts, editorial poster cards, trailer sections, and multi-device breakpoints.',
    stack: ['HTML5', 'CSS3', 'Responsive Grid', 'UI Craft'],
    demoUrl: 'https://shamsiddin7.github.io/Vue_Cinema/',
    repoUrl: 'https://github.com/Shamsiddin7/Vue_Cinema',
    year: '2024',
    visualTheme: 'cinema',
  },
  {
    id: 'parallax',
    name: 'Parallax',
    tagline: 'Multi-Layer Scroll Depth Experience',
    description:
      'Smooth layered parallax scrolling showcase pairing scroll-driven coordinate transforms in JavaScript with visual depth composition and crisp viewport transitions.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Scroll Motion'],
    demoUrl: 'https://shamsiddin7.github.io/Parallax/',
    repoUrl: 'https://github.com/Shamsiddin7/Parallax',
    year: '2024',
    visualTheme: 'parallax',
  },
]

export const DOSSIER_ITEMS: DossierItem[] = [
  {
    id: 'work-itlive',
    category: 'work-tech',
    period: 'Jun 2026 – Aug 2026',
    title: 'Front-End Mentor, Web Developer & TA Intern',
    organization: 'IT Live Academy',
    location: 'Gulistan, Uzbekistan · Full-time (92 days)',
    badge: 'Work Experience',
    summary:
      'Taught HTML, CSS, and Python basics full-time to 50+ students across 3 cohorts while developing the official academy website and co-leading four 40+ attendee tech seminars.',
    highlights: [
      'Full-time (8 hrs/day, 5 days/week) instruction & curriculum support',
      'Built front-end UI and contributed to back-end logic of itliveacademy.uz',
      'Designed interactive coding quizzes and classroom challenges',
    ],
    tags: ['HTML/CSS', 'Python', 'Web Dev', 'Mentorship'],
  },
  {
    id: 'work-smarter',
    category: 'work-tech',
    period: 'Dec 2025 – May 2026',
    title: 'Remote Sales & Customer Support Representative',
    organization: 'SMARTER Outsourcing Contact Center',
    location: 'CIS Region · Part-time (182 days)',
    badge: 'Work Experience',
    summary:
      'Conducted high-volume inbound and outbound calls across the CIS region, managing CRM sales pipelines and consistently meeting or exceeding monthly conversion KPIs.',
    highlights: [
      'Managed end-to-end client profiles & pipelines inside CRM software',
      'Converted prospective leads via tailored product pitches across CIS',
      'Resolved complex customer inquiries with high retention discipline',
    ],
    tags: ['CRM Systems', 'B2C Sales', 'KPI Execution', 'Communication'],
  },
  {
    id: 'cert-ai-leaders',
    category: 'work-tech',
    period: 'April 2026',
    title: 'AI Prompt Engineering Certified Graduate',
    organization: 'Five Million AI Leaders Initiative (UAE–Uzbekistan Bilateral)',
    location: 'Ministry of Digital Technologies & Dubai Future Foundation',
    badge: 'International Credential',
    summary:
      'Completed the joint Uzbekistan–UAE bilateral AI Prompt Engineering program aligned with Uzbekistan’s AI Development Strategy through 2030.',
    highlights: [
      'Structured prompt architecture & iterative workflow optimization',
      'Applied AI systems across coding, seminars, and technical research',
    ],
    tags: ['Prompt Engineering', 'Applied AI', 'International'],
  },
  {
    id: 'cert-frontend',
    category: 'work-tech',
    period: 'May 2025 – Jan 2026',
    title: 'Front-End Web Development Diploma (160 Hours)',
    organization: 'IT Live Academy',
    location: 'Gulistan, Uzbekistan',
    badge: 'Professional Diploma',
    summary:
      'Completed an intensive 160-hour front-end training program covering HTML5, CSS3, responsive design, and JavaScript—leading directly to an invitation to join as Mentor & Developer.',
    highlights: [
      'Awarded official completion diploma on January 30, 2026',
      'Built and deployed multiple responsive interfaces and interactive JS apps',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', '160 Hours'],
  },
  {
    id: 'lead-ustoz-ai',
    category: 'leadership-debate',
    period: 'October 2026',
    title: '1st Place Winner & Best Team Captain',
    organization: 'Ustoz AI Regional Competition',
    location: 'Syrdarya Region · Provincial',
    badge: '1st Place + Captain',
    summary:
      'Led a 6-member team through architecture, rapid prototyping, and final pitching to defeat 4 competing squads (5 teams, 30 participants total) and win Best Team Captain.',
    highlights: [
      '1st Place overall out of 5 teams (30 total competitors)',
      'Individual Best Team Captain recognition for execution & delegation',
    ],
    tags: ['AI', 'Leadership', 'Pitching'],
  },
  {
    id: 'lead-rbis-debate',
    category: 'leadership-debate',
    period: 'December 2026',
    title: '1st Place Winner & Best Debater',
    organization: 'RBIS Constitution Day Debate',
    location: 'Rustam Bosimov International School',
    badge: '1st Place + Best Debater',
    summary:
      'Won 1st Place out of 6 competing teams (18 participants) as lead speaker of a 3-member squad and earned the individual Best Debater honor across all participants.',
    highlights: [
      'Top individual debater out of 18 speakers for structured rebuttals',
      'Directed motion strategy and evidence synthesis across timed rounds',
    ],
    tags: ['Public Speaking', 'Debate', 'Law & Policy'],
  },
  {
    id: 'lead-financopedia',
    category: 'leadership-debate',
    period: 'September 2026',
    title: '1st Place Winner — Financopedia National Business Debate',
    organization: 'Renessans Academic Camp',
    location: 'Uzbekistan · National',
    badge: 'National 1st Place',
    summary:
      'Competed as a core debater and researcher in a 20-member squad analyzing economic data and financial literacy arguments to defeat the opposing 20-member team (40 total).',
    highlights: [
      'Structured persuasive economic rebuttals under national camp finals',
      'Combined financial modeling with crisp courtroom-style argumentation',
    ],
    tags: ['Economics', 'Financial Literacy', 'National Debate'],
  },
  {
    id: 'lead-openboard',
    category: 'leadership-debate',
    period: 'December 2026',
    title: 'Co-Founder & Tournament Organizer',
    organization: 'National OpenBoard Chess Tournament 2',
    location: 'Rustam Bosimov International School · National',
    badge: 'Founder',
    summary:
      'Directed bracket operations, round scheduling, hospitality, and live Telegram coverage for 90+ nationwide chess competitors across 8 consecutive knockout rounds in one day.',
    highlights: [
      '90+ nationwide players · 8-round Olympiad knockout format',
      'Built live student chess community via t.me/TheOpenBoard_com',
    ],
    tags: ['Event Ops', 'Founding', 'Chess'],
  },
  {
    id: 'lead-vericase',
    category: 'leadership-debate',
    period: 'November 2026',
    title: 'Case Analyst & Active Participant — Vericase Business Case',
    organization: 'Youth-Our Future Foundation & Dantes Construction',
    location: 'Uzbekistan · National',
    badge: 'Business Case',
    summary:
      'Analyzed corporate and construction-sector strategic challenges—conducting market feasibility assessments, financial modeling, and risk evaluations for an industry judging panel.',
    highlights: [
      'Data-driven market-entry and operational growth recommendations',
      'Delivered executive case deck under strict tournament deadlines',
    ],
    tags: ['Strategy', 'Financial Modeling', 'Case Analysis'],
  },
  {
    id: 'lead-genz',
    category: 'leadership-debate',
    period: 'August 2026',
    title: 'Team Discussant & Networking Star Awardee',
    organization: 'GEN-Z Intellectual Picnic Youth Initiative',
    location: 'Uzbekistan · National',
    badge: 'Networking Star',
    summary:
      'Collaborated in national youth analytical problem-solving rounds and earned the Networking Star Award for standout communication and cross-team leadership.',
    highlights: [
      'Facilitated group dialogue and synthesized team strategies',
      'Recognized for high-trust interpersonal leadership',
    ],
    tags: ['Networking', 'Strategy', 'Youth Leadership'],
  },
  {
    id: 'acad-renessans',
    category: 'academics-honors',
    period: 'Nov 2025 & Sep 2026',
    title: "Selected National Scholar — President's Talented Children",
    organization: 'Renessans Academic Camp (Agency for Specialized Educational Institutions)',
    location: 'Uzbekistan · Top 5% Nationwide',
    badge: 'Top 1,500 / 30,000',
    summary:
      'Selected through a competitive national examination (~5% acceptance rate) for 60-hour intensive Cambridge-informed academic camps in Global Perspectives, Business, and Accounting.',
    highlights: [
      'Attended both 1st cycle (Nov 2025) and 2nd cycle (Sep 2026)',
      'English-medium analytical seminars taught by international faculty',
    ],
    tags: ['National Scholar', 'Cambridge Modules', 'Business & Accounting'],
  },
  {
    id: 'acad-rbis',
    category: 'academics-honors',
    period: 'Sep 2025 – Jun 2027',
    title: '100% Full-Ride Merit Scholarship Recipient',
    organization: 'Rustam Bosimov International School',
    location: 'Gulistan, Uzbekistan',
    badge: 'Full-Ride Merit',
    summary:
      'Awarded full 100% tuition coverage for top academic achievement and entrance assessment results. Predicted 5.0/5.0 across all five National Leaving Exam subjects.',
    highlights: [
      'Predicted 5/5 in Computer Science, Math, English, History & Native Literature',
      'IELTS Academic Overall 7.0 (CEFR C1 — Listening 8.0, Reading 7.0)',
    ],
    tags: ['Full-Ride Scholar', 'Predicted 5.0/5.0', 'IELTS 7.0 C1'],
  },
  {
    id: 'acad-camelot-stanford',
    category: 'academics-honors',
    period: 'Summer 2025 & Summer 2026',
    title: 'Advanced Mathematics Scholar & History/Humanities Scholar',
    organization: 'Camelot Learning Center & Stanford Learning Center',
    location: 'Gulistan, Uzbekistan',
    badge: 'Academic Intensive',
    summary:
      'Completed intensive extracurricular programs in Olympiad-level algebra/geometry (Camelot, 2026) and primary-source Central Asian & world history analysis (Stanford, 2025).',
    highlights: [
      'Non-routine proof-based math & Olympiad problem solving (2026)',
      'Primary-source historical evaluation & geopolitical essays (2025)',
    ],
    tags: ['Advanced Math', 'World History', 'Analytical Writing'],
  },
  {
    id: 'sport-swimming',
    category: 'service-sport',
    period: 'Jun 2019 – Jun 2025 (6 Years)',
    title: 'Team Captain, Assistant Group Leader & Competitive Swimmer',
    organization: 'Gulistan Youth Sports Complex',
    location: 'Syrdarya Region · Provincial',
    badge: 'Multi-Medalist',
    summary:
      'Completed 6 years of disciplined competitive swim training (2+ km/session across all four strokes), earning multiple regional gold, silver, and bronze medals.',
    highlights: [
      'Led team warm-ups, modeled stroke mechanics, and mentored junior lanes',
      'Built sustained multi-year physical endurance and competitive composure',
    ],
    tags: ['Swimming', 'Team Captain', '6-Year Discipline'],
  },
  {
    id: 'service-volunteering',
    category: 'service-sport',
    period: 'Oct – Nov 2026',
    title: 'National Exam & Youth Event Operations Volunteer',
    organization: 'Knowledge Assessment Agency · Ibrat Kids Debate · NextYouth23',
    location: 'Uzbekistan · National',
    badge: 'Civic Service',
    summary:
      'Supported logistics, security protocols, room scheduling, timekeeping, and participant outreach across three major national testing and youth education initiatives.',
    highlights: [
      'Knowledge & Skills Assessment Agency — National Native Language Exam logistics',
      'Ibrat Kids National Debate — round timing, ballots & judging support',
      'NextYouth23 (Founders Agency) — peer workshops & event operations',
    ],
    tags: ['Operations', 'Civic Impact', 'Event Logistics'],
  },
]

export const QUICK_FACTS = [
  { label: 'High School', value: 'RBIS (Class of 2027)' },
  { label: 'Scholarship', value: '100% Full-Ride Merit' },
  { label: 'Predicted Exam', value: '5.0 / 5.0 (All 5 Subjects)' },
  { label: 'English Level', value: 'IELTS 7.0 (CEFR C1 · OSR)' },
  { label: 'Location', value: 'Gulistan, Uzbekistan' },
]

export const LANGUAGES = [
  { name: 'Uzbek', level: 'Native' },
  { name: 'English', level: 'C1 · IELTS 7.0' },
  { name: 'Russian', level: 'Fluent' },
]

export const TECH_STACK = [
  'HTML5 / CSS3',
  'JavaScript',
  'React',
  'Python',
  'C++',
  'Tailwind CSS',
  'Prompt Engineering & AI',
  'Responsive UI',
  'Git & GitHub',
  'CRM Systems',
  'Notion',
]
