import { StyleSheet, Text, View } from 'react-native';

const tasks = [
  { label: 'Open fulfillment queue', status: '12 pending' },
  { label: 'Price override review', status: '2 approvals' },
  { label: 'Localization QA spot-check', status: 'Ready' }
];

export function HomeScreen() {
  return (
    <View style={styles.grid}>
      {tasks.map((task) => (
        <View key={task.label} style={styles.card}>
          <Text style={styles.cardTitle}>{task.label}</Text>
          <Text style={styles.cardMeta}>{task.status}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 14 },
  card: {
    backgroundColor: '#132238',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#22344F'
  },
  cardTitle: { color: '#F8FAFC', fontSize: 18, fontWeight: '600' },
  cardMeta: { color: '#7DD3FC', marginTop: 6, fontSize: 14 }
});
