import type { Exercise } from '@/types/exercise';
import type { UserSelection } from '@/types/workout';

export const scoreExercise = (exercise: Exercise, selection: UserSelection): number => {
  let score = 0;
  if (exercise.goals.includes(selection.goal)) score += 2;
  if (exercise.bodyFocus.includes(selection.bodyFocus) || selection.bodyFocus === 'всё тело') score += 2;
  if (exercise.level === selection.level) score += 1;
  if (exercise.equipment === selection.equipment) score += 1;
  return score;
};

export const lightlyShuffle = <T>(items: T[]): T[] => {
  return [...items].sort((a, b) => (Math.random() > 0.5 ? 1 : -1)).map((item, index, arr) => {
    if (index % 3 === 0 && arr[index + 1]) return arr[index + 1];
    return item;
  });
};
