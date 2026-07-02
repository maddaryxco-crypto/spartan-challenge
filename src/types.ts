export interface DailyTask {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  completed: boolean;
  xpReward: number;
}

export interface WeightEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number; // in kg
  bmi: number;
  bodyFat?: number; // in %
}

export interface WorkoutLog {
  id: string;
  date: string; // YYYY-MM-DD
  workoutName: string;
  durationMinutes: number;
  xpEarned: number;
  caloriesBurned: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  requirement: string;
  unlocked: boolean;
  unlockedAt?: string;
  icon: string;
  badgeColor: string; // 'gold', 'silver', 'bronze', 'crimson'
}

export interface DayChallenge {
  day: number;
  title: string;
  completed: boolean;
  xpReward: number;
  unlocked: boolean;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  name: string;
  reps: string; // e.g. "20 Reps", "45 Secs"
  durationSeconds: number; // 0 if rep-based
  description: string;
  startInstruction: string;
  endInstruction: string;
}

export enum WarriorRank {
  RECRUIT = "新兵 (Recruit)",
  HOPLITE = "重裝步兵 (Hoplite)",
  SPARTIATE = "斯巴達戰士 (Spartiate)",
  ROYAL_GUARD = "皇家禁衛軍 (Royal Guard)",
  WAR_LEADER = "戰場統領 (War Leader)",
  LEONIDAS_LEGEND = "列奧尼達傳奇 (Leonidas Legend)"
}

export interface UserStats {
  level: number;
  xp: number;
  nextLevelXp: number;
  streak: number;
  lastLoginDate?: string;
  totalWorkouts: number;
  weightGoal: number; // in kg
  height: number; // in cm
  currentWeight: number; // in kg
  currentBodyFat?: number; // in %
  bodyFatGoal?: number; // in %
}
