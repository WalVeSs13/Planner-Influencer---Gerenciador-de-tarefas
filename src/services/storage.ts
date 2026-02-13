import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/Task';

const KEY = 'tasks';

export async function getTasks(): Promise<Task[]> {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export async function getTasksByStatus(status: 'pending' | 'done'): Promise<Task[]> {
  const tasks = await getTasks();
  return tasks.filter(task => task.status === status);
}

export async function addTask(task: Task) {
  const tasks = await getTasks();
  tasks.push(task);
  await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
}

export async function updateTask(id: string, updates: Partial<Task>) {
  const tasks = await getTasks();
  const index = tasks.findIndex(t => t.id === id);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates };
    await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
  }
}

export async function deleteTask(id: string) {
  const tasks = await getTasks();
  const filtered = tasks.filter(t => t.id !== id);
  await AsyncStorage.setItem(KEY, JSON.stringify(filtered));
}

export async function clearCompleted() {
  const tasks = await getTasks();
  const filtered = tasks.filter(t => t.status !== 'done');
  await AsyncStorage.setItem(KEY, JSON.stringify(filtered));
}
