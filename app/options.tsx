import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { clearCompleted } from '../src/services/storage';
import { useTheme } from '../src/contexts/ThemeContext';

export default function Options() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleClearCompleted = async () => {
    await clearCompleted();
    router.back();
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000' : '#fff' },
      ]}
    >
      <View style={[styles.header]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text
          style={[
            styles.headerTitle,
            { color: isDark ? '#fff' : '#000' },
          ]}
        >
          Opções
        </Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          onPress={() => router.push('/completed')}
          style={[
            styles.button,
            { borderColor: '#81C784', borderWidth: 2 },
          ]}
        >
          <Text style={styles.buttonText}>✅ Tarefas Concluídas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/pending')}
          style={[
            styles.button,
            { borderColor: '#FDD835', borderWidth: 2 },
          ]}
        >
          <Text style={styles.buttonText}>⏳ Tarefas Pendentes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleClearCompleted}
          style={[
            styles.button,
            { borderColor: '#E85D9A', borderWidth: 2 },
          ]}
        >
          <Text style={styles.buttonText}>🧹 Limpar Concluídas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/credits')}
          style={[
            styles.button,
            { backgroundColor: '#f0f0f0' },
          ]}
        >
          <Text style={styles.buttonText}>ℹ️ Créditos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backIcon: {
    fontSize: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    padding: 20,
    gap: 14,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
});
