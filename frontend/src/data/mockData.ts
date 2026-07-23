export interface User {
  id: string;
  username: string;
  email: string;
  role: 'startup' | 'innovator' | 'mentor';
  companyName?: string;
  bio?: string;
  phone?: string;
  avatarUrl?: string;
}

export interface Rating {
  id: string;
  mentorName: string;
  score: number;
  feedback: string;
  createdAt: string;
}

export interface Solution {
  id: string;
  challengeId: string;
  innovatorName: string;
  title: string;
  description: string;
  submittedAt: string;
  isApproved: boolean;
  views: number;
  ratings: Rating[];
  fileUrl?: string;
}

export interface Challenge {
  id: string;
  title: string;
  category: 'AI / ML' | 'FinTech' | 'AgriTech' | 'HealthTech' | 'Clean Energy' | 'Smart Gov';
  description: string;
  startupName: string;
  reward: string;
  deadline: string;
  views: number;
  isActive: boolean;
  createdAt: string;
}

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    username: 'HabeshaTech',
    email: 'contact@habeshatech.et',
    role: 'startup',
    companyName: 'HabeshaTech Solutions Ltd',
    bio: 'Pioneering digital payment infrastructure and enterprise software across East Africa.',
    phone: '+251 911 234 567',
  },
  {
    id: 'u2',
    username: 'Abebe_Innovator',
    email: 'abebe.dev@gmail.com',
    role: 'innovator',
    bio: 'Full-stack AI developer passionate about NLP for local languages and rural IoT.',
  },
  {
    id: 'u3',
    username: 'Dr_Almaz_Mentor',
    email: 'almaz.b@mint.gov.et',
    role: 'mentor',
    bio: 'Senior Innovation Fellow at Ministry of Innovation & Technology with 15+ years in tech strategy.',
  },
];

export const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: 'ch-1',
    title: 'AI-Powered Amharic OCR & Document Processing',
    category: 'AI / ML',
    description: 'We require a lightweight offline computer vision pipeline to digitize hand-written and printed Ethiopian legal & agricultural documents with over 95% character accuracy.',
    startupName: 'HabeshaTech Solutions Ltd',
    reward: '$8,500 USD + Mentorship Contract',
    deadline: '2026-08-30',
    views: 412,
    isActive: true,
    createdAt: '2026-07-01',
  },
  {
    id: 'ch-2',
    title: 'Smart Micro-Irrigation & Soil IoT Monitoring',
    category: 'AgriTech',
    description: 'Looking for low-power solar-driven sensor modules and a dashboard system to help smallholder farmers monitor soil moisture, pH, and automated water allocation.',
    startupName: 'GreenAbyssinia Agri',
    reward: '$6,000 USD Grant',
    deadline: '2026-09-15',
    views: 289,
    isActive: true,
    createdAt: '2026-07-10',
  },
  {
    id: 'ch-3',
    title: 'Interoperable QR Payment Gateway for Micro-Merchants',
    category: 'FinTech',
    description: 'Develop a unified mobile SDK & web merchant portal integrating multiple Ethiopian mobile wallet APIs for instant offline transaction confirmation.',
    startupName: 'FinPay Ethiopia',
    reward: '$10,000 USD Pilot Contract',
    deadline: '2026-08-15',
    views: 560,
    isActive: true,
    createdAt: '2026-06-20',
  },
  {
    id: 'ch-4',
    title: 'Tele-Health Triage System for Rural Clinics',
    category: 'HealthTech',
    description: 'An offline-first progressive web application for healthcare workers in remote health posts to capture vitals and queue diagnostic requests for central specialist review.',
    startupName: 'EthioHealth Connect',
    reward: '$7,500 USD Prize',
    deadline: '2026-09-01',
    views: 340,
    isActive: true,
    createdAt: '2026-07-05',
  },
];

export const INITIAL_SOLUTIONS: Solution[] = [
  {
    id: 'sol-1',
    challengeId: 'ch-1',
    innovatorName: 'Abebe_Innovator',
    title: 'EthiopicOCR Transformer & Edge SDK',
    description: 'Built a specialized PyTorch CRNN + CTC model trained on 150k Ethiopic script image samples. Includes a 12MB WASM runtime for zero-latency browser transcription.',
    submittedAt: '2026-07-15',
    isApproved: true,
    views: 184,
    fileUrl: '#',
    ratings: [
      {
        id: 'r-1',
        mentorName: 'Dr_Almaz_Mentor',
        score: 5,
        feedback: 'Outstanding architecture and high accuracy on historical fonts. Highly viable for government record digitisation.',
        createdAt: '2026-07-18',
      },
    ],
  },
  {
    id: 'sol-2',
    challengeId: 'ch-2',
    innovatorName: 'Tigist_Robotics',
    title: 'SolarNode LoRaWAN Soil Monitor',
    description: 'Custom PCB with capacitive soil sensor, solar charging circuit, and LoRaWAN long-range telemetry capable of 5km mesh transmission.',
    submittedAt: '2026-07-19',
    isApproved: false,
    views: 96,
    ratings: [],
  },
];
