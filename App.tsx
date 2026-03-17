import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text } from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>Mobile Operations</Text>
        <Text style={styles.title}>Store Assistant</Text>
        <Text style={styles.subtitle}>A field-friendly experience for task execution, alerts, and associate readiness.</Text>
        <HomeScreen />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#081120' },
  content: { padding: 24, gap: 18 },
  eyebrow: { color: '#94A3B8', letterSpacing: 2, textTransform: 'uppercase' },
  title: { color: '#F8FAFC', fontSize: 38, fontWeight: '700' },
  subtitle: { color: '#CBD5E1', fontSize: 16, lineHeight: 24 }
});
