import { User, Lawyer, Document, CaseUpdate, SystemAnnouncement } from '../types';
import { INITIAL_USERS, INITIAL_DOCUMENTS, INITIAL_CASE_UPDATES, SEEDED_ANNOUNCEMENTS } from '../data';

const KEYS = {
  USERS: 'pixelgavel_users',
  DOCS: 'pixelgavel_docs',
  UPDATES: 'pixelgavel_updates',
  ANNOUNCEMENTS: 'pixelgavel_announcements',
  CURRENT_USER: 'pixelgavel_current_user_id',
};

// Initialize database if empty
export const initDatabase = () => {
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem(KEYS.DOCS)) {
    localStorage.setItem(KEYS.DOCS, JSON.stringify(INITIAL_DOCUMENTS));
  }
  if (!localStorage.getItem(KEYS.UPDATES)) {
    localStorage.setItem(KEYS.UPDATES, JSON.stringify(INITIAL_CASE_UPDATES));
  }
  if (!localStorage.getItem(KEYS.ANNOUNCEMENTS)) {
    localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(SEEDED_ANNOUNCEMENTS));
  }
};

// Fetch everything
export const getUsers = (): User[] => {
  initDatabase();
  return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
};

export const getDocuments = (): Document[] => {
  initDatabase();
  return JSON.parse(localStorage.getItem(KEYS.DOCS) || '[]');
};

export const getCaseUpdates = (): CaseUpdate[] => {
  initDatabase();
  return JSON.parse(localStorage.getItem(KEYS.UPDATES) || '[]');
};

export const getAnnouncements = (): SystemAnnouncement[] => {
  initDatabase();
  return JSON.parse(localStorage.getItem(KEYS.ANNOUNCEMENTS) || '[]');
};

// Modify/Update methods
export const saveUsers = (users: User[]) => {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
};

export const saveDocuments = (docs: Document[]) => {
  localStorage.setItem(KEYS.DOCS, JSON.stringify(docs));
};

export const saveUpdates = (updates: CaseUpdate[]) => {
  localStorage.setItem(KEYS.UPDATES, JSON.stringify(updates));
};

export const saveAnnouncements = (announcements: SystemAnnouncement[]) => {
  localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
};

// Authentication & Session helpers
export const getCurrentUserId = (): string | null => {
  return localStorage.getItem(KEYS.CURRENT_USER);
};

export const setCurrentUserId = (userId: string | null) => {
  if (userId) {
    localStorage.setItem(KEYS.CURRENT_USER, userId);
  } else {
    localStorage.removeItem(KEYS.CURRENT_USER);
  }
};

export const loginUser = (email: string): User | null => {
  const users = getUsers();
  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    setCurrentUserId(existing.id);
    return existing;
  }
  return null;
};

export const registerUser = (
  email: string,
  name: string,
  avatarId: string,
  caseType: string,
  caseDescription: string,
  selectedLawyerId: string
): User => {
  const users = getUsers();
  const newUser: User = {
    id: 'client_' + Math.random().toString(36).substr(2, 9),
    email,
    name,
    avatarId,
    avatarBg: 'bg-purple-100 border-purple-400',
    caseName: 'Case of ' + name,
    caseDescription,
    caseType,
    selectedLawyerId,
    caseStatus: 'Pre-Trial',
    caseXp: 100,
    createdAt: new Date().toISOString(),
    personalDetails: {
      phone: 'Unassigned Phone',
      favoriteSnack: 'Retro Bubblegum',
      bountyStatus: 'No Bounty',
    }
  };

  users.push(newUser);
  saveUsers(users);
  setCurrentUserId(newUser.id);

  // Add a starting case update
  addCaseUpdate(
    newUser.id,
    'Client Case Generated!',
    `Case created with ${caseType}. Ready for review.`,
    'info'
  );

  return newUser;
};

export const updateUserProfile = (userId: string, updatedFields: Partial<User>) => {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx !== -1) {
    // If the selected lawyer has changed, write an update
    if (updatedFields.selectedLawyerId && updatedFields.selectedLawyerId !== users[idx].selectedLawyerId) {
      addCaseUpdate(
        userId,
        'Counsel Transferred!',
        `Your lead counsel was updated.`,
        'info'
      );
    }

    users[idx] = {
      ...users[idx],
      ...updatedFields,
      personalDetails: {
        ...users[idx].personalDetails,
        ...(updatedFields.personalDetails || {}),
      }
    };
    saveUsers(users);
  }
};

// Document methods
export const submitUserDocument = (userId: string, title: string, content: string): Document => {
  const docs = getDocuments();
  const newDoc: Document = {
    id: 'doc_' + Math.random().toString(36).substr(2, 9),
    userId,
    title,
    content,
    status: 'Pending Review',
    reviewComments: '',
    submittedAt: new Date().toISOString(),
  };

  docs.push(newDoc);
  saveDocuments(docs);

  addCaseUpdate(
    userId,
    'Evidence Scroll Submitted!',
    `"${title}" was uploaded for review.`,
    'info'
  );

  return newDoc;
};

export const reviewDocument = (docId: string, status: Document['status'], comment: string) => {
  const docs = getDocuments();
  const idx = docs.findIndex(d => d.id === docId);
  if (idx !== -1) {
    docs[idx].status = status;
    docs[idx].reviewComments = comment;
    saveDocuments(docs);

    // Create case update for user
    addCaseUpdate(
      docs[idx].userId,
      `Evidence Status: ${status}!`,
      `Your lawyer left feedback on "${docs[idx].title}".`,
      status === 'Evidence Accepted' ? 'victory' : 'critical'
    );
  }
};

// Case progress updates methods
export const addCaseUpdate = (userId: string, title: string, message: string, type: CaseUpdate['type']) => {
  const updates = getCaseUpdates();
  const newUpdate: CaseUpdate = {
    id: 'up_' + Math.random().toString(36).substr(2, 9),
    userId,
    title,
    message,
    timestamp: 'Just now',
    type,
  };
  updates.unshift(newUpdate); // newest first
  saveUpdates(updates);
};

export const updateCaseState = (
  userId: string,
  status: User['caseStatus'],
  xpIncrease: number
) => {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx !== -1) {
    const oldStatus = users[idx].caseStatus;
    const oldXp = users[idx].caseXp;
    let newXp = oldXp + xpIncrease;
    if (newXp > 1000) newXp = 1000;

    users[idx].caseStatus = status;
    users[idx].caseXp = newXp;
    saveUsers(users);

    if (oldStatus !== status) {
      addCaseUpdate(
        userId,
        `Case Stage Updated: ${status}`,
        `Your case has moved into "${status}" stage!`,
        'victory'
      );
    }

    if (xpIncrease > 0) {
      addCaseUpdate(
        userId,
        `XP Gained! (+${xpIncrease})`,
        `Client experience score increased to ${newXp}/1000.`,
        'xp-up'
      );
    }
  }
};

// Admin add announcements
export const publishAnnouncement = (message: string, author: string) => {
  const announcements = getAnnouncements();
  const newAnn: SystemAnnouncement = {
    id: 'ann_' + Math.random().toString(36).substr(2, 9),
    message,
    timestamp: 'Just now',
    author,
  };
  announcements.unshift(newAnn);
  saveAnnouncements(announcements);
};
