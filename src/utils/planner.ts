import type { Exercise } from '@/types/exercise';
import type { DurationRange, WorkoutPlan } from '@/types/workout';

const durationTarget: Record<DurationRange, number> = {
  '10-15': 12,
  '20-30': 25,
  '30-45': 37
};

const estimateDuration = (exercises: Exercise[]) => exercises.reduce((acc, item) => acc + item.durationMin, 0);

export const buildWorkoutPlan = (likedExercises: Exercise[], range: DurationRange): WorkoutPlan | null => {
  if (!likedExercises.length) return null;

  const target = durationTarget[range];
  const warmup = likedExercises.find((e) => e.category === 'warmup');
  const cooldown = [...likedExercises].reverse().find((e) => e.category === 'cooldown');
  const mainPool = likedExercises.filter((e) => e.category === 'main' || e.category === 'core');

  const selected: Exercise[] = [];
  if (warmup) selected.push(warmup);

  const usedMuscles = new Set<string>();
  for (const exercise of mainPool) {
    const alreadyDominant = exercise.primaryMuscles.every((m) => usedMuscles.has(m));
    if (!alreadyDominant || selected.length < 3) {
      selected.push(exercise);
      exercise.primaryMuscles.forEach((m) => usedMuscles.add(m));
    }
    if (estimateDuration(selected) >= target - 4) break;
  }

  if (cooldown) selected.push(cooldown);

  const trimmed: Exercise[] = [];
  for (const exercise of selected) {
    const prev = trimmed.slice(-2);
    const isMonotone = prev.length === 2 && [...prev, exercise].every((item) => item.primaryMuscles[0] === exercise.primaryMuscles[0]);
    if (!isMonotone) trimmed.push(exercise);
  }

  const actual = estimateDuration(trimmed);
  return {
    id: `plan-${Date.now()}`,
    createdAt: new Date().toISOString(),
    targetDurationMin: target,
    actualDurationMin: actual,
    exercises: trimmed,
    equipmentSummary: [...new Set(trimmed.map((e) => e.equipment))]
  };
};
