import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { getTasksByStatus, updateTask } from '../src/services/storage';
import { Task } from '../src/types/Task';
import { useTheme } from '../src/contexts/ThemeContext';
import TaskCard from '../src/components/TaskCard';

export default function CompletedTasks() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [tasks, setTasks] = useState<Task[]>([]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  async function load() {
    const data = await getTasksByStatus('done');
    setTasks(data);
  }

  async function toggleTaskStatus(id: string) {
    const task = tasks.find(t => t.id === id);
    if (task) {
      await updateTask(id, { status: 'pending' });
      load();
    }
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000' : '#fff' },
      ]}
    >
      <View style={[styles.header]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.backIcon, { color: isDark ? '#fff' : '#000' }]}>←</Text>
        </TouchableOpacity>
        <Text
          style={[
            styles.title,
            { color: isDark ? '#fff' : '#000' },
          ]}
        >
          ✅ Tarefas Concluídas
        </Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={
          <Text
            style={{
              color: isDark ? '#fff' : '#666',
              textAlign: 'center',
              marginTop: 40,
            }}
          >
            Nenhuma tarefa concluída
          </Text>
        }
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggleStatus={() => toggleTaskStatus(item.id)}
          />
        )}
      />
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
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
});
