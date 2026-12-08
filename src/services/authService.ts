import { AuthUser, StudentRecord, TraitDimension, UserRole } from '../types/fetra';
import { MOCK_STUDENTS } from './mockData';

const AUTH_STORAGE_KEY = 'fetra_auth_user_v1';
const STUDENTS_STORAGE_KEY = 'fetra_students_v1';

export const DEMO_ACCOUNTS: Record<UserRole, AuthUser> = {
  student: {
    id: 'usr-stu-1',
    name: 'Omar Al-Mansoor',
    email: 'omar@fetra.edu',
    role: 'student',
    avatarEmoji: '👦🏽',
    studentId: 'stu-1',
  },
  parent: {
    id: 'usr-par-1',
    name: 'Tariq Al-Mansoor (Parent)',
    email: 'parent.mansoor@fetra.edu',
    role: 'parent',
    avatarEmoji: '👨‍👦',
    studentId: 'stu-1',
  },
  teacher: {
    id: 'usr-tch-1',
    name: 'Ms. Layla Hassan',
    email: 'layla.hassan@fetra.edu',
    role: 'teacher',
    avatarEmoji: '👩🏽‍🏫',
  },
  school: {
    id: 'usr-sch-1',
    name: 'Al-Noor International Academy',
    email: 'admin@alnoor.fetra.edu',
    role: 'school',
    avatarEmoji: '🏫',
  },
};

export function getStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function loginWithCredentials(
  role: UserRole,
  identifier: string,
  _password: string
): AuthUser {
  const base = DEMO_ACCOUNTS[role];
  const cleanName = identifier && identifier !== '@fetra.edu'
    ? identifier.split('@')[0].replace(/[._]/g, ' ')
    : base.name;

  const user: AuthUser = {
    ...base,
    name: cleanName.charAt(0).toUpperCase() + cleanName.slice(1),
    email: identifier || base.email,
  };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function registerAccount(params: {
  role: UserRole;
  name: string;
  email: string;
  age?: number;
  grade?: string;
}): AuthUser {
  const user: AuthUser = {
    id: `usr-${Date.now()}`,
    name: params.name,
    email: params.email,
    role: params.role,
    avatarEmoji: DEMO_ACCOUNTS[params.role].avatarEmoji,
    studentId: params.role === 'student' || params.role === 'parent' ? 'stu-1' : undefined,
  };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function logoutUser(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function getStudents(): StudentRecord[] {
  try {
    const raw = localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as StudentRecord[];
  } catch {
    // ignore storage errors
  }
  return MOCK_STUDENTS;
}

export function saveNewAssessmentResult(
  studentId: string,
  scores: Record<TraitDimension, number>,
  completionTimeSec: number
): StudentRecord[] {
  const students = getStudents();
  const updated = students.map((student) => {
    if (student.id !== studentId) return student;
    const today = new Date().toISOString().slice(0, 10);
    const newSnapshot = {
      id: `snap-${Date.now()}`,
      date: today,
      label: 'Latest',
      ageGroup: student.ageGroup,
      scores,
      completionTimeSec,
    };
    const sortedDims = (Object.keys(scores) as TraitDimension[]).sort(
      (a, b) => scores[b] - scores[a]
    );
    return {
      ...student,
      assessmentsCompleted: student.assessmentsCompleted + 1,
      lastAssessmentDate: today,
      currentScores: scores,
      history: [...student.history, newSnapshot],
      insights: {
        ...student.insights,
        stableTraits: sortedDims.slice(0, 2),
        emergingTraits: [sortedDims[2]],
      },
    };
  });
  localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function getRoleHomePath(role: UserRole): string {
  switch (role) {
    case 'student':
      return '/student';
    case 'parent':
      return '/parent';
    case 'teacher':
      return '/teacher';
    case 'school':
      return '/school';
  }
}
