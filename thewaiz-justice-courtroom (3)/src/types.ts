export interface User {
  id: string;
  email: string;
  name: string;
  avatarId: string;
  avatarBg: string;
  caseName: string;
  caseDescription: string;
  caseType: string;
  selectedLawyerId: string;
  caseStatus: 'Pre-Trial' | 'In Court' | 'Settled with Cookies' | 'Dismissed (Too Cute)' | 'Quest Completed';
  caseXp: number; // 0 to 1000 for leveling up the case
  createdAt: string;
  personalDetails: {
    phone: string;
    favoriteSnack: string;
    bountyStatus: 'No Bounty' | 'Wanted for Cookie Larceny' | 'Accidental Wizard' | 'Glitch in Matrix';
  };
}

export interface Lawyer {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  avatarId: string;
  color: string;
  quote: string;
  winRate: string;
  statPower: number; // For gaming stats
  statCharisma: number;
  statWisdom: number;
}

export interface Document {
  id: string;
  userId: string;
  title: string;
  content: string;
  status: 'Pending Review' | 'Reviewed' | 'Evidence Accepted' | 'Objected';
  reviewComments: string;
  submittedAt: string;
}

export interface CaseUpdate {
  id: string;
  userId: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'info' | 'critical' | 'victory' | 'xp-up';
}

export interface SystemAnnouncement {
  id: string;
  message: string;
  timestamp: string;
  author: string;
}
