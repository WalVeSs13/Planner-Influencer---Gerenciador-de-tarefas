import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { clearCompleted } from '../../src/services/storage';
import { useTheme } from '../../src/contexts/ThemeContext';

export default function OptionsTab() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleClearCompleted = async () => {
    await clearCompleted();
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000' : '#fff' },
      ]}
    >
      <View style={[styles.header, { flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.backIcon, { color: isDark ? '#fff' : '#000' }]}>←</Text>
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
            { borderColor: '#81C784', borderWidth: 2, backgroundColor: 'transparent' },
          ]}
        >
          <Text style={[styles.buttonText, { color: isDark ? '#fff' : '#000' }]}>Tarefas Concluídas ✅ </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/pending')}
          style={[
            styles.button,
            { borderColor: '#FDD835', borderWidth: 2, backgroundColor: 'transparent' },
          ]}
        >
          <Text style={[styles.buttonText, { color: isDark ? '#fff' : '#000' }]}>Tarefas Pendentes ⏳</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleClearCompleted}
          style={[
            styles.button,
            { borderColor: '#E85D9A', borderWidth: 2, backgroundColor: 'transparent' },
          ]}
        >
          <Text style={[styles.buttonText, { color: isDark ? '#fff' : '#000' }]}>Limpar Concluídas 🧹</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/credits')}
          style={[
            styles.button,
            { borderColor: '#ddd', borderWidth: 1, backgroundColor: 'transparent' },
          ]}
        >
          <Text style={[styles.buttonText, { color: isDark ? '#fff' : '#000' }]}>Créditos ℹ️</Text>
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
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  backIcon: {
    fontSize: 20,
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
