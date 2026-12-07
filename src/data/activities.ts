export interface LearningActivity {
  id: number;
  number: string;
  title: string;
  category: 'Classroom' | 'Stage & Debate' | 'Experiential' | 'Recognition';
  description: string;
  outcome: string;
}

export const activities: LearningActivity[] = [
  {
    id: 1,
    number: '01',
    title: 'Classroom Activities',
    category: 'Classroom',
    description:
      'Interactive speaking drills, role-plays, and collaborative exercises conducted inside the classroom to make daily practice natural.',
    outcome: 'Consistent everyday speaking fluency',
  },
  {
    id: 2,
    number: '02',
    title: 'Personality Development',
    category: 'Stage & Debate',
    description:
      'Dedicated grooming sessions covering posture, eye contact, vocal clarity, etiquette, and professional self-presentation.',
    outcome: 'Confident academic and interview presence',
  },
  {
    id: 3,
    number: '03',
    title: 'Parliamentary Debate',
    category: 'Stage & Debate',
    description:
      'Structured parliamentary-style debate formats that challenge students to think critically, counter arguments politely, and speak persuasively.',
    outcome: 'Sharp reasoning and persuasive delivery',
  },
  {
    id: 4,
    number: '04',
    title: 'Group Discussion',
    category: 'Classroom',
    description:
      'Moderated topic discussions that train learners to initiate points, listen respectfully, and contribute clearly in competitive GD rounds.',
    outcome: 'Interview and campus placement readiness',
  },
  {
    id: 5,
    number: '05',
    title: 'Outdoor Classes',
    category: 'Experiential',
    description:
      'Open-environment interactive speaking sessions that break classroom monotony and encourage spontaneous English conversation.',
    outcome: 'Natural speaking comfort in real settings',
  },
  {
    id: 6,
    number: '06',
    title: 'Tours and Trips',
    category: 'Experiential',
    description:
      'Educational excursions and group trips designed to foster peer bonding, real-world communication, and team confidence.',
    outcome: 'Social fluency and collaborative confidence',
  },
  {
    id: 7,
    number: '07',
    title: 'Hesitation Removal Programs',
    category: 'Stage & Debate',
    description:
      'Supportive step-by-step speaking exercises specifically built for shy or beginner learners to overcome stage fright and fear of mistakes.',
    outcome: 'Freedom from speaking anxiety',
  },
  {
    id: 8,
    number: '08',
    title: 'Awards and Certificates',
    category: 'Recognition',
    description:
      'Recognition ceremonies celebrating consistent effort, debate performance, and course milestones to motivate learners.',
    outcome: 'Visible milestones and sustained motivation',
  },
];
