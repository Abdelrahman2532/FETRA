export type UserRole = 'student' | 'parent' | 'teacher' | 'school';

export type AgeGroupId = 'explorers' | 'discoverers' | 'pathfinders' | 'navigators';

export interface AgeGroupConfig {
  id: AgeGroupId;
  label: string;
  ageRange: string;
  minAge: number;
  maxAge: number;
  tone: string;
  description: string;
  questionCount: number;
  estimatedMinutes: number;
}

export type TraitDimension =
  | 'creative'
  | 'analytical'
  | 'social'
  | 'kinesthetic'
  | 'linguistic'
  | 'scientific';

export interface TraitMeta {
  id: TraitDimension;
  label: string;
  arabicLabel: string;
  color: string;
  bgSoft: string;
  description: string;
}

export interface AudioOption {
  id: string;
  label: string;
  emoji: string;
  dimension: TraitDimension;
  weight: number;
}

export interface AudioQuestion {
  id: string;
  ageGroup: AgeGroupId;
  stageTitle: string;
  audioScript: string;
  promptHint: string;
  durationSec: number;
  options: AudioOption[];
}

export interface TraitScore {
  dimension: TraitDimension;
  score: number; // 0-100
}

export interface AssessmentSnapshot {
  id: string;
  date: string;
  label: string;
  ageGroup: AgeGroupId;
  scores: Record<TraitDimension, number>;
  completionTimeSec: number;
}

export interface DevelopmentInsight {
  stableTraits: TraitDimension[];
  emergingTraits: TraitDimension[];
  shiftingInterests: {
    dimension: TraitDimension;
    delta: number;
    note: string;
  }[];
  recommendedActivities: {
    id: string;
    title: string;
    category: string;
    dimension: TraitDimension;
    duration: string;
    matchScore: number;
  }[];
  educationalDirections: {
    title: string;
    description: string;
    fitScore: number;
  }[];
}

export interface StudentRecord {
  id: string;
  name: string;
  arabicName?: string;
  age: number;
  grade: string;
  ageGroup: AgeGroupId;
  avatarEmoji: string;
  schoolName: string;
  teacherName: string;
  assessmentsCompleted: number;
  lastAssessmentDate: string;
  currentScores: Record<TraitDimension, number>;
  history: AssessmentSnapshot[];
  insights: DevelopmentInsight;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarEmoji: string;
  studentId?: string; // for student or parent linked child
}

export interface ClassGroup {
  id: string;
  name: string;
  grade: string;
  studentCount: number;
  assessmentsCompleted: number;
  dominantTrait: TraitDimension;
  averageEngagement: number;
}
