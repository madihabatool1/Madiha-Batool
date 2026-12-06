import heroWorkspaceImg from '../assets/images/hero_madiha_workspace_1796564627767.jpg';
import thesisPsychologyImg from '../assets/images/project_thesis_psychology_1796564627919.jpg';
import urduTranslationImg from '../assets/images/project_urdu_translation_1796564629686.jpg';
import personalityBehaviorImg from '../assets/images/project_personality_behavior_1796564629512.jpg';
import ogdclStrategyImg from '../assets/images/project_ogdcl_strategy_1796564630240.jpg';

export interface RoleEntry {
  roleTitle: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  impactMetric: string;
}

export interface ExperiencePillar {
  id: 'operations' | 'teaching' | 'social';
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  psychologyEdge: string;
  capabilities: string[];
  roles: RoleEntry[];
}

export interface CaseStudy {
  id: string;
  index: string;
  pillarLabel: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  timeframe: string;
  outcomeHighlight: string;
  challenge: string;
  psychologicalApproach: string;
  execution: string[];
  outcomes: string[];
  tools: string[];
}

export interface SkillItem {
  name: string;
  context: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  level: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  focus: string;
}

export interface AwardItem {
  title: string;
  context: string;
}

export const PROFILE = {
  name: 'Madiha Batool',
  degree: 'BS Psychology Graduate',
  email: 'madiha.cat5@gmail.com',
  phone: '+92 349 2420733',
  phoneHref: 'tel:+923492420733',
  location: 'Islamabad, Pakistan · Available for Remote & On-Site Roles',
  cvPdfPath: '/assets/aistudio/Madiha_Batool-CV_-_1786695280__1__4afe6e4d.pdf',
  languages: ['Urdu', 'English', 'Punjabi'],
  interests: [
    'Social Work',
    'Team Leading',
    'Learning New Skills',
    'Art & Music',
    'Travelling',
  ],
  heroKicker: 'BS Psychology · Operations, Education & Digital Communication',
  heroHeadline: 'Bridging Psychology, Communication, and Operations.',
  heroSubheadline:
    'I am Madiha Batool, a BS Psychology graduate combining human-centered insight with hands-on leadership across Operational Management, Montessori & Primary Teaching, Admissions Advising, and Remote Social Media Management.',
  heroImage: heroWorkspaceImg,
  heroImageAlt:
    'Minimalist sunlit modern workspace with laptop, deep purple notebook, muted violet pen cup, and soft lavender stems',
  heroHighlights: [
    {
      value: 'BS Psychology',
      label: 'University of Science & Technology (CUST), 2019–2024',
    },
    {
      value: '12–20 Staff',
      label: 'Managed Daily Across Sales, Procurement & Logistics',
    },
    {
      value: '5+ Years',
      label: 'Combined Operations, Teaching, Clinical & Digital Experience',
    },
    {
      value: '3 Languages',
      label: 'Fluent Communication in Urdu, English & Punjabi',
    },
  ],
  about: {
    heading: 'Understanding people is the common thread behind every effective team, classroom, and campaign.',
    paragraphs: [
      'Graduating with a BS in Psychology (2019–2024) alongside a six-month clinical internship at Fauji Foundation Hospital gave me a grounded understanding of human behavior, active listening, and structured assessment. Whether conducting individual and group therapy sessions, guiding young Montessori learners, or advising parents remotely for a UK academy, my focus always begins with empathy and careful observation.',
      'Today, I bring that behavioral foundation directly into organizational efficiency and digital communication—managing 12 to 20 staff across daily operations at FAJ IT Solutions and building audience-focused social media presence for UK and Islamabad-based consultancies.',
    ],
    quote:
      'Careful listening builds trust; structured operations turn that trust into reliable daily execution.',
    lenses: [
      {
        title: 'Observation & Active Listening',
        description:
          'Clinical training at Fauji Foundation Hospital and academic research sharpened my ability to spot unspoken needs and keep teams aligned.',
      },
      {
        title: 'Structured People Leadership',
        description:
          'Coordinating 12–20 team members and reporting daily to the CEO requires clear priorities, calm problem-solving, and steady follow-through.',
      },
      {
        title: 'Audience & Learner Empathy',
        description:
          'From Grades 1–3 classrooms to international parent admissions and social channels, I adapt messaging to meet people where they are.',
      },
    ],
  },
};

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    id: 'operations',
    index: '01',
    shortLabel: 'Operations & People',
    title: 'Operations, Management & Admissions',
    subtitle: 'Team Leadership, Logistics, Parent Relations & Clinical Care',
    summary:
      'Keeping fast-moving teams, admissions pipelines, and client workflows organized through clear communication, daily reporting, and attentive people support.',
    psychologyEdge:
      'Applies behavioral insight and clinical assessment discipline to team coordination, stakeholder trust, and high-pressure problem solving.',
    capabilities: [
      'Cross-functional management of 12–20 staff across sales, procurement & logistics',
      'Direct executive coordination & daily reporting to the CEO',
      'End-to-end admissions advising, interviews & remote onboarding',
      'Clinical patient charting, individual/group therapy & progress monitoring',
    ],
    roles: [
      {
        roleTitle: 'Operational Manager',
        organization: 'FAJ IT Solutions',
        period: '2025 – Present',
        location: 'On-site',
        impactMetric: 'Managing 12–20 staff across sales, procurement & logistics',
        highlights: [
          'Oversee daily company operations spanning sales workflows, procurement, and logistics to ensure smooth service delivery.',
          'Manage and mentor a team of 12 to 20 staff members while coordinating closely with employees and customers.',
          'Partner directly with the CEO, providing structured daily operational reports and resolving bottlenecks proactively.',
        ],
      },
      {
        roleTitle: 'Admission Advisor & Parents Relationship Officer',
        organization: "Ali's Academy UK",
        period: '2023 – 2025',
        location: 'Remote',
        impactMetric: 'End-to-end UK admissions & parent onboarding coordination',
        highlights: [
          'Managed the full admissions lifecycle including prospective inquiries, application reviews, interview scheduling, and final enrollment.',
          'Served as the primary point of contact for parents, handling queries and structured follow-ups across email and online platforms.',
          'Coordinated remotely with academic and administrative teams to maintain accurate student records and smooth onboarding.',
        ],
      },
      {
        roleTitle: 'Psychology Internee',
        organization: 'Fauji Foundation Hospital',
        period: '2022 – 2023',
        location: '6-Month Clinical Internship',
        impactMetric: 'Individual & group therapy support plus weekly progress charting',
        highlights: [
          'Conducted individual and group therapy sessions to support patient mental health and emotional well-being.',
          'Monitored ward patients, assisted with prescribed medication schedules, and tracked daily behavioral progress.',
          'Created and maintained weekly progress charts to inform treatment plan adjustments alongside clinical staff.',
        ],
      },
    ],
  },
  {
    id: 'teaching',
    index: '02',
    shortLabel: 'Teaching & Education',
    title: 'Teaching & Educational Mentorship',
    subtitle: 'Montessori Facilitation, Primary Instruction & Community Learning',
    summary:
      'Building nurturing, child-centered learning spaces where foundational literacy, numeracy, and motor skills grow through structured activity.',
    psychologyEdge:
      'Draws on developmental psychology to tailor lesson pacing, encourage active participation, and nurture student confidence.',
    capabilities: [
      'Montessori child-centered & activity-based curriculum delivery',
      'Primary instruction in Mathematics, English & Urdu (Grades 1–3)',
      'Interactive lesson planning & fine motor skill development',
      'Community education & learning resource creation for orphanages',
    ],
    roles: [
      {
        roleTitle: 'Montessori Teacher',
        organization: 'Bahria Foundation School and College',
        period: '2024 – 2025',
        location: 'On-site',
        impactMetric: 'Activity-based Montessori instruction & developmental tracking',
        highlights: [
          'Taught Montessori classes centered on child-led exploration, activity-based curriculum, and fine motor skill development.',
          'Designed interactive daily lesson plans, managed classroom activities, and monitored individual student milestones.',
          'Cultivated a warm, inclusive classroom culture that supported early social and cognitive confidence.',
        ],
      },
      {
        roleTitle: 'Volunteer — VIS Program (Helping Hand Society)',
        organization: 'Capital University of Science & Technology (CUST)',
        period: 'Mar 2023 – Sep 2023',
        location: 'Community Initiative',
        impactMetric: 'Developed books & learning materials for orphanage children',
        highlights: [
          'Contributed to the Volunteers in Service (VIS) program in partnership with Helping Hand Society to support underprivileged children.',
          'Assisted in creating educational materials, including books and notebooks, tailored to children’s developmental needs.',
        ],
      },
      {
        roleTitle: 'Primary School Teacher (Grades 1–3)',
        organization: 'Furqan Junior Model School',
        period: '2020 – 2022',
        location: 'On-site (2 Years)',
        impactMetric: 'Taught Mathematics, Urdu & English across Grades 1–3',
        highlights: [
          'Delivered structured lessons across Mathematics, Urdu, and English for Grade 1 to Grade 3 students over two academic years.',
          'Planned interactive classroom exercises, assessed student comprehension, and provided encouraging individualized feedback.',
          'Fostered critical thinking and active classroom participation in a supportive learning environment.',
        ],
      },
    ],
  },
  {
    id: 'social',
    index: '03',
    shortLabel: 'Social Media & Digital',
    title: 'Social Media & Digital Platforms',
    subtitle: 'Content Strategy, Community Care & SEO-Informed Messaging',
    summary:
      'Managing multi-platform social channels for service-driven brands—turning complex visa and tax topics into clear, engaging content that sparks inquiries.',
    psychologyEdge:
      'Combines SEO & Digital Marketing training with audience psychology to build trust and responsive two-way engagement.',
    capabilities: [
      'Multi-platform account management (Facebook, Instagram, LinkedIn)',
      'Educational & service-focused content creation for UK & local markets',
      'Daily publishing calendars & proactive community management',
      'Client query handling that converts engagement into service inquiries',
    ],
    roles: [
      {
        roleTitle: 'Social Media Manager',
        organization: 'Allied Services (Visa Consultancy, Islamabad)',
        period: '2024 – 2025',
        location: 'Remote',
        impactMetric: 'Boosted online inquiries across Facebook, Instagram & LinkedIn',
        highlights: [
          'Managed official Facebook, Instagram, and LinkedIn accounts for an Islamabad-based visa consultancy firm.',
          'Created targeted educational content covering visa services, student visas, and timely immigration updates.',
          'Handled incoming client queries and active community management, increasing qualified online inquiries through consistent posting.',
        ],
      },
      {
        roleTitle: 'Social Media Handler',
        organization: 'Hays (UK-Based Tax Consultancy)',
        period: 'Feb 2023 – Sep 2024',
        location: 'Remote (UK)',
        impactMetric: '19+ months of daily UK digital channel management',
        highlights: [
          'Managed official social media accounts and crafted engaging, accessible posts for a UK-based tax consultancy.',
          'Executed daily posting schedules, responded to audience interactions, and promoted specialized tax services across platforms.',
        ],
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cust-thesis-rejection-sensitivity',
    index: '01',
    pillarLabel: 'BS Psychology Senior Thesis · CUST',
    title: 'Appearance-Based Rejection Sensitivity, Social Loneliness & Coping Strategies',
    summary:
      'Undergraduate thesis investigating how sensitivity to appearance-based social rejection relates to perceived loneliness and the coping strategies individuals rely on.',
    image: thesisPsychologyImg,
    imageAlt: 'Two sculptural ceramic vessels in deep purple and soft lavender beside an open sketchbook in soft daylight',
    timeframe: 'CUST · Senior Thesis',
    outcomeHighlight: 'BS Psychology Capstone Research',
    challenge:
      'Understanding why heightened concern over social evaluation around appearance often intensifies social withdrawal and emotional isolation among young adults.',
    psychologicalApproach:
      'Applied empirical psychological measurement to examine pathways linking appearance-based rejection sensitivity, social loneliness, and adaptive versus avoidant coping mechanisms.',
    execution: [
      'Reviewed peer-reviewed literature on rejection sensitivity, interpersonal loneliness, and emotion-focused vs. problem-focused coping.',
      'Administered validated psychological scales and structured participant data collection.',
      'Analyzed variable relationships to identify which coping patterns buffer against social loneliness.',
    ],
    outcomes: [
      'Completed full BS Psychology thesis demonstrating rigorous quantitative research design and academic writing.',
      'Generated actionable insights into empathy-led support, confidence building, and healthy coping interventions.',
      'Directly strengthens how I approach student mentorship, patient care, and empathetic communication.',
    ],
    tools: ['Psychological Assessment', 'Literature Synthesis', 'Quantitative Analysis', 'APA Reporting'],
  },
  {
    id: 'cust-urdu-disgust-scale',
    index: '02',
    pillarLabel: 'Group Research · CUST',
    title: 'Cross-Cultural Psychometrics: Translating the Disgust Scale into Urdu',
    summary:
      'Collaborative research initiative translating and culturally adapting the standardized Disgust Scale into Urdu to support reliable local psychological assessment.',
    image: urduTranslationImg,
    imageAlt: 'Translation studies and comparative linguistics volumes with stacked manuscripts, fountain pen, and lavender ribbon',
    timeframe: 'CUST · Group Research',
    outcomeHighlight: 'Urdu Psychometric Translation',
    challenge:
      'Psychological instruments developed in Western contexts frequently lose nuance or cultural relevance when administered directly without linguistic adaptation.',
    psychologicalApproach:
      'Focused on semantic equivalence, cultural sensitivity, and clear everyday Urdu phrasing so respondents interpret each item as originally intended.',
    execution: [
      'Collaborated within a research team to translate individual scale items from English into natural, accurate Urdu.',
      'Reviewed idiomatic nuances and cultural context across items to preserve construct validity.',
      'Standardized formatting and instructions for accessible administration among Urdu-speaking participants.',
    ],
    outcomes: [
      'Delivered a culturally grounded Urdu translation of the Disgust Scale for academic research use.',
      'Sharpened bilingual precision across English and Urdu—skills applied daily in teaching and parent advising.',
    ],
    tools: ['Bilingual Translation (English/Urdu)', 'Psychometric Adaptation', 'Team Collaboration'],
  },
  {
    id: 'cust-type-d-personality',
    index: '03',
    pillarLabel: 'Personality Research · CUST',
    title: 'Type D Personality: Characteristics, Implications & Behavioral Outcomes',
    summary:
      'Exploratory study examining Type D ("distressed") personality traits—negative affectivity and social inhibition—and their links to well-being and behavior.',
    image: personalityBehaviorImg,
    imageAlt: 'Translucent amethyst prism beside balanced matte blocks in three shades of purple on an off-white surface',
    timeframe: 'CUST · Behavioral Study',
    outcomeHighlight: 'Personality & Behavioral Analysis',
    challenge:
      'Individuals experiencing high negative affect alongside social inhibition often under-communicate stress in healthcare, academic, and workplace settings.',
    psychologicalApproach:
      'Examined the interplay between emotional suppression and interpersonal inhibition to understand how supportive environments can reduce behavioral strain.',
    execution: [
      'Investigated core dimensions of Type D personality across behavioral and psychological literature.',
      'Evaluated links between distressed personality traits, stress response, and social functioning.',
      'Synthesized findings into clear behavioral indicators useful for supportive communication.',
    ],
    outcomes: [
      'Built strong fluency in recognizing quiet disengagement and emotional strain in teams and classrooms.',
      'Reinforced my observant, non-judgmental approach to staff coordination and student support.',
    ],
    tools: ['Personality Assessment', 'Behavioral Synthesis', 'Academic Research'],
  },
  {
    id: 'cust-ogdcl-marketing-research',
    index: '04',
    pillarLabel: 'Applied Marketing Research · CUST',
    title: 'Organizational & Marketing Strategy Investigation at OGDCL',
    summary:
      'Applied marketing research project analyzing communication and strategic practices at Oil & Gas Development Company Limited (OGDCL) to identify improvement areas.',
    image: ogdclStrategyImg,
    imageAlt: 'Tablet displaying purple strategy and analytics charts beside a deep purple linen portfolio folder',
    timeframe: 'CUST · Applied Research',
    outcomeHighlight: 'Strategic Audit & Best-Practice Recommendations',
    challenge:
      'Large national enterprises must align public communication, stakeholder perception, and internal marketing practices with evolving modern standards.',
    psychologicalApproach:
      'Combined consumer and organizational psychology frameworks with structured marketing research to assess brand messaging clarity and stakeholder touchpoints.',
    execution: [
      'Investigated OGDCL’s existing marketing and corporate communication strategies.',
      'Benchmarked industry best practices to pinpoint communication gaps and operational opportunities.',
      'Compiled structured recommendations aimed at strengthening clarity and strategic alignment.',
    ],
    outcomes: [
      'Delivered an actionable strategic review bridging research methodology with practical business recommendations.',
      'Established the analytical foundation I now apply to social media campaigns and operations management.',
    ],
    tools: ['Marketing Research', 'Strategic Auditing', 'Stakeholder Analysis', 'Report Writing'],
  },
];

export const SOFT_SKILLS: SkillItem[] = [
  {
    name: 'Active Listening & Keen Observation',
    context: 'Honed through clinical psychology training, therapy sessions, and classroom guidance.',
  },
  {
    name: 'Team Management & Leadership',
    context: 'Leading 12–20 staff daily across sales, procurement, and logistics at FAJ IT Solutions.',
  },
  {
    name: 'Time Management & Prioritization',
    context: 'Focusing on relevant priorities across multi-role deadlines, CEO reporting, and remote teams.',
  },
  {
    name: 'Problem Solving & Adaptability',
    context: 'Navigating fast-paced hospital wards, Montessori classrooms, and international admissions.',
  },
  {
    name: 'Creative & Empathetic Communication',
    context: 'Connecting clearly with students, parents, clinical patients, and online audiences.',
  },
  {
    name: 'Multilingual Fluency (Urdu, English, Punjabi)',
    context: 'Communicating naturally across local teams, UK remote organizations, and academic settings.',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    name: 'Daily Operations & Logistics Coordination',
    context: 'Sales operations, procurement tracking, staff coordination, and executive reporting.',
  },
  {
    name: 'SEO & Digital Marketing (Certified)',
    context: 'Search-informed content planning, audience targeting, and organic inquiry growth.',
  },
  {
    name: 'Social Media Management (FB, IG, LinkedIn)',
    context: 'Daily posting, visa/tax educational content, and responsive community management.',
  },
  {
    name: 'Admissions & CRM Record Keeping',
    context: 'Inquiry pipelines, interview scheduling, parent onboarding, and remote team sync.',
  },
  {
    name: 'Curriculum & Classroom Facilitation',
    context: 'Montessori activity planning, Grades 1–3 Math/Urdu/English instruction, and student progress tracking.',
  },
  {
    name: 'Basic Computer Proficiency & Clinical Charting',
    context: 'Certified computer skills, weekly patient progress charts, and structured documentation.',
  },
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    degree: 'BS Psychology',
    institution: 'Capital University of Science & Technology (CUST)',
    period: '2019 – 2024',
    level: 'Undergraduate Degree',
  },
  {
    degree: 'FA (Intermediate)',
    institution: 'Islamabad Model College, Humak',
    period: '2017 – 2019',
    level: 'Higher Secondary',
  },
  {
    degree: 'Matriculation (Matric)',
    institution: 'Furqan Junior Model School',
    period: '2015 – 2017',
    level: 'Secondary School',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Certificate of SEO and Digital Marketing',
    issuer: 'Professional Certification',
    year: 'Completed',
    focus: 'Search optimization, digital campaign planning, and social media audience growth.',
  },
  {
    title: 'Certificate of Basic Computer Course',
    issuer: 'Technical Training',
    year: 'Completed',
    focus: 'Office productivity tools, structured documentation, and digital workplace fluency.',
  },
  {
    title: 'Clinical Psychology Internship (6 Months)',
    issuer: 'Fauji Foundation Hospital',
    year: '2022 – 2023',
    focus: 'Individual & group therapy facilitation, ward monitoring, and weekly patient charting.',
  },
];

export const AWARDS: AwardItem[] = [
  {
    title: '2nd Position — Tablo Intercollegiate Competitions',
    context: 'Islamabad Model College for Girls (IMCG), Humak, Islamabad',
  },
  {
    title: '3rd Position — Tablo Competition on Iqbal Day',
    context: 'F-7/4, Islamabad',
  },
];
