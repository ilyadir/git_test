import exercises from '@/data/exercises.json';
import type { Exercise } from '@/types/exercise';
import type { DurationRange, UserSelection } from '@/types/workout';
import { lightlyShuffle, scoreExercise } from './scoring';

const parseDurationRange = (range: DurationRange): [number, number] => {
  const [min, max] = range.split('-').map(Number);
  return [min, max];
};

export const getFilteredExercises = (selection: UserSelection): Exercise[] => {
  const [minDuration, maxDuration] = parseDurationRange(selection.durationRange);

  const filtered = (exercises as Exercise[]).filter((exercise) => {
    const levelMatch = exercise.level === selection.level;
    const equipmentMatch = exercise.equipment === selection.equipment || selection.equipment === 'none';
    const goalMatch = exercise.goals.includes(selection.goal);
    const focusMatch = selection.bodyFocus === 'всё тело' || exercise.bodyFocus.includes(selection.bodyFocus);
    const durationMatch = exercise.durationMin >= Math.max(3, minDuration - 8) && exercise.durationMin <= maxDuration;
    return levelMatch && equipmentMatch && goalMatch && focusMatch && durationMatch;
  });

  const sorted = filtered.sort((a, b) => scoreExercise(b, selection) - scoreExercise(a, selection));
  return lightlyShuffle(sorted);
};
