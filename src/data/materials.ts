export type MaterialCategory =
  | 'Spoken English'
  | 'Grammar'
  | 'Vocabulary'
  | 'Conversation'
  | 'Pronunciation'
  | 'Interview & Personality';

export interface StudyMaterial {
  id: number;
  title: string;
  category: MaterialCategory;
  format: string;
  level: string;
  description: string;
  practiceHighlights: string[];
  downloadFilename: string;
  downloadContent: string;
  externalResourceUrl?: string;
  externalResourceLabel?: string;
}

export const materialCategories: Array<'All' | MaterialCategory> = [
  'All',
  'Spoken English',
  'Grammar',
  'Vocabulary',
  'Conversation',
  'Pronunciation',
  'Interview & Personality',
];

export const studyMaterials: StudyMaterial[] = [
  {
    id: 1,
    title: 'Daily Spoken English Warm-Up Routine',
    category: 'Spoken English',
    format: 'Practice Sheet (Downloadable)',
    level: 'Beginner to Intermediate',
    description:
      'A 15-minute daily speaking checklist built to replace silent reading with active out-loud English expression.',
    practiceHighlights: [
      '5-minute morning self-narration prompts in present tense',
      '10 everyday sentence starters for natural responses',
      'Mirror speaking drill to reduce mid-sentence pauses',
    ],
    downloadFilename: 'rebel-daily-spoken-english-warmup.txt',
    downloadContent: `REBEL SPOKEN ENGLISH — DAILY SPEAKING WARM-UP ROUTINE
Tagline: Love Hindi, Speak English!

1. MORNING SELF-NARRATION (5 MINUTES)
Describe your morning routine aloud using clear, simple sentences:
- "I wake up early and plan my study tasks."
- "Today I want to practice speaking clearly without rushing."
- "First, I will revise five useful expressions."

2. EVERYDAY SENTENCE STARTERS
Practice completing each starter aloud with 3 different ideas:
- "In my opinion, ..."
- "What I appreciate most about this is ..."
- "Could you please explain how ..."
- "I used to hesitate when ..., but now I ..."

3. MIRROR CONFIDENCE DRILL (5 MINUTES)
Pick one everyday topic (your hometown, favorite book, or career goal).
Speak for 60 seconds without stopping to correct small slips. Focus on steady breathing, clear volume, and eye contact.

Note: For structured batch notes and complete course handouts, connect with REBEL Spoken English via WhatsApp.`,
  },
  {
    id: 2,
    title: 'Functional Tenses for Real Conversations',
    category: 'Grammar',
    format: 'Reference Guide (Downloadable)',
    level: 'Foundation',
    description:
      'A concise comparison of the core tenses used in 80% of daily English conversations, paired with natural spoken examples.',
    practiceHighlights: [
      'Simple Present vs. Present Continuous in daily life',
      'Past Simple vs. Present Perfect for experiences and interviews',
      'Future plans using "will" vs. "going to"',
    ],
    downloadFilename: 'rebel-functional-tenses-guide.txt',
    downloadContent: `REBEL SPOKEN ENGLISH — FUNCTIONAL TENSES FOR REAL CONVERSATIONS

1. SIMPLE PRESENT (Habits & Facts)
- "I practice spoken English every evening."
- "She communicates clearly during group discussions."

2. PRESENT CONTINUOUS (Actions Happening Now)
- "I am preparing for my upcoming interview."
- "We are discussing today's debate topic."

3. SIMPLE PAST (Completed Events at a Specific Time)
- "I attended the demo lecture yesterday."
- "He spoke confidently on stage last week."

4. PRESENT PERFECT (Life Experience & Recent Impact)
- "I have improved my vocabulary over the last few weeks."
- "Have you read the REBEL Communication Guide?"

5. FUTURE PLANS
- Planned intention: "I am going to join the next batch."
- Spontaneous decision: "I will practice ten new phrases tonight."

Practice Exercise: Write and speak 2 sentences of your own for each section above.`,
  },
  {
    id: 3,
    title: 'High-Utility Everyday Vocabulary & Connectors',
    category: 'Vocabulary',
    format: 'Practice Sheet (Downloadable)',
    level: 'All Levels',
    description:
      'Practical transition phrases and versatile daily vocabulary to help you connect thoughts smoothly without going blank.',
    practiceHighlights: [
      'Natural linking words to avoid awkward pauses',
      'Polite agreement and disagreement expressions',
      'Action verbs for academic and workplace conversations',
    ],
    downloadFilename: 'rebel-everyday-vocabulary-connectors.txt',
    downloadContent: `REBEL SPOKEN ENGLISH — HIGH-UTILITY VOCABULARY & CONNECTORS

A. SMOOTH CONVERSATION CONNECTORS
- Adding an idea: "Moreover," / "In addition to that," / "Another important point is..."
- Giving an example: "For instance," / "To illustrate this,"
- Contrasting politely: "On the other hand," / "At the same time,"
- Summarizing: "To sum up," / "In short,"

B. POLITE AGREEMENT & DISAGREEMENT (USEFUL IN GROUP DISCUSSIONS)
- "I completely agree with your point because..."
- "That is an interesting perspective; however, I also feel that..."
- "May I add one more thought to what you just said?"

C. PRACTICAL UPGRADES FOR DAILY WORDS
- Very important -> Essential / Crucial
- Very good -> Effective / Remarkable
- Think about -> Consider / Reflect on
- Tell clearly -> Explain / Clarify`,
  },
  {
    id: 4,
    title: 'Real-Life Conversation Scenarios & Role-Plays',
    category: 'Conversation',
    format: 'Dialogue Prompts (Downloadable)',
    level: 'Beginner to Intermediate',
    description:
      'Structured two-person dialogue prompts for introductions, college discussions, workplace meetings, and everyday requests.',
    practiceHighlights: [
      'Self-introduction blueprint for classrooms and networking',
      'Asking clarifying questions politely without hesitation',
      'Pair practice prompts for friends and study partners',
    ],
    downloadFilename: 'rebel-conversation-scenarios.txt',
    downloadContent: `REBEL SPOKEN ENGLISH — REAL-LIFE CONVERSATION SCENARIOS

SCENARIO 1: CONFIDENT SELF-INTRODUCTION
1. Greeting & Name: "Good morning everyone, my name is..."
2. Background: "I am currently pursuing / working in..."
3. Strengths & Interests: "I enjoy learning practical communication skills and..."
4. Goal: "My goal is to become a clear and confident speaker."

SCENARIO 2: ASKING FOR CLARIFICATION POLITELY
- "Could you please repeat that last part?"
- "Just to make sure I understood correctly, do you mean...?"
- "Could you share a quick example?"

SCENARIO 3: PARTNER PRACTICE PROMPTS
Practice 3 minutes each with a partner:
1. Discuss how English communication helps in career growth.
2. Explain a book or movie you enjoyed recently.
3. Ask and answer five follow-up questions without switching languages.`,
  },
  {
    id: 5,
    title: 'Pronunciation Clarity & Pacing Checklist',
    category: 'Pronunciation',
    format: 'Practice Sheet (Downloadable)',
    level: 'All Levels',
    description:
      'Practical articulation tips focused on clarity, steady speech tempo, and common pronunciation traps for Indian English speakers.',
    practiceHighlights: [
      'Clear syllable stress and natural pause placement',
      'Distinguishing commonly confused vowel and consonant sounds',
      'Reading-aloud technique for rhythm and breath control',
    ],
    downloadFilename: 'rebel-pronunciation-clarity-checklist.txt',
    downloadContent: `REBEL SPOKEN ENGLISH — PRONUNCIATION CLARITY & PACING CHECKLIST

1. CLARITY OVER SPEED
Speaking fast does not equal fluency. Aim for a calm, steady pace with clear endings on words.

2. PAUSING AT MEANINGFUL PHRASES
Instead of rushing a long sentence, pause naturally at commas and thought groups:
"Good communication / is not about big words / it is about clear ideas."

3. COMMON SOUND CHECKS
- Practice clear "v" vs. "w" contrast (vine / wine, vest / west)
- Practice clear "s" vs. "sh" contrast (sip / ship, seat / sheet)
- Notice silent letters in everyday words (honest, knowledge, listen, subtle)

4. DAILY 5-MINUTE READ-ALOUD
Read one editorial paragraph aloud daily. Record yourself on your phone once a week to hear your clarity improve.`,
  },
  {
    id: 6,
    title: 'Group Discussion & Interview Communication Starter',
    category: 'Interview & Personality',
    format: 'Preparation Guide (Downloadable)',
    level: 'Intermediate',
    description:
      'Essential preparation framework for campus placements, job interviews, parliamentary debates, and personality development.',
    practiceHighlights: [
      'Structuring answers using Point → Reason → Example',
      'Opening and concluding a Group Discussion professionally',
      'Posture, tone, and composed body language checklist',
    ],
    downloadFilename: 'rebel-gd-interview-starter.txt',
    downloadContent: `REBEL SPOKEN ENGLISH — GD & INTERVIEW COMMUNICATION STARTER

1. THE P-R-E ANSWER FRAMEWORK
Whenever asked an open-ended question, structure your answer in 3 parts:
- P (Point): State your clear main idea in one sentence.
- R (Reason): Explain why you hold that view.
- E (Example): Share a brief real-life or academic example.

2. GROUP DISCUSSION ETIQUETTE
- Maintain calm eye contact with the entire group, not just one person.
- Listen actively and acknowledge strong points made by others.
- Avoid interrupting aggressively; wait for a brief pause and enter clearly.

3. INTERVIEW COMPOSURE CHECKLIST
- Sit upright with relaxed shoulders.
- Pause 2 seconds before answering complex questions so your first sentence is clear.
- Close with a polite thank you and a thoughtful question if invited.`,
    externalResourceUrl:
      'https://www.youtube.com/results?search_query=REBEL+Spoken+English+interview+preparation',
    externalResourceLabel: 'Explore Related Demo Videos on YouTube',
  },
];
