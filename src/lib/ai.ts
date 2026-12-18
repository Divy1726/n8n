import type { CareerSuggestion } from '@/types';

export const aiSkillOptions = [
  'HTML/CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'C++',
  'C#',
  'Go',
  'Rust',
  'Ruby',
  'PHP',
  'SQL',
  'NoSQL',
  'AWS/Cloud',
  'UI/UX Design',
  'Machine Learning',
  'Complete Beginner',
] as const;

export const careerInterestOptions = [
  'Frontend Development',
  'Backend Development',
  'Full Stack Development',
  'Machine Learning',
  'Cloud Engineering',
  'Cyber Security',
  'UI/UX Design',
  'Data Analytics',
] as const;

export const experienceLevelOptions = [
  'Beginner (0-1 yrs)',
  'Intermediate (1-3 yrs)',
  'Advanced (3+ yrs)',
] as const;

export const targetCareerPathOptions = [
  'Machine Learning',
  'Frontend Development',
  'Backend System Design',
  'Cyber Security',
  'Cloud Engineering',
  'Data Analytics',
] as const;

export const interviewRoleOptions = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Machine Learning Engineer',
  'Cyber Security Analyst',
  'Cloud Engineer',
] as const;

export const interviewDifficultyOptions = [
  'Easy',
  'Medium',
  'Hard',
] as const;

export const interviewModalityOptions = [
  'Technical',
  'Behavioral',
  'Mixed',
] as const;

type ExperienceLevel = (typeof experienceLevelOptions)[number];
type InterestArea = (typeof careerInterestOptions)[number];
type TargetCareerPath = (typeof targetCareerPathOptions)[number];

type CareerBlueprint = {
  title: string;
  summary: string;
  keywords: string[];
  recommendedSkills: string[];
  nextSteps: string[];
  roles: string[];
  targetInterest: InterestArea[];
};

const blueprints: CareerBlueprint[] = [
  {
    title: 'Frontend Product Engineer',
    summary: 'A strong fit for learners who enjoy polished interfaces, component systems, and product-minded development.',
    keywords: ['html/css', 'javascript', 'typescript', 'react', 'ui/ux design'],
    recommendedSkills: ['React', 'TypeScript', 'Design Systems', 'Accessibility'],
    nextSteps: ['Build a responsive UI case study', 'Practice reusable component architecture', 'Ship a portfolio project with API integration'],
    roles: ['Frontend Developer', 'UI Engineer', 'Product Engineer'],
    targetInterest: ['Frontend Development', 'Full Stack Development', 'UI/UX Design'],
  },
  {
    title: 'Backend & Cloud Systems Engineer',
    summary: 'Best for students leaning toward APIs, databases, infrastructure, and scalable service design.',
    keywords: ['node.js', 'java', 'go', 'sql', 'nosql', 'aws/cloud'],
    recommendedSkills: ['Node.js', 'Databases', 'System Design', 'Cloud Deployment'],
    nextSteps: ['Build a production-ready API', 'Learn authentication and caching', 'Deploy a cloud-hosted backend service'],
    roles: ['Backend Developer', 'Platform Engineer', 'Cloud Engineer'],
    targetInterest: ['Backend Development', 'Full Stack Development', 'Cloud Engineering'],
  },
  {
    title: 'AI / Machine Learning Specialist',
    summary: 'Ideal for profiles with analytical thinking, Python foundations, and interest in intelligent systems.',
    keywords: ['python', 'machine learning', 'sql', 'aws/cloud'],
    recommendedSkills: ['Python', 'Machine Learning', 'Model Evaluation', 'Data Visualization'],
    nextSteps: ['Create an ML mini project', 'Learn feature engineering basics', 'Practice communicating predictions with dashboards'],
    roles: ['ML Engineer', 'Data Scientist', 'AI Analyst'],
    targetInterest: ['Machine Learning', 'Data Analytics'],
  },
  {
    title: 'Cyber Security Analyst',
    summary: 'A good direction for students interested in defense, systems hardening, risk analysis, and secure operations.',
    keywords: ['python', 'sql', 'aws/cloud', 'go'],
    recommendedSkills: ['Network Security', 'Linux', 'Threat Analysis', 'Cloud Security'],
    nextSteps: ['Learn core security principles', 'Set up a safe lab environment', 'Practice incident-response scenarios'],
    roles: ['Security Analyst', 'SOC Engineer', 'Cloud Security Associate'],
    targetInterest: ['Cyber Security', 'Cloud Engineering'],
  },
];

export function getCareerSuggestion(input: string): CareerSuggestion {
  const normalized = input.toLowerCase();
  const matched = blueprints
    .map((blueprint) => ({
      blueprint,
      score: blueprint.keywords.filter((keyword) => normalized.includes(keyword)).length,
    }))
    .sort((a, b) => b.score - a.score)[0];

  const blueprint = matched && matched.score > 0 ? matched.blueprint : blueprints[0];
  const confidence = matched && matched.score > 0 ? Math.min(96, 68 + matched.score * 9) : 78;

  return {
    title: blueprint.title,
    summary: blueprint.summary,
    confidence,
    recommendedSkills: blueprint.recommendedSkills,
    nextSteps: blueprint.nextSteps,
  };
}

export function getCareerMapping(input: {
  skills: string[];
  interest: string;
  experience: string;
}) {
  const combined = `${input.skills.join(' ')} ${input.interest} ${input.experience}`;
  const base = getCareerSuggestion(combined);
  const blueprint =
    blueprints.find((item) => item.title === base.title) ??
    blueprints.find((item) => item.targetInterest.includes(input.interest as InterestArea)) ??
    blueprints[0];

  const experienceBoost =
    input.experience === 'Advanced (3+ yrs)' ? 8 : input.experience === 'Intermediate (1-3 yrs)' ? 4 : 0;

  return {
    ...base,
    confidence: Math.min(98, base.confidence + experienceBoost),
    roles: blueprint.roles,
    roadmap: [
      `${input.experience || 'Beginner'} foundation sprint`,
      `Portfolio project in ${input.interest || blueprint.targetInterest[0]}`,
      'Mock interviews and placement preparation',
    ],
    strengths: input.skills.slice(0, 4),
    certifications: blueprint.recommendedSkills.slice(0, 3).map((skill) => `${skill} Practitioner Track`),
  };
}

export function getSkillPrediction(skills: string[]) {
  const normalized = skills.map((skill) => skill.trim().toLowerCase()).filter(Boolean);
  const suggestion = getCareerSuggestion(normalized.join(' '));

  return {
    path: suggestion.title,
    readiness: Math.min(97, 45 + normalized.length * 9),
    missingSkills: suggestion.recommendedSkills.filter(
      (skill) => !normalized.some((item) => item.includes(skill.toLowerCase()))
    ),
    focusAreas: suggestion.nextSteps,
  };
}

export function getSkillForecast(input: {
  skills: string[];
  targetPath: string;
}) {
  const normalizedSkills = input.skills.map((skill) => skill.trim()).filter(Boolean);
  const joined = `${normalizedSkills.join(' ')} ${input.targetPath}`;
  const suggestion = getCareerSuggestion(joined);

  const demandScore = Math.min(98, 58 + normalizedSkills.length * 6 + (input.targetPath ? 8 : 0));
  const marketDemand = demandScore > 85 ? 'Very High' : demandScore > 72 ? 'High' : 'Growing';
  const targetPath = input.targetPath || suggestion.title;

  return {
    path: targetPath,
    readiness: Math.min(96, 40 + normalizedSkills.length * 8),
    demandScore,
    marketDemand,
    missingSkills: suggestion.recommendedSkills.filter(
      (skill) => !normalizedSkills.some((item) => item.toLowerCase() === skill.toLowerCase())
    ),
    recommendedRoles:
      targetPath === 'Machine Learning'
        ? ['ML Engineer', 'Data Analyst', 'AI Associate']
        : targetPath === 'Cyber Security'
          ? ['Security Analyst', 'SOC Associate', 'Cloud Security Trainee']
          : targetPath === 'Backend System Design'
            ? ['Backend Engineer', 'API Developer', 'Systems Associate']
            : targetPath === 'Cloud Engineering'
              ? ['Cloud Engineer', 'DevOps Associate', 'Infrastructure Analyst']
              : ['Frontend Developer', 'UI Engineer', 'Junior Product Engineer'],
    salaryRange:
      targetPath === 'Machine Learning'
        ? '6-18 LPA'
        : targetPath === 'Cyber Security'
          ? '5-14 LPA'
          : targetPath === 'Backend System Design'
            ? '6-16 LPA'
            : '5-15 LPA',
    learningTimeline: normalizedSkills.length > 4 ? '3-5 months to become interview-ready' : '5-8 months to become interview-ready',
    focusAreas: suggestion.nextSteps,
  };
}

export const mockInterviewQuestions = [
  'Tell me about yourself and why this program fits your career goal.',
  'Describe a project where you solved a difficult technical problem.',
  'How do you learn a new tool or concept when you feel stuck?',
  'What kind of role do you want after completing this learning path?',
  'Why should a counselor believe you will stay consistent through the program?',
];

const interviewQuestionBank = {
  Easy: {
    common: [
      'Tell me about yourself.',
      'Why do you want this role?',
      'What project are you most proud of so far?',
    ],
    technical: {
      'Frontend Developer': [
        'What is the difference between HTML, CSS, and JavaScript?',
        'How does React help when building user interfaces?',
        'What is a component and why is it useful?',
      ],
      'Backend Developer': [
        'What does an API do?',
        'Why do backend systems use databases?',
        'What is the difference between frontend and backend?',
      ],
      'Full Stack Developer': [
        'What part of a web app runs in the browser?',
        'How would data move from a form to a database?',
        'Why is it useful to understand both frontend and backend?',
      ],
      'Machine Learning Engineer': [
        'What is a dataset?',
        'What is the difference between training and testing data?',
        'Why is Python popular in machine learning?',
      ],
      'Cyber Security Analyst': [
        'What is a cyber attack?',
        'Why are strong passwords important?',
        'What does two-factor authentication do?',
      ],
      'Cloud Engineer': [
        'What does cloud computing mean?',
        'Why do teams use cloud platforms instead of one local machine?',
        'What is a server?',
      ],
    },
  },
  Medium: {
    common: [
      'Walk me through a time you solved a problem under pressure.',
      'How do you structure your learning plan for a new technology?',
    ],
    technical: {
      'Frontend Developer': [
        'How would you optimize a slow React page?',
        'What is state management and when do you need it?',
        'How do you make a UI accessible?',
      ],
      'Backend Developer': [
        'How would you design a REST API for user management?',
        'What is indexing in databases and why does it matter?',
        'How would you secure an API endpoint?',
      ],
      'Full Stack Developer': [
        'How would you architect a small SaaS product end to end?',
        'How do you handle authentication across frontend and backend?',
        'What tradeoffs would you consider when choosing a stack?',
      ],
      'Machine Learning Engineer': [
        'How would you evaluate whether a model is good enough for production?',
        'What is overfitting and how would you reduce it?',
        'How would you explain model accuracy to a non-technical stakeholder?',
      ],
      'Cyber Security Analyst': [
        'How would you investigate a suspicious login attempt?',
        'What is the principle of least privilege?',
        'How would you prioritize vulnerabilities in a system?',
      ],
      'Cloud Engineer': [
        'How would you design a scalable deployment pipeline?',
        'What is the difference between containers and virtual machines?',
        'How do you think about reliability in cloud systems?',
      ],
    },
  },
  Hard: {
    common: [
      'Describe a decision where you balanced speed, quality, and ambiguity.',
      'How would you mentor a junior teammate through a complex project?',
    ],
    technical: {
      'Frontend Developer': [
        'Design a frontend architecture for a multi-tenant analytics dashboard.',
        'How would you diagnose hydration or rendering mismatches in a React app?',
        'What tradeoffs matter when building a design system at scale?',
      ],
      'Backend Developer': [
        'Design a backend system for handling 1 million daily requests.',
        'How would you model eventual consistency across distributed services?',
        'What observability signals would you instrument first in production?',
      ],
      'Full Stack Developer': [
        'How would you redesign a monolith into a modular product without pausing delivery?',
        'How would you handle realtime updates across multiple clients?',
        'What architecture would you choose for a role-based SaaS platform and why?',
      ],
      'Machine Learning Engineer': [
        'How would you ship and monitor an ML model in production over time?',
        'What would you do if a model performs well offline but fails with live users?',
        'How do you balance accuracy, explainability, and latency in an ML system?',
      ],
      'Cyber Security Analyst': [
        'How would you respond to a live breach affecting both cloud and endpoint assets?',
        'What controls would you prioritize in a zero-trust architecture?',
        'How would you communicate risk to leadership during an incident?',
      ],
      'Cloud Engineer': [
        'Design a multi-region cloud architecture with failover and cost awareness.',
        'How would you reduce cloud spend without hurting reliability?',
        'What tradeoffs would you consider when choosing Kubernetes versus managed services?',
      ],
    },
  },
} as const;

export function getInterviewQuestions(input: {
  role: string;
  difficulty: string;
  modality: string;
}) {
  const difficulty =
    input.difficulty === 'Hard' ? 'Hard' : input.difficulty === 'Medium' ? 'Medium' : 'Easy';
  const role =
    input.role && input.role in interviewQuestionBank[difficulty].technical
      ? (input.role as keyof (typeof interviewQuestionBank)[typeof difficulty]['technical'])
      : 'Frontend Developer';

  const technicalQuestions = interviewQuestionBank[difficulty].technical[role];
  const commonQuestions = interviewQuestionBank[difficulty].common;

  if (input.modality === 'Behavioral') {
    return [...commonQuestions, ...mockInterviewQuestions.slice(0, 3)];
  }

  if (input.modality === 'Technical') {
    return [...technicalQuestions];
  }

  return [commonQuestions[0], technicalQuestions[0], commonQuestions[1], technicalQuestions[1], technicalQuestions[2]];
}
