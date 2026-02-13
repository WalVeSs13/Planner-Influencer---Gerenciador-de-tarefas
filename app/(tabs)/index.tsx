import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { getTasks, updateTask } from '../../src/services/storage';
import { Task } from '../../src/types/Task';
import { useTheme } from '../../src/contexts/ThemeContext';
import TaskCard from '../../src/components/TaskCard';

export default function Home() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const [tasks, setTasks] = useState<Task[]>([]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  async function load() {
    const data = await getTasks();
    setTasks(data);
  }

  async function toggleTaskStatus(id: string) {
    const task = tasks.find(t => t.id === id);
    if (task) {
      const newStatus = task.status === 'pending' ? 'done' : 'pending';
      await updateTask(id, { status: newStatus });
      load();
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
      {/* HEADER COM LOGO E MENU */}
      <View style={[styles.header, { backgroundColor: isDark ? '#1a1a1a' : '#f9f9f9' }]}>
        <View style={styles.logoSection}>
          <Text style={styles.logoIcon}>🎀</Text>
          <Text style={[styles.logoText, { color: isDark ? '#fff' : '#000' }]}>
            Planner
          </Text>
          <Text style={styles.logoPink}>Influencers</Text>
        </View>

        <View style={styles.topIcons}>
          <TouchableOpacity onPress={() => router.push('/options')}>
            <Text style={[styles.icon, { color: isDark ? '#fff' : '#000' }]}>☰</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* LISTA DE TAREFAS */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={
          <Text style={{ color: isDark ? '#fff' : '#666', textAlign: 'center', marginTop: 40 }}>
            Nenhuma tarefa criada
          </Text>
        }
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggleStatus={() => toggleTaskStatus(item.id)}
            onEdit={() => router.push(`/create-task?id=${item.id}`)}
          />
        )}
      />

      {/* BOTÃO + */}
      <TouchableOpacity
        style={styles.plus}
        onPress={() => router.push('/create-task')}
      >
        <Text style={styles.plusText}>+</Text>
      </TouchableOpacity>

      {/* floating theme toggle at bottom-right */}
      <TouchableOpacity
        style={styles.themeToggle}
        onPress={toggleTheme}
      >
        <Text style={{ fontSize: 20 }}>🌗</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  logoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoIcon: {
    fontSize: 24,
  },
  logoText: {
    fontSize: 16,
    fontWeight: '600',
  },
  logoPink: {
    color: '#E85D9A',
    fontSize: 16,
    fontWeight: '700',
  },
  topIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  icon: { fontSize: 22 },
  plus: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#E85D9A',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '600',
  },
  themeToggle: {
    position: 'absolute',
    right: 20,
    bottom: 90,
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    elevation: 4,
  },
});
