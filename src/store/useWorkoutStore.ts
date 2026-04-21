import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Exercise } from '@/types/exercise';
import type { SwipeResult, UserSelection, WorkoutPlan } from '@/types/workout';

type WorkoutState = {
  selection: UserSelection | null;
  recommended: Exercise[];
  currentIndex: number;
  liked: Exercise[];
  disliked: Exercise[];
  swipes: SwipeResult[];
  plan: WorkoutPlan | null;
  setSelection: (selection: UserSelection, recommended: Exercise[]) => void;
  swipe: (exercise: Exercise, reaction: 'like' | 'dislike') => void;
  setPlan: (plan: WorkoutPlan | null) => void;
  resetSwipe: () => void;
  restartAll: () => void;
};

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set) => ({
      selection: null,
      recommended: [],
      currentIndex: 0,
      liked: [],
      disliked: [],
      swipes: [],
      plan: null,
      setSelection: (selection, recommended) =>
        set({ selection, recommended, currentIndex: 0, liked: [], disliked: [], swipes: [], plan: null }),
      swipe: (exercise, reaction) =>
        set((state) => ({
          currentIndex: state.currentIndex + 1,
          liked: reaction === 'like' ? [...state.liked, exercise] : state.liked,
          disliked: reaction === 'dislike' ? [...state.disliked, exercise] : state.disliked,
          swipes: [...state.swipes, { exerciseId: exercise.id, reaction, timestamp: new Date().toISOString() }]
        })),
      setPlan: (plan) => set({ plan }),
      resetSwipe: () => set({ currentIndex: 0, liked: [], disliked: [], swipes: [], plan: null }),
      restartAll: () =>
        set({ selection: null, recommended: [], currentIndex: 0, liked: [], disliked: [], swipes: [], plan: null })
    }),
    {
      name: 'fitflow-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);
