export const streamOptions = [
  'Data Science',
  'Web Dev',
  'UI/UX',
  'Cloud Computing',
  'Cyber Security',
  'AI/ML',
  'Product Engineering',
] as const;

export const enquirySourceOptions = [
  'Website',
  'Organic',
  'Social Media',
  'Referral',
  'Event',
  'WhatsApp',
  'Other',
] as const;

export const enquiryStatusOptions = [
  'New',
  'Contacted',
  'Interested',
  'Converted',
  'Not Interested',
] as const;

export const demoStatusOptions = [
  'Scheduled',
  'Completed',
  'Pending',
  'Cancelled',
] as const;

export type Stream = (typeof streamOptions)[number];
export type EnquirySource = (typeof enquirySourceOptions)[number];
export type EnquiryStatus = (typeof enquiryStatusOptions)[number];
export type DemoStatus = (typeof demoStatusOptions)[number];
export type UserRole = 'admin' | 'student';

export interface Enquiry {
  id: string;
  name: string;
  contact: string;
  email: string;
  stream: Stream;
  courseInterest?: Stream;
  source: EnquirySource;
  status: EnquiryStatus;
  counselorId?: string;
  counselorName?: string;
  notes?: string;
  studentId?: string;
  createdAt: string;
  lastUpdated: string;
}

export interface FollowUp {
  id: string;
  enquiryId: string;
  note: string;
  timestamp: string;
  counselorId: string;
}

export interface DemoSchedule {
  id: string;
  enquiryId?: string;
  studentId?: string;
  studentName: string;
  contact: string;
  courseInterest: Stream;
  date: string;
  time: string;
  counselorId: string;
  counselorName: string;
  status: DemoStatus;
  mode: 'Online' | 'Offline';
  meetingLink?: string;
  createdAt: string;
}

export interface Counselor {
  id: string;
  name: string;
  email: string;
  specialties: string[];
  activeStudents: number;
  conversionRate: number;
  demosHandled: number;
  availability: string[];
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  expertise: string[];
  availability: string[];
  sessionPrice: string;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  contact?: string;
  initials?: string;
}

export interface ActivityItem {
  id: string;
  type: 'enquiry' | 'demo' | 'assignment' | 'conversion';
  title: string;
  description: string;
  timestamp: string;
  tone: 'primary' | 'success' | 'warning' | 'info';
}

export interface CareerSuggestion {
  title: string;
  summary: string;
  confidence: number;
  recommendedSkills: string[];
  nextSteps: string[];
}

export interface CareerMapperResult {
  title: string;
  summary: string;
  confidence: number;
  requiredSkills: string[];
  roadmap: string[];
  timeline: string;
  roles: string[];
  strengths: string[];
  certifications: string[];
}

export interface SkillPredictionResult {
  path: string;
  summary: string;
  readiness: number;
  demandScore: number;
  marketDemand: string;
  missingSkills: string[];
  nextSkills: string[];
  industryTrends: string[];
  learningTimeline: string;
  recommendedRoles: string[];
}

export interface InterviewQuestion {
  question: string;
  answer: string;
  tip: string;
}

export interface InterviewResult {
  role: string;
  difficulty: string;
  overview: string;
  tips: string[];
  questions: InterviewQuestion[];
}
