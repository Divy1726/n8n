import type { AppUser, Counselor, DemoSchedule, Enquiry, Mentor, Stream } from '@/types';

const now = new Date();

const isoHoursAgo = (hoursAgo: number) => new Date(now.getTime() - hoursAgo * 60 * 60 * 1000).toISOString();

export const defaultCounselors: Counselor[] = [
  {
    id: 'counselor-1',
    name: 'Ashok Ladumor',
    email: 'ashok@vibecoder.com',
    specialties: ['C-C++', 'JavaScript', 'Python', 'React JS'],
    activeStudents: 32,
    conversionRate: 38,
    demosHandled: 84,
    availability: ['Mon 11:00 AM', 'Tue 4:00 PM', 'Thu 2:00 PM'],
  },
  {
    id: 'counselor-2',
    name: 'Uttam Bhadiyadara',
    email: 'uttam@vibecoder.com',
    specialties: ['UI-UX', 'Figma'],
    activeStudents: 27,
    conversionRate: 31,
    demosHandled: 65,
    availability: ['Mon 3:00 PM', 'Wed 12:00 PM', 'Fri 6:00 PM'],
  },
];

export const defaultMentors: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Ashok Ladumor',
    title: 'Programming & React Mentor',
    expertise: ['C-C++', 'JavaScript', 'Python', 'React JS'],
    availability: ['Mon 6:00 PM', 'Thu 7:30 PM'],
    sessionPrice: '1:1 mentor guidance included',
  },
  {
    id: 'mentor-2',
    name: 'Uttam Bhadiyadara',
    title: 'UI-UX & Design Mentor',
    expertise: ['UI-UX', 'Figma'],
    availability: ['Tue 6:30 PM', 'Sat 11:00 AM'],
    sessionPrice: 'Available for premium student sessions',
  },
];

export const defaultUsers: AppUser[] = [
  { id: 'admin-1', name: 'Institute Admin', email: 'admin@smartdemo.ai', role: 'admin' },
  { id: 'student-1', name: 'Arjun Verma', email: 'arjun@example.com', role: 'student', contact: '+91 9876543210' },
];

export const defaultEnquiries: Enquiry[] = [
  {
    id: 'enquiry-1',
    name: 'Arjun Verma',
    contact: '+91 9876543210',
    email: 'arjun@example.com',
    stream: 'Data Science',
    courseInterest: 'Data Science',
    source: 'Website',
    status: 'Interested',
    counselorId: 'counselor-1',
    counselorName: 'Ashok Ladumor',
    notes: 'Strong Python fundamentals, exploring analytics roles.',
    studentId: 'student-1',
    createdAt: isoHoursAgo(80),
    lastUpdated: isoHoursAgo(20),
  },
  {
    id: 'enquiry-2',
    name: 'Diya Patel',
    contact: '+91 9123409876',
    email: 'diya@example.com',
    stream: 'Web Dev',
    courseInterest: 'Web Dev',
    source: 'Social Media',
    status: 'New',
    notes: 'Wants a full-stack curriculum with placement support.',
    createdAt: isoHoursAgo(8),
    lastUpdated: isoHoursAgo(8),
  },
  {
    id: 'enquiry-3',
    name: 'Kabir Joshi',
    contact: '+91 9988776655',
    email: 'kabir@example.com',
    stream: 'Cloud Computing',
    courseInterest: 'Cloud Computing',
    source: 'Referral',
    status: 'Contacted',
    counselorId: 'counselor-2',
    counselorName: 'Uttam Bhadiyadara',
    createdAt: isoHoursAgo(48),
    lastUpdated: isoHoursAgo(24),
  },
  {
    id: 'enquiry-4',
    name: 'Sana Ali',
    contact: '+91 9090909090',
    email: 'sana@example.com',
    stream: 'UI/UX',
    courseInterest: 'UI/UX',
    source: 'Event',
    status: 'Converted',
    counselorId: 'counselor-2',
    counselorName: 'Uttam Bhadiyadara',
    createdAt: isoHoursAgo(120),
    lastUpdated: isoHoursAgo(4),
  },
];

export const defaultDemos: DemoSchedule[] = [
  {
    id: 'demo-1',
    enquiryId: 'enquiry-1',
    studentId: 'student-1',
    studentName: 'Arjun Verma',
    contact: '+91 9876543210',
    courseInterest: 'Data Science',
    date: '2026-03-24',
    time: '04:00 PM',
    counselorId: 'counselor-1',
    counselorName: 'Ashok Ladumor',
    status: 'Scheduled',
    mode: 'Online',
    meetingLink: 'https://meet.google.com/demo-smart-1',
    createdAt: isoHoursAgo(18),
  },
  {
    id: 'demo-2',
    enquiryId: 'enquiry-4',
    studentName: 'Sana Ali',
    contact: '+91 9090909090',
    courseInterest: 'UI/UX',
    date: '2026-03-23',
    time: '11:00 AM',
    counselorId: 'counselor-2',
    counselorName: 'Uttam Bhadiyadara',
    status: 'Completed',
    mode: 'Online',
    createdAt: isoHoursAgo(50),
  },
];

export const availableStudentSlots = (['Data Science','Web Dev','UI/UX','Cloud Computing','Cyber Security','AI/ML','Product Engineering'] as const).map((stream,i)=>{
  const day = new Date();
  day.setDate(day.getDate()+i+1);
  return {stream, counselorId:i?'counselor-2':'counselor-1', counselorName:i?'Uttam Bhadiyadara':'Ashok Ladumor',
    date:[day.getFullYear(),String(day.getMonth()+1).padStart(2,'0'),String(day.getDate()).padStart(2,'0')].join('-'),time:'04:00 PM'};
});

export const collectionSeeds = {
  enquiries: defaultEnquiries,
  demos: defaultDemos,
  users: defaultUsers,
  counselors: defaultCounselors,
  mentors: defaultMentors,
};
