import { Lawyer, User, Document, CaseUpdate, SystemAnnouncement } from './types';

export const LAWYERS: Lawyer[] = [
  {
    id: 'lawyer_gavel',
    name: 'Gavel G. Pixel',
    title: 'Senior Partner',
    specialty: 'Blocky Land Disputes & Zoning Law',
    bio: 'Graduated Summa Cum Laude from the Pixel Law Academy. Gavel uses double-action hammer jurisprudence to smash down unfair claims and build beautiful Lego-grade cases. Over 20 years representing virtual property owners.',
    avatarId: 'lawyer_gavel',
    color: 'from-pink-500 to-rose-600',
    quote: 'No block left un-rendered, no contract unchecked!',
    winRate: '98.4%',
    statPower: 95,
    statCharisma: 82,
    statWisdom: 89,
  },
  {
    id: 'lawyer_kitty',
    name: 'Byte McKitty',
    title: 'Cookie Advocate General',
    specialty: 'Internet Cookie Infringement & Keyboard Naps',
    bio: 'Byte McKitty specializes in defending internet cookie ownership from deep tech conglomerates. When not sleeping directly on our cooling servers, she prosecutes unauthorized screen scratches, laser pointer disputes, and mouse chasing.',
    avatarId: 'lawyer_kitty',
    color: 'from-emerald-400 to-teal-600',
    quote: 'Meow means legally binding in three dimensions.',
    winRate: '92.0%',
    statPower: 70,
    statCharisma: 98,
    statWisdom: 85,
  },
  {
    id: 'lawyer_star',
    name: "Justice 'Gold' Star",
    title: 'Chief Litigation Counsel',
    specialty: 'Gravity Violations & Bottomless Pit Liability',
    bio: 'If you fell off a floating platform or were targeted by a spiked tortoise shell, Justice Star is your champion. Over 15 years representing plumbers, blue hedgehogs, and innocent flying turtles falsely accused of stomping.',
    avatarId: 'lawyer_star',
    color: 'from-amber-400 to-orange-500',
    quote: 'Justice isn\'t a pipe dream—we bounce back!',
    winRate: '99.9%',
    statPower: 90,
    statCharisma: 88,
    statWisdom: 97,
  },
  {
    id: 'lawyer_chip',
    name: 'Lady Chiptune',
    title: 'Managing IP Counsel',
    specialty: 'Wave Plagiaries & Rhythm-Gaming Royalties',
    bio: 'A legendary defender in digital copyright, Lady Chiptune safeguards synth wave frequencies and protects indie game sound effect designers. She works in perfect harmony with clients to loop arguments until a verdict is won.',
    avatarId: 'lawyer_chip',
    color: 'from-blue-500 to-indigo-600',
    quote: 'Let\'s harmonize your defense and modulate the opposition.',
    winRate: '95.5%',
    statPower: 83,
    statCharisma: 91,
    statWisdom: 92,
  },
  {
    id: 'lawyer_bubblegum',
    name: 'Princess Bubblegum',
    title: 'Candy Court Chancellor',
    specialty: 'Sweet Treat Patenting & Kingdom Sovereignty',
    bio: 'An elite scientist and ruler of the Candy Kingdom, Bonnie protects advanced chemical formulas, candy property rights, and inter-kingdom agreements. Her legal brief synthesis is entirely mathematically optimized!',
    avatarId: 'lawyer_bubblegum',
    color: 'from-pink-400 to-fuchsia-600',
    quote: 'Science, order, and proper sweet litigation are the fabric of the universe!',
    winRate: '97.8%',
    statPower: 92,
    statCharisma: 94,
    statWisdom: 96,
  },
  {
    id: 'lawyer_iceking',
    name: 'The Ice King',
    title: 'Cold Verdict Sovereign',
    specialty: 'Frozen Asset Protection & Unintentional Abductions',
    bio: 'A thousand-year-old wizard who defends frozen domain acquisitions, wizard battle rules compliance, and penguin class-action lawsuits. He argues cases with cool logic (though occasionally interrupts his own defense to write fanfiction).',
    avatarId: 'lawyer_iceking',
    color: 'from-blue-400 to-cyan-600',
    quote: 'I\'ll freeze the opposition and declare an absolute zero liability status!',
    winRate: '74.5%',
    statPower: 88,
    statCharisma: 45,
    statWisdom: 78,
  }
];

export const CASE_TYPES = [
  'Blocky Property Trespass',
  'Cookie Theft & Cache Piracy',
  'Gravity Miscalculation Damage',
  'Synthwave Beat Plagiarism',
  'Tamagotchi Neglect Prosecution',
  'Keyboard Nap Breach of Contract',
  'Intentional Glitching in Public Spaces',
  'General Whimsical Predicament'
];

export const SEEDED_ANNOUNCEMENTS: SystemAnnouncement[] = [
  {
    id: 'sa1',
    message: '⚠️ FLASH UPDATE: The Supreme Arcade ruled that double-jumping in court is legally permissible only during recess!',
    timestamp: 'Just now',
    author: 'Gavel G. Pixel'
  },
  {
    id: 'sa2',
    message: '🐱 ANNOUNCEMENT: Byte McKitty has acquired 4,000 extra megas of cookie storage. Web clients are requested to not eat them all at once.',
    timestamp: '1 hour ago',
    author: 'Byte McKitty'
  },
  {
    id: 'sa3',
    message: '⭐ PROSECUTION ADVISORY: Spiked shells are now classified as defensive shields, not ammunition. Re-read Chapter 8 of Bowser v. Mario (2025).',
    timestamp: '1 day ago',
    author: "Justice 'Gold' Star"
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'client_yoshi',
    email: 'yoshi@dino.com',
    name: 'Yextor Yoshi',
    avatarId: 'client_alien',
    avatarBg: 'bg-green-100 border-green-400',
    caseName: 'Green Melon Confiscation Dispute',
    caseDescription: 'A local wizard claims the green melons I ate on his property were of legendary level 5 tier, demanding 500 gold coins. I argue they were low-level wild items showing no private boundary sign.',
    caseType: 'Gravity Miscalculation Damage',
    selectedLawyerId: 'lawyer_star',
    caseStatus: 'In Court',
    caseXp: 600,
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
    personalDetails: {
      phone: '1-800-EAT-FRUITS',
      favoriteSnack: 'Spicy Fire Melons',
      bountyStatus: 'Accidental Wizard',
    }
  },
  {
    id: 'client_bowser',
    email: 'cookie_thief@castle.com',
    name: 'King Bowser',
    avatarId: 'client_bandit',
    avatarBg: 'bg-orange-100 border-orange-400',
    caseName: 'The Million Cookie Cache Class Action',
    caseDescription: 'Accused of stealing cookies from 15,000 servers. My defense is that the websites prompted me "Accept all cookies" and I was merely complying with their direct orders!',
    caseType: 'Cookie Theft & Cache Piracy',
    selectedLawyerId: 'lawyer_kitty',
    caseStatus: 'Pre-Trial',
    caseXp: 250,
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
    personalDetails: {
      phone: '1-777-BURNING-HOT',
      favoriteSnack: 'Chocolate Chips with Lava',
      bountyStatus: 'Wanted for Cookie Larceny',
    }
  }
];

export const INITIAL_DOCUMENTS: Document[] = [
  {
    id: 'doc1',
    userId: 'client_bowser',
    title: 'Evidence Scroll: Exhibit A (Server Log)',
    content: '[SESSION REPORT] Server prompted "We care about your privacy. Agree to receive 100,000 cookie files?"\n[ACTION] Bowser clicked: "YES, ABSOLUTELY GIMME COKIES".\nConclusion: Intention was requested by the server host itself!',
    status: 'Pending Review',
    reviewComments: '',
    submittedAt: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
  },
  {
    id: 'doc2',
    userId: 'client_yoshi',
    title: 'Melon Quality Valuation Assessment',
    content: 'According to Subsection 4 of Yoshi Land Code:\n"Any melon on non-walled pixel tiles is public commons unless marked with a gold leaf."\nAttached photgraphs show NO gold leaves near the scene.',
    status: 'Reviewed',
    reviewComments: 'This melon code argument is phenomenal! I will submit this as our primary defense scroll in court tomorrow. Keep leveling up! - Justice Star',
    submittedAt: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
  }
];

export const INITIAL_CASE_UPDATES: CaseUpdate[] = [
  {
    id: 'u1',
    userId: 'client_yoshi',
    title: 'Scroll Filed!',
    message: 'Defense Scroll "Melon Quality Valuation Assessment" successfully submitted to courthouse.',
    timestamp: '1 day ago',
    type: 'info'
  },
  {
    id: 'u2',
    userId: 'client_yoshi',
    title: 'Level Up!',
    message: 'Case progression unlocked stage: In Court! Quest status increased!',
    timestamp: '2 days ago',
    type: 'xp-up'
  },
  {
    id: 'u3',
    userId: 'client_bowser',
    title: 'Gavel Initiated Case Group',
    message: 'Byte McKitty has been assigned as your lead feline representatve. Gird your whiskers.',
    timestamp: '4 days ago',
    type: 'info'
  }
];
