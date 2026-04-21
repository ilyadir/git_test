import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@/theme/colors';

export const ActionButtons = ({
  onSkip,
  onLike,
  onBuild,
  canBuild
}: {
  onSkip: () => void;
  onLike: () => void;
  onBuild: () => void;
  canBuild: boolean;
}) => (
  <View style={styles.wrap}>
    <View style={styles.row}>
      <TouchableOpacity style={styles.skip} onPress={onSkip}>
        <Text style={styles.skipText}>Пропустить</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.like} onPress={onLike}>
        <Text style={styles.likeText}>Подходит</Text>
      </TouchableOpacity>
    </View>
    <TouchableOpacity style={[styles.build, !canBuild && styles.disabled]} onPress={onBuild} disabled={!canBuild}>
      <Text style={styles.buildText}>Собрать тренировку</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  wrap: { gap: 12, marginTop: 16 },
  row: { flexDirection: 'row', gap: 12 },
  skip: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 16, alignItems: 'center' },
  like: { flex: 1, backgroundColor: colors.accent, borderRadius: 16, padding: 16, alignItems: 'center' },
  skipText: { color: colors.textPrimary, fontWeight: '600' },
  likeText: { color: colors.textPrimary, fontWeight: '700' },
  build: { backgroundColor: colors.textPrimary, borderRadius: 16, padding: 14, alignItems: 'center' },
  buildText: { color: '#fff', fontWeight: '700' },
  disabled: { opacity: 0.45 }
});
