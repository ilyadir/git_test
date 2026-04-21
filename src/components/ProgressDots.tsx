import { StyleSheet, View } from 'react-native';
import { colors } from '@/theme/colors';

export const ProgressDots = ({ current, total }: { current: number; total: number }) => (
  <View style={styles.row}>
    {Array.from({ length: total }).map((_, index) => (
      <View key={index} style={[styles.dot, index <= current ? styles.active : null]} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, justifyContent: 'center' },
  dot: { width: 8, height: 8, borderRadius: 99, backgroundColor: '#D6DBEA' },
  active: { backgroundColor: colors.accent }
});
