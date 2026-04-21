import type { Equipment, Exercise } from './exercise';

export type DurationRange = '10-15' | '20-30' | '30-45';

export type UserSelection = {
  goal: string;
  level: 'novice' | 'intermediate' | 'advanced';
  durationRange: DurationRange;
  equipment: Equipment;
  bodyFocus: string;
};

export type SwipeResult = {
  exerciseId: string;
  reaction: 'like' | 'dislike';
  timestamp: string;
};

export type WorkoutPlan = {
  id: string;
  createdAt: string;
  targetDurationMin: number;
  actualDurationMin: number;
  exercises: Exercise[];
  equipmentSummary: Equipment[];
};
