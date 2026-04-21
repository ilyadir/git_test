import { router } from 'expo-router';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EmptyState } from '@/components/EmptyState';
import { PlanListItem } from '@/components/PlanListItem';
import { useWorkoutStore } from '@/store/useWorkoutStore';

export default function PlanScreen() {
  const { plan, restartAll, resetSwipe } = useWorkoutStore();

  if (!plan) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Твоя тренировка</Text>
        <EmptyState title="План пока не создан. Лайкни хотя бы одно упражнение." actionText="К карточкам" onAction={() => router.replace('/swipe')} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Твоя тренировка</Text>
        <View style={styles.badge}><Text style={styles.badgeText}>Персонально для тебя</Text></View>
        <View style={styles.list}>
          {plan.exercises.map((exercise) => (
            <PlanListItem key={exercise.id} exercise={exercise} />
          ))}
        </View>
        <View style={styles.summary}>
          <Text style={styles.summaryText}>Длительность: {plan.actualDurationMin} мин</Text>
          <Text style={styles.summaryText}>Упражнений: {plan.exercises.length}</Text>
          <Text style={styles.summaryText}>Оборудование: {plan.equipmentSummary.join(', ')}</Text>
        </View>
        <TouchableOpacity style={styles.startBtn} onPress={() => Alert.alert('Скоро', 'Функция будет в следующей версии')}>
          <Text style={styles.startText}>Начать тренировку</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondary} onPress={() => { resetSwipe(); router.replace('/swipe'); }}>
          <Text style={styles.secondaryText}>Пересобрать план</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondary} onPress={() => { restartAll(); router.replace('/'); }}>
          <Text style={styles.secondaryText}>Начать заново</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7FB' },
  content: { padding: 16, paddingBottom: 30 },
  title: { fontSize: 34, fontWeight: '800', color: '#111A38' },
  badge: { marginTop: 10, alignSelf: 'flex-start', backgroundColor: '#111A38', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7 },
  badgeText: { color: '#fff', fontWeight: '700' },
  list: { backgroundColor: '#fff', borderRadius: 24, paddingHorizontal: 14, marginTop: 14 },
  summary: { marginTop: 14, backgroundColor: '#fff', borderRadius: 16, padding: 14, gap: 6 },
  summaryText: { fontWeight: '600', color: '#111A38' },
  startBtn: { marginTop: 18, backgroundColor: '#111A38', borderRadius: 16, padding: 15, alignItems: 'center' },
  startText: { color: '#B7EA32', fontWeight: '800', fontSize: 16 },
  secondary: { marginTop: 10, alignItems: 'center', padding: 12 },
  secondaryText: { color: '#5D6684', fontWeight: '600' }
});
