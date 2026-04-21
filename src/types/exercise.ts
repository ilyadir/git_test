export type ExerciseCategory = 'warmup' | 'main' | 'core' | 'cooldown';
export type ExerciseLevel = 'novice' | 'intermediate' | 'advanced';
export type Equipment = 'none' | 'home' | 'gym';

export type Exercise = {
  id: string;
  title: string;
  slug: string;
  image: string;
  description: string;
  category: ExerciseCategory;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  bodyFocus: string[];
  goals: string[];
  level: ExerciseLevel;
  equipment: Equipment;
  locationTags: string[];
  durationMin: number;
  typeTags: string[];
  prescription: {
    durationType: 'reps' | 'seconds' | 'minutes';
    sets?: number;
    reps?: number;
    seconds?: number;
    minutes?: number;
    restSeconds?: number;
  };
};
