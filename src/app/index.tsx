import { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getFilteredExercises } from '@/utils/filters';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import type { DurationRange, UserSelection } from '@/types/workout';

const options = {
  goal: ['strength', 'weight_loss', 'tone', 'mobility'],
  level: ['novice', 'intermediate', 'advanced'],
  durationRange: ['10-15', '20-30', '30-45'],
  equipment: ['none', 'home', 'gym'],
  bodyFocus: ['всё тело', 'ноги', 'верх', 'кор', 'ягодицы', 'спина']
} as const;

const PillGroup = ({ label, value, values, onChange }: { label: string; value: string; values: string[]; onChange: (v: string) => void }) => (
  <View>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.pillWrap}>
      {values.map((option) => (
        <TouchableOpacity key={option} style={[styles.pill, value === option && styles.pillActive]} onPress={() => onChange(option)}>
          <Text style={[styles.pillText, value === option && styles.pillTextActive]}>{option}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

export default function SetupScreen() {
  const setSelection = useWorkoutStore((s) => s.setSelection);
  const [selection, setLocalSelection] = useState<UserSelection>({
    goal: 'strength',
    level: 'novice',
    durationRange: '20-30',
    equipment: 'none',
    bodyFocus: 'всё тело'
  });

  const update = <K extends keyof UserSelection>(key: K, value: UserSelection[K]) => {
    setLocalSelection((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    const recommended = getFilteredExercises(selection);
    setSelection(selection, recommended);
    router.push('/swipe');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Подбор тренировки</Text>
        <Text style={styles.subtitle}>Выбери параметры, и FitFlow покажет подходящие упражнения.</Text>
        <PillGroup label="Цель" value={selection.goal} values={[...options.goal]} onChange={(v) => update('goal', v)} />
        <PillGroup label="Уровень" value={selection.level} values={[...options.level]} onChange={(v) => update('level', v as UserSelection['level'])} />
        <PillGroup label="Длительность" value={selection.durationRange} values={[...options.durationRange]} onChange={(v) => update('durationRange', v as DurationRange)} />
        <PillGroup label="Инвентарь" value={selection.equipment} values={[...options.equipment]} onChange={(v) => update('equipment', v as UserSelection['equipment'])} />
        <PillGroup label="Фокус" value={selection.bodyFocus} values={[...options.bodyFocus]} onChange={(v) => update('bodyFocus', v)} />

        <TouchableOpacity style={styles.cta} onPress={handleSubmit}>
          <Text style={styles.ctaText}>Подобрать</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7FB' },
  content: { padding: 20, gap: 14, paddingBottom: 30 },
  title: { fontSize: 34, fontWeight: '800', color: '#111A38' },
  subtitle: { fontSize: 16, color: '#5D6684' },
  label: { fontSize: 16, fontWeight: '700', color: '#111A38', marginBottom: 8, marginTop: 6 },
  pillWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { backgroundColor: '#fff', borderRadius: 999, borderWidth: 1, borderColor: '#E2E6F2', paddingHorizontal: 12, paddingVertical: 8 },
  pillActive: { borderColor: '#B7EA32', backgroundColor: '#EBF9C7' },
  pillText: { color: '#5D6684', fontWeight: '600' },
  pillTextActive: { color: '#111A38' },
  cta: { marginTop: 16, backgroundColor: '#B7EA32', borderRadius: 20, alignItems: 'center', paddingVertical: 15 },
  ctaText: { color: '#111A38', fontSize: 17, fontWeight: '800' }
});
