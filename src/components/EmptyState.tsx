import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const EmptyState = ({ title, actionText, onAction }: { title: string; actionText: string; onAction: () => void }) => (
  <View style={styles.wrap}>
    <Text style={styles.title}>{title}</Text>
    <TouchableOpacity style={styles.btn} onPress={onAction}>
      <Text style={styles.btnText}>{actionText}</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  wrap: { backgroundColor: '#fff', borderRadius: 24, padding: 24, marginTop: 30, alignItems: 'center', gap: 12 },
  title: { fontSize: 16, textAlign: 'center', color: '#111A38', fontWeight: '600' },
  btn: { backgroundColor: '#B7EA32', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  btnText: { fontWeight: '700', color: '#111A38' }
});
