import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';

export const TagChip = ({ label }: { label: string }) => (
  <View style={styles.tag}>
    <Text style={styles.text}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  tag: {
    backgroundColor: '#EEF1F8',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  text: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600'
  }
});
