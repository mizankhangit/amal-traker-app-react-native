import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>Step 1 Complete</Text>
        <Text style={styles.title}>Amal Tracker</Text>
        <Text style={styles.subtitle}>আমল ট্র্যাকার</Text>
        <Text style={styles.description}>
          Offline-first Expo (TypeScript) project structure is ready.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F5F0',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: '#E5E1D8',
  },
  badge: {
    backgroundColor: '#E6F4EE',
    color: '#0F5132',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#112A22',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0F5132',
    marginTop: 4,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#5C6B66',
    textAlign: 'center',
    lineHeight: 20,
  },
});
