export interface CourseStructureModule {
  phase: string;
  title: string;
  topics: string[];
}

export interface CourseDemoReference {
  title: string;
  focus: string;
  format: string;
}

export interface Course {
  id: number;
  slug: string;
  category: 'Spoken English' | 'REBEL Fly';
  title: string;
  shortTagline: string;
  description: string;
  overview: string;
  level: string;
  duration: string;
  durationNote: string;
  feeReference: {
    oneTime: string;
    installment: string;
    verificationNote: string;
  };
  syllabusStatusNote: string;
  objectives: string[];
  targetAudience: string[];
  outcomes: string[];
  topicsCovered: string[];
  methodology: string[];
  structure: CourseStructureModule[];
  demoLectures: CourseDemoReference[];
  accentColor: string;
}

export const courses: Course[] = [
  {
    id: 1,
    slug: 'rebel-spoken-english',
    category: 'Spoken English',
    title: 'REBEL Spoken English',
    shortTagline: 'Flagship Communication & Fluency Program',
    description:
      'A structured program designed to build confident spoken English, functional grammar, daily vocabulary, clear pronunciation, and hesitation-free conversation.',
    overview:
      'REBEL Spoken English is our core course for learners who understand basic ideas in Hindi and want to express themselves naturally and accurately in English. Sessions balance foundational grammar with practical daily speaking, group discussions, and stage activities.',
    level: 'Beginner to Intermediate',
    duration: '5 Months (Brochure Reference)',
    durationNote: 'Exact batch schedule and current duration are confirmed at the time of admission enquiry.',
    feeReference: {
      oneTime: '₹7,000 (One-Time Reference)',
      installment: '₹8,000 (Two-Instalment Reference)',
      verificationNote:
        'Fee figures are shown from institute brochure references and must be confirmed with the admissions desk on WhatsApp before enrolling.',
    },
    syllabusStatusNote:
      'Core focus areas reflect our institute curriculum; batch-wise detailed syllabus handouts are confirmed by the institute.',
    objectives: [
      'Remove fear and hesitation when speaking English in public or academic settings.',
      'Build practical mastery over essential sentence structures and functional grammar.',
      'Expand everyday conversational vocabulary and idiomatic clarity.',
      'Develop clear pronunciation, confident posture, and active listening habits.',
    ],
    targetAudience: [
      'School and college students building fluent spoken English',
      'Hindi-medium learners transitioning to confident English speaking',
      'Beginners starting from core sentence formation',
      'Job seekers preparing for group discussions and personal interviews',
    ],
    outcomes: [
      'Speak clearly in everyday conversations and classroom interactions',
      'Form grammatically sound sentences without translating word-by-word',
      'Participate confidently in group discussions and parliamentary debates',
      'Present ideas effectively during interviews and stage activities',
    ],
    topicsCovered: [
      'Everyday Spoken English & Situational Dialogues',
      'Functional Grammar & Tense Usage in Conversation',
      'High-Frequency Vocabulary & Natural Phrases',
      'Pronunciation Clarity & Voice Modulation',
      'Group Discussion & Parliamentary Debate Practice',
      'Hesitation Removal & Personality Development',
    ],
    methodology: [
      'Interactive instructor-led sessions with active student participation',
      'Step-by-step transition from Hindi comprehension to direct English expression',
      'Classroom activities, stage speaking, and structured peer conversations',
      'Regular revision drills and personalized feedback on speaking clarity',
    ],
    structure: [
      {
        phase: 'Phase 01',
        title: 'Foundation & Sentence Architecture',
        topics: [
          'Breaking hesitation and speaking from day one',
          'Core tenses and everyday sentence patterns',
          'Essential daily vocabulary building',
        ],
      },
      {
        phase: 'Phase 02',
        title: 'Active Conversation & Pronunciation',
        topics: [
          'Real-world situational dialogues and Q&A',
          'Pronunciation clarity and natural rhythm',
          'Pair work and structured speaking practice',
        ],
      },
      {
        phase: 'Phase 03',
        title: 'Fluency, Debate & Personality Readiness',
        topics: [
          'Group discussions and parliamentary debates',
          'Stage presentations and outdoor speaking activities',
          'Interview readiness and communication etiquette',
        ],
      },
    ],
    demoLectures: [
      {
        title: 'How to Think Directly in English Without Translation',
        focus: 'Foundational mindset & practical sentence building',
        format: 'Demo Lecture / YouTube Session',
      },
      {
        title: 'Overcoming Stage Fear & Speaking Hesitation',
        focus: 'Practical classroom techniques used at REBEL Spoken English',
        format: 'Demo Lecture / Classroom Preview',
      },
    ],
    accentColor: '#102D91',
  },
  {
    id: 2,
    slug: 'rebel-fly',
    category: 'REBEL Fly',
    title: 'REBEL Fly',
    shortTagline: 'Specialized Communication & Confidence Track',
    description:
      'A dedicated REBEL Spoken English track focused on accelerated communication polish, personality growth, expressive speaking, and career-ready confidence.',
    overview:
      'REBEL Fly is our second flagship course category identified for learners seeking structured spoken communication, personality refinement, and expressive confidence. Because the final track positioning and batch syllabus are confirmed directly by the institute, prospective students are encouraged to enquire on WhatsApp for the latest curriculum details.',
    level: 'Confirm Eligibility with Institute',
    duration: 'Duration Confirmed on Enquiry',
    durationNote: 'Current batch duration and schedule for REBEL Fly are provided directly by the REBEL admissions desk.',
    feeReference: {
      oneTime: 'Confirm on WhatsApp Enquiry',
      installment: 'Flexible options confirmed per batch',
      verificationNote:
        'REBEL Fly fee structure, positioning, and detailed syllabus are subject to direct confirmation from the institute.',
    },
    syllabusStatusNote:
      'Detailed REBEL Fly syllabus and track positioning are pending official client confirmation; enquire via WhatsApp for the active batch brochure.',
    objectives: [
      'Elevate conversational fluency for academic, social, and professional settings.',
      'Strengthen personality development, body language, and soft skills.',
      'Practice structured public speaking, debates, and interview responses.',
      'Build independent speaking confidence across unfamiliar topics.',
    ],
    targetAudience: [
      'Students seeking focused personality and communication refinement',
      'Interview candidates preparing for competitive selection rounds',
      'Learners advancing beyond basic spoken English fundamentals',
      'Visitors seeking details on the REBEL Fly specialized track',
    ],
    outcomes: [
      'Articulate viewpoints clearly in interviews and group discussions',
      'Demonstrate stronger stage presence and professional soft skills',
      'Respond naturally to spontaneous conversational prompts',
      'Apply structured communication habits in daily and career life',
    ],
    topicsCovered: [
      'Advanced Conversational Practice & Fluency Drills',
      'Personality Development & Soft Skills Essentials',
      'Interview Communication & Self-Introduction Mastery',
      'Public Speaking, Debates & Structured Presentations',
      'Situational Vocabulary & Expressive Sentence Framing',
    ],
    methodology: [
      'Focused interactive workshops and guided speaking assessments',
      'Practical discussion rounds and parliamentary-style debates',
      'Personalized communication feedback and confidence-building exercises',
      'Integration with REBEL learning materials and authored guides',
    ],
    structure: [
      {
        phase: 'Stage 01',
        title: 'Communication Assessment & Core Alignment',
        topics: [
          'Identifying speaking bottlenecks and fluency goals',
          'Refining sentence clarity and natural phrasing',
        ],
      },
      {
        phase: 'Stage 02',
        title: 'Expressive Speaking & Soft Skills',
        topics: [
          'Body language, tone, and confident delivery',
          'Structured group discussions and critical speaking',
        ],
      },
      {
        phase: 'Stage 03',
        title: 'Performance, Interviews & Real-World Practice',
        topics: [
          'Mock interview communication practice',
          'Public presentation and hesitation-free delivery',
        ],
      },
    ],
    demoLectures: [
      {
        title: 'From Blank Mind to Confident Spoken Sentences',
        focus: 'Structuring thoughts rapidly during conversations & interviews',
        format: 'Demo Lecture / YouTube Preview',
      },
      {
        title: 'Personality & Soft Skills for English Communicators',
        focus: 'Combining fluent language with composed presentation',
        format: 'Demo Lecture / Orientation Overview',
      },
    ],
    accentColor: '#650080',
  },
];
