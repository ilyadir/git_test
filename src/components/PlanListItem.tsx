import { Image, StyleSheet, Text, View } from 'react-native';
import type { Exercise } from '@/types/exercise';

const getPrescription = (exercise: Exercise) => {
  const p = exercise.prescription;
  if (p.durationType === 'reps') return `${p.sets}x${p.reps}`;
  if (p.durationType === 'seconds') return `${p.sets}x${p.seconds} сек`;
  return `${p.minutes} мин`;
};

export const PlanListItem = ({ exercise }: { exercise: Exercise }) => (
  <View style={styles.row}>
    <Image source={{ uri: exercise.image }} style={styles.image} />
    <View style={{ flex: 1 }}>
      <Text style={styles.title}>{exercise.title}</Text>
      <Text style={styles.sub}>{getPrescription(exercise)}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#EAEFF8' },
  image: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#EFF3FA' },
  title: { fontSize: 17, fontWeight: '700', color: '#111A38' },
  sub: { marginTop: 2, color: '#5D6684', fontWeight: '600' }
});
