export interface ProofMedia {
  src: string
  caption: string
  type?: 'image' | 'video'
  poster?: string
  loop?: boolean
  group?: 'document' | 'faculty' | 'gallery'
  label?: string
  sublabel?: string
  objectPosition?: string
}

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
  proof?: ProofMedia[]
  verificationNote?: string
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
  previewImage: string
  previewVideo: string
  previewDomain: string
  walkthroughCaption: string
  walkthroughSteps: string[]
}

export type DossierCategory =
  | 'all'
  | 'work-tech'
  | 'leadership-debate'
  | 'academics-honors'
  | 'service-sport'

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
  proof?: ProofMedia[]
  verificationNote?: string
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
      'Proposed, organized, and co-led four campus-wide tech seminars (40+ attendees each) covering beginner developer tips, web programming study pathways, AI structure, and computer systems.',
      'Created interactive classroom quizzes, group challenges, and educational games to strengthen student retention and hands-on fluency.',
    ],
    impact: [
      'Live institutional web presence serving prospective students and parents across Syrdarya Region.',
      'Guided three full cohorts from zero prior coding experience to building responsive multi-section web interfaces.',
      'Earned formal Certificate of Internship & Director Letter of Recommendation from IT Live Academy.',
    ],
    tags: ['HTML5 / CSS3', 'JavaScript', 'Python', 'Web Architecture', 'Mentorship'],
    liveUrl: 'https://itliveacademy.uz/',
    liveLabel: 'Visit Live Website',
    proof: [
      {
        src: './proof/itlive-internship.jpg',
        caption:
          'Signed Certificate of Internship & Letter of Recommendation — IT Live Academy Director Abdulla Ergashev (Sep 2, 2026)',
      },
      {
        src: './proof/itlive-diploma.jpg',
        caption:
          '160-Hour Front-End Web Development Completion Certificate & Bilingual Official Diploma — IT Live Academy',
      },
    ],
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
      'Balancing full high school coursework alongside a commercial remote sales role at SMARTER (smter.ru) across the CIS market required disciplined time management, persuasive communication, and strict CRM accountability.',
    execution: [
      'Conducted high-volume inbound and outbound calls across the CIS region for SMARTER Outsourcing Contact Center (smter.ru), pitching products and converting prospective leads into closed sales.',
      'Maintained structured customer profiles, follow-up queues, and end-to-end sales pipelines inside CRM software.',
      'Resolved client inquiries and built customer rapport through clear communication and tailored product recommendations.',
    ],
    impact: [
      'Consistently met or exceeded monthly sales and support KPI targets across a 182-day tenure.',
      'Built practical commercial resilience, pipeline discipline, and cross-border client communication skills rare at the high school level.',
    ],
    tags: ['CRM Pipelines', 'B2C Sales', 'CIS Market', 'KPI Execution', 'Client Support'],
    liveUrl: 'https://smter.ru/',
    liveLabel: 'Company Website',
    proof: [
      {
        src: './proof/smarter-contact-center.jpg',
        caption:
          'SMARTER Outsourcing Contact Center (smter.ru) — CIS-region contact center platform and customer operations overview',
      },
    ],
    accent: 'violet',
  },
  {
    id: 'ustoz-ai',
    badge: '1st Place & Best Captain',
    period: 'October 18, 2026 · Regional',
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
    verificationNote:
      'Official Regional Competition Record (Syrdarya Region) · Verified in School Counselor & Academic Application Dossier',
    accent: 'emerald',
  },
  {
    id: 'openboard-chess',
    badge: 'Founder & Operations',
    period: 'December 21, 2026 · National',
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
      'Coordinated live match updates and community engagement via the official OpenBoard Telegram channel.',
    ],
    impact: [
      'Successfully scaled a school initiative into a 90+ player nationwide tournament hosted at Rustam Bosimov International School.',
      'Zero schedule derailments across all eight elimination rounds.',
    ],
    tags: ['Operations', 'Community Building', 'Event Logistics', 'Leadership'],
    liveUrl: 'https://t.me/TheOpenBoard_com',
    liveLabel: 'OpenBoard Channel',
    proof: [
      {
        src: './proof/openboard-chess.jpg',
        caption:
          'National OpenBoard Chess Tournament 2 (Dec 21, 2026) — Olympiad hall, player coffee break, winners podium & organizing team at RBIS',
      },
      {
        src: './proof/openboard-tournament.mp4',
        caption:
          'National OpenBoard Chess Tournament 2 — Event Highlight Video (Dec 21, 2026)',
        type: 'video',
      },
    ],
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
    previewImage: './previews/burger-js.png',
    previewVideo: './previews/burger-js-demo.webm',
    previewDomain: 'shamsiddin7.github.io/Burger_Js',
    walkthroughCaption:
      'Burger_Js Walkthrough — 0→100 LVL animation, dynamic item quantities, real-time calorie & price calculation, and itemized Delivery Receipt modal',
    walkthroughSteps: ['0→100 LVL Counter', 'Live Cart & kcal', 'Receipt Modal'],
  },
  {
    id: 'clerksy',
    name: 'clerksy',
    tagline: 'Responsive HR & People Ops Landing Page',
    description:
      'Interactive multi-section HR platform landing page built with semantic HTML5, modern CSS3 layout systems, and vanilla JavaScript interactivity across responsive breakpoints.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    demoUrl: 'https://shamsiddin7.github.io/clerksy/',
    repoUrl: 'https://github.com/Shamsiddin7/clerksy',
    year: '2026',
    previewImage: './previews/clerksy.png',
    previewVideo: './previews/clerksy-demo.webm',
    previewDomain: 'shamsiddin7.github.io/clerksy',
    walkthroughCaption:
      'Clerksy Walkthrough — Smooth section navigation, native Discovery Call modal, interactive team-size Plan Estimator, and validated booking flow',
    walkthroughSteps: ['Sticky Scroll Flow', 'Plan Estimator', 'Discovery Modal'],
  },
  {
    id: 'myteam',
    name: 'MyTeam',
    tagline: 'Multi-Page Responsive Agency Website',
    description:
      'Complete multi-page creative agency website built with semantic HTML5, modular CSS3 architecture, and JavaScript interactive states for clean navigation across desktop and mobile.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Multi-Page UI'],
    demoUrl: 'https://shamsiddin7.github.io/MyTeam/',
    repoUrl: 'https://github.com/Shamsiddin7/MyTeam',
    year: '2026',
    previewImage: './previews/myteam.png',
    previewVideo: './previews/myteam-demo.webm',
    previewDomain: 'shamsiddin7.github.io/MyTeam',
    walkthroughCaption:
      'MyTeam Walkthrough — Multi-page navigation (Home → About → Contact), expandable Director quote cards, and real-time contact form validation',
    walkthroughSteps: ['Home → About → Contact', 'Director Flip Cards', 'Validated Form'],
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
      'Built front-end UI and contributed to system-based back-end logic of itliveacademy.uz',
      'Designed interactive coding quizzes, group challenges, and classroom games',
    ],
    tags: ['HTML/CSS', 'Python', 'Web Dev', 'Mentorship'],
    proof: [
      {
        src: './proof/itlive-internship.jpg',
        caption:
          'Signed Certificate of Internship & Director Letter of Recommendation — IT Live Academy',
      },
    ],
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
      'Conducted high-volume inbound and outbound calls across the CIS region at SMARTER (smter.ru), managing CRM sales pipelines and consistently meeting or exceeding monthly conversion KPIs.',
    highlights: [
      'Managed end-to-end client profiles & pipelines inside CRM software',
      'Converted prospective leads via tailored product pitches across CIS',
      'Resolved complex customer inquiries with high retention discipline',
    ],
    tags: ['CRM Systems', 'B2C Sales', 'KPI Execution', 'Communication'],
    proof: [
      {
        src: './proof/smarter-contact-center.jpg',
        caption: 'SMARTER Outsourcing Contact Center (smter.ru) — CIS Operations Overview',
      },
    ],
  },
  {
    id: 'cert-ai-leaders',
    category: 'work-tech',
    period: 'April 15, 2026',
    title: 'AI Prompt Engineering Fellow / Certified Graduate',
    organization: 'Five Million AI Leaders Initiative (UAE–Uzbekistan Bilateral)',
    location: 'Ministry of Digital Technologies & Dubai Future Foundation',
    badge: 'International Credential',
    summary:
      'Completed the joint Uzbekistan–UAE bilateral AI Prompt Engineering program aligned with Uzbekistan’s AI Development Strategy through 2030.',
    highlights: [
      'Structured prompt architecture & iterative workflow optimization',
      'Applied AI systems across coding, tech seminars, and technical research',
    ],
    tags: ['Prompt Engineering', 'Applied AI', 'International'],
    proof: [
      {
        src: './proof/five-million-ai.jpg',
        caption:
          'Official Certificate of Completion (ID: 5MP 0997864) — Ministry of Digital Technologies of Uzbekistan & Dubai Future Foundation',
      },
    ],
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
      'Awarded official bilingual completion diploma (January 2026)',
      'Built and deployed 38 live web prototypes on GitHub Pages (2023–2025)',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', '160 Hours'],
    proof: [
      {
        src: './proof/itlive-diploma.jpg',
        caption:
          'IT Live Academy Completion Certificate & Official Bilingual Front-End Diploma (160 Hours)',
      },
    ],
  },
  {
    id: 'lead-rbis-debate',
    category: 'leadership-debate',
    period: 'December 10, 2026',
    title: '1st Place Winner & Best Debater',
    organization: 'RBIS Constitution Day Debate',
    location: 'Rustam Bosimov International School · Gulistan',
    badge: '1st Place + Best Debater',
    summary:
      'Led a three-member team to 1st Place out of 6 competing teams (18 participants) on the Constitution of Uzbekistan and earned the individual Best Debater honor.',
    highlights: [
      'Top individual debater among all 18 participants for structured rebuttals',
      'Directed motion strategy, evidence review, and team responses across elimination rounds',
    ],
    tags: ['Public Speaking', 'Debate', 'Law & Policy'],
    proof: [
      {
        src: './proof/rbis-debate.jpg',
        caption:
          '1st Place & Individual Best Debater Certificates + Debate Stage & Team Photos (Dec 10, 2026)',
      },
    ],
  },
  {
    id: 'lead-openboard',
    category: 'leadership-debate',
    period: 'December 21, 2026',
    title: 'Co-Founder & Tournament Organizer',
    organization: 'National OpenBoard Chess Tournament 2',
    location: 'Rustam Bosimov International School · National',
    badge: 'Founder',
    summary:
      'Co-founded and directed bracket operations, round scheduling, coffee stations, and between-round mini-games for 90+ nationwide competitors across 8 knockout rounds in one day.',
    highlights: [
      '90+ nationwide players · 8-round single-elimination Olympiad format',
      'Live tournament community & match coverage at t.me/TheOpenBoard_com',
    ],
    tags: ['Event Ops', 'Founding', 'Chess'],
    proof: [
      {
        src: './proof/openboard-chess.jpg',
        caption:
          'National OpenBoard Chess Tournament 2 — Tournament Hall, Coffee Break & Winners Photos (Dec 21, 2026)',
      },
      {
        src: './proof/openboard-tournament.mp4',
        caption:
          'National OpenBoard Chess Tournament 2 — Event Highlight Video (Dec 21, 2026)',
        type: 'video',
      },
    ],
  },
  {
    id: 'lead-ustoz-ai',
    category: 'leadership-debate',
    period: 'October 18, 2026',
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
    verificationNote: 'Syrdarya Regional Competition · Recorded in Official School Dossier & CV',
  },
  {
    id: 'lead-financopedia',
    category: 'leadership-debate',
    period: 'September 20, 2026',
    title: '1st Place Winner — Financopedia National Business Debate',
    organization: 'Renessans Academic Camp',
    location: 'Tashkent Region · National',
    badge: 'National 1st Place',
    summary:
      'Competed as a core debater and researcher in a 20-member squad analyzing economic data and financial literacy arguments to defeat the opposing 20-member team (40 total).',
    highlights: [
      'Structured persuasive economic rebuttals under national camp finals',
      'Combined financial modeling with crisp courtroom-style argumentation',
    ],
    tags: ['Economics', 'Financial Literacy', 'National Debate'],
    proof: [
      {
        src: './proof/financopedia-presentation.jpg',
        caption:
          'Financopedia National Business Debate (Sep 20, 2026) — Presenting our team solution and economic analysis on stage at Renessans Camp',
      },
      {
        src: './proof/financopedia-team.jpg',
        caption:
          'Financopedia National Business Debate — 1st Place winning 20-member squad on stage at Renessans Academic Camp',
      },
    ],
  },
  {
    id: 'lead-vericase',
    category: 'leadership-debate',
    period: 'November 15, 2026',
    title: 'Active Participant & Case Analyst — Vericase Business Case',
    organization: 'Youth-Our Future Foundation & Dantes Construction',
    location: 'Uzbekistan · National',
    badge: 'Business Case',
    summary:
      'Analyzed real-world corporate and construction-sector strategic challenges—conducting market feasibility assessments, financial modeling, and risk evaluations for an industry judging panel.',
    highlights: [
      'Formulated data-driven market-entry and operational growth recommendations',
      'Presented executive case deck under tight tournament deadlines',
    ],
    tags: ['Strategy', 'Financial Modeling', 'Case Analysis'],
    proof: [
      {
        src: './proof/vericase-certificate.jpg',
        caption:
          'Official Certificate of Participation — Vericase Business Case Competition (Nov 15, 2026)',
      },
    ],
  },
  {
    id: 'lead-genz',
    category: 'leadership-debate',
    period: 'August 30, 2026',
    title: 'Team Discussant & Networking Star Awardee',
    organization: 'GEN-Z Intellectual Picnic Youth Initiative',
    location: 'Uzbekistan · National',
    badge: 'Networking Star',
    summary:
      'Collaborated in national youth analytical problem-solving rounds and earned the Networking Star Award for standout communication and cross-team leadership.',
    highlights: [
      'Facilitated group dialogue and synthesized team strategies',
      'Recognized with both the Networking Star Award and Participation Certificate',
    ],
    tags: ['Networking', 'Strategy', 'Youth Leadership'],
    proof: [
      {
        src: './proof/genz-certificates.jpg',
        caption: 'Networking Star Award & Certificate of Participation — GEN-Z Intellectual Picnic',
      },
      {
        src: './proof/genz-photos.jpg',
        caption: 'GEN-Z Intellectual Picnic — Cohort & Team Event Photos (Aug 2026)',
      },
    ],
  },
  {
    id: 'acad-renessans',
    category: 'academics-honors',
    period: 'Nov 2025 & Sep 2026',
    title: "Selected National Scholar — President's Talented Children",
    organization: 'Renessans Academic Camp, Agency for Specialized Educational Institutions',
    location: 'Tashkent Region, Uzbekistan · Top 5% Nationwide',
    badge: 'Top 1,500 / 30,000',
    summary:
      'Selected via competitive national exam (August 2025; ~5% acceptance rate) for 60-hour intensive Cambridge-informed academic camps in Global Perspectives, Business, and Accounting.',
    highlights: [
      'Attended both 1st cycle (Nov 2025) and 2nd cycle (Sep 2026)',
      'English-medium seminars, analytical case studies & collaborative projects with international teachers',
    ],
    tags: ['National Scholar', 'Cambridge Modules', 'Business & Accounting'],
    proof: [
      {
        src: './proof/renessans-official-letter.jpg',
        caption:
          'Official Confirmation Letter (No. SS-20-216, Oct 27, 2026) — Agency for Specialized Educational Institutions under the Ministry of Education and Science of Uzbekistan',
        group: 'document',
        label: 'Official Confirmation Letter (HD)',
        sublabel: 'Agency for Specialized Educational Institutions · No. SS-20-216',
      },
      {
        src: './proof/renessans-teacher-accounting.jpg',
        caption: 'With Japan Dlamini — Accounting Teacher at Renessans Academic Camp',
        group: 'faculty',
        label: 'Japan Dlamini',
        sublabel: 'Accounting Teacher',
        objectPosition: '50% 15%',
      },
      {
        src: './proof/renessans-teacher-business.jpg',
        caption: "With Mokhir To'raboyev — Business Teacher at Renessans Academic Camp",
        group: 'faculty',
        label: "Mokhir To'raboyev",
        sublabel: 'Business Teacher',
        objectPosition: '50% 36%',
      },
      {
        src: './proof/renessans-teacher-gp.jpg',
        caption:
          'With Xaytimmatov Omonboy — Global Perspectives Teacher at Renessans Academic Camp',
        group: 'faculty',
        label: 'Xaytimmatov Omonboy',
        sublabel: 'Global Perspectives Teacher',
        objectPosition: '50% 55%',
      },
      {
        src: './proof/renessans-group-2.jpg',
        caption:
          '"President\'s Talented Children" Talent Stage — Renessans Academic Camp National Scholar Cohort',
        group: 'gallery',
      },
      {
        src: './proof/renessans-group-4.jpg',
        caption:
          'Renessans Academic Camp Cohort in the Mountains with Japan Dlamini (Accounting Teacher)',
        group: 'gallery',
      },
      {
        src: './proof/renessans-group-1.jpg',
        caption: 'Renessans Academic Camp Courtyard — Full Cohort Group Photo',
        group: 'gallery',
      },
      {
        src: './proof/renessans-group-5.jpg',
        caption: 'Renessans Academic Camp Main Hall — National Scholar Cohort',
        group: 'gallery',
      },
      {
        src: './proof/renessans-group-3.jpg',
        caption: 'Renessans Academic Camp — Classroom Seminar Cohort Photo',
        group: 'gallery',
      },
      {
        src: './proof/renessans-group-6.jpg',
        caption: 'Group 9 Aerial Formation ("9") — Renessans Academic Camp',
        group: 'gallery',
      },
      {
        src: './proof/renessans-group-7.jpg',
        caption:
          "Renessans Academic Camp Team Photo with Mokhir To'raboyev (Business Teacher)",
        group: 'gallery',
      },
    ],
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
      'IELTS Academic Overall Band 7.0 (CEFR C1, One Skill Retake · April 2026)',
    ],
    tags: ['Full-Ride Scholar', 'Predicted 5.0/5.0', 'IELTS 7.0 C1'],
    verificationNote: 'Rustam Bosimov International School · Verified by Official Transcript & Counselor Reference',
  },
  {
    id: 'acad-camelot',
    category: 'academics-honors',
    period: 'Jun 2026 – Aug 2026',
    title: 'Advanced Mathematics Scholar',
    organization: 'Camelot Learning Center',
    location: 'Gulistan, Uzbekistan',
    badge: 'Mathematics Intensive',
    summary:
      'Completed an intensive extracurricular mathematics program covering advanced algebra, Euclidean geometry, and Olympiad-level non-routine problem solving beyond the national curriculum.',
    highlights: [
      'Solved multi-step analytical and proof-based mathematical models',
      'Collaborated in weekly problem-solving seminars and timed mock assessments',
    ],
    tags: ['Advanced Algebra', 'Euclidean Geometry', 'Olympiad Math'],
    verificationNote: 'Camelot Learning Center · Extracurricular Academic Record',
  },
  {
    id: 'acad-stanford',
    category: 'academics-honors',
    period: 'Jun 2025 – Aug 2025',
    title: 'History & Humanities Scholar',
    organization: 'Stanford Learning Center',
    location: 'Gulistan, Uzbekistan',
    badge: 'Humanities Intensive',
    summary:
      'Completed intensive supplemental coursework in Central Asian and world history, examining major geopolitical shifts, primary sources, maps, and comparative timelines.',
    highlights: [
      'Built evidence-based arguments and comparative historical essays from primary sources',
      'Participated in seminar discussions and mock historical debates',
    ],
    tags: ['Central Asian History', 'World History', 'Primary Sources'],
    verificationNote: 'Stanford Learning Center · Extracurricular Academic Record',
  },
  {
    id: 'sport-swimming',
    category: 'service-sport',
    period: 'Jun 2019 – Jun 2025 (6 Years)',
    title: 'Team Captain, Assistant Group Leader & Competitive Swimmer',
    organization: 'Gulistan Youth Sports Complex',
    location: 'Gulistan, Uzbekistan · Provincial',
    badge: 'Multi-Medalist',
    summary:
      'Completed 6 years of disciplined competitive swim training (2+ km/session across all four strokes), earning multiple regional gold, silver, and bronze medals.',
    highlights: [
      'Led team warm-ups, modeled stroke mechanics, and mentored junior lane drills',
      'Built sustained multi-year physical endurance and competitive composure',
    ],
    tags: ['Swimming', 'Team Captain', '6-Year Discipline'],
    proof: [
      {
        src: './proof/swimming-medals.jpg',
        caption:
          'Regional & Youth Competitive Swimming Championships — Gold, Silver & Bronze Medals (2019–2025)',
      },
    ],
  },
  {
    id: 'service-assessment-agency',
    category: 'service-sport',
    period: 'October 24, 2026',
    title: 'Exam Logistics & Venue Volunteer',
    organization: 'Knowledge and Skills Assessment Agency (Uzbekistan)',
    location: 'Uzbekistan · National',
    badge: 'National Testing',
    summary:
      'Assisted state testing officials in preparing venue logistics, seating layouts, candidate signage, and exam-day security protocols for the National Native Language Certificate Exam.',
    highlights: [
      'Verified room readiness and security protocols for smooth test administration',
      'Collaborated with local coordinators under tight national exam deadlines',
    ],
    tags: ['Logistics', 'National Exam', 'Civic Service'],
    verificationNote: 'National Native Language Certificate Exam · Venue Operations Record',
  },
  {
    id: 'service-ibrat-debate',
    category: 'service-sport',
    period: 'October 31, 2026',
    title: 'Event Operations Active Volunteer',
    organization: 'Ibrat Kids National Debate Session',
    location: 'Uzbekistan · National',
    badge: 'Tournament Ops',
    summary:
      'Coordinated room schedules, round transitions, ballot collection, timekeeping, and score sheet verification for participating youth debate teams across competition stages.',
    highlights: [
      'Supported judging panels with punctual timekeeping and score verification',
      'Guided debaters between venues and resolved on-site scheduling bottlenecks',
    ],
    tags: ['Debate Ops', 'Timekeeping', 'Coordination'],
    verificationNote: 'Ibrat Kids National Debate Session · Official Volunteer Record',
  },
  {
    id: 'service-nextyouth23',
    category: 'service-sport',
    period: 'Oct – Nov 2026',
    title: 'Youth Initiative & Event Operations Volunteer',
    organization: 'NextYouth23 (Founders Agency)',
    location: 'Uzbekistan · National',
    badge: 'Youth Operations',
    summary:
      'Planned and executed peer-led educational workshops, led participant outreach and registration logistics, and coordinated on-site event operations for local youth.',
    highlights: [
      'Boosted student attendance through structured outreach and registration flows',
      'Coordinated speaker schedules and interactive group workshop sessions',
    ],
    tags: ['Workshops', 'Outreach', 'Event Operations'],
    verificationNote: 'NextYouth23 (Founders Agency) · Youth Initiative Record',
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
  'Responsive Web Design',
  'Git & GitHub',
  'CRM Systems',
  'Notion',
  'Google Workspace',
  'Microsoft Office',
]

export const ACADEMIC_INTERESTS = [
  'Human Connection to Technology',
  'Applied Artificial Intelligence',
  'Front-End Software Architecture',
  'System Analytics',
  'Competitive Swimming',
  'Geography',
  'Central Asian History',
]
