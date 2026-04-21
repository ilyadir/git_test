import { useMemo } from 'react';
import { router } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { ActionButtons } from '@/components/ActionButtons';
import { EmptyState } from '@/components/EmptyState';
import { ExerciseCard } from '@/components/ExerciseCard';
import { ProgressDots } from '@/components/ProgressDots';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import { buildWorkoutPlan } from '@/utils/planner';

export default function SwipeScreen() {
  const { recommended, currentIndex, swipe, liked, selection, setPlan } = useWorkoutStore();
  const current = useMemo(() => recommended[currentIndex], [recommended, currentIndex]);

  const react = (reaction: 'like' | 'dislike') => {
    if (!current) return;
    swipe(current, reaction);
  };

  const createPlan = () => {
    if (!selection) return;
    const plan = buildWorkoutPlan(liked, selection.durationRange);
    setPlan(plan);
    router.push('/plan');
  };

  if (!recommended.length) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Ничего не найдено</Text>
        <EmptyState title="С такими фильтрами карточек не нашлось." actionText="Изменить фильтры" onAction={() => router.replace('/')} />
      </SafeAreaView>
    );
  }

  if (!current) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Карточки закончились</Text>
        <EmptyState title={liked.length ? 'Можно собрать тренировку из лайкнутых упражнений.' : 'Ты не лайкнул ни одной карточки.'} actionText={liked.length ? 'Собрать тренировку' : 'Вернуться к карточкам'} onAction={liked.length ? createPlan : () => router.replace('/')} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Что дальше?</Text>
        <ProgressDots current={currentIndex} total={recommended.length} />
      </View>
      <ExerciseCard exercise={current} onReact={react} />
      <ActionButtons onSkip={() => react('dislike')} onLike={() => react('like')} onBuild={createPlan} canBuild={liked.length > 0} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7FB', padding: 16 },
  header: { paddingVertical: 12, gap: 8 },
  title: { fontSize: 34, fontWeight: '800', color: '#111A38' }
});
