import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { addTask, getTasks, updateTask } from '../src/services/storage';
import { useTheme } from '../src/contexts/ThemeContext';

export default function CreateTask() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { id } = useLocalSearchParams();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [deadline, setDeadline] = useState('');


  function formatDateToDisplay(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  function parseDateFromDisplay(dateString: string): string {
    if (!dateString) return '';
    const parts = dateString.split('/');
    if (parts.length !== 3) return '';
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const year = parseInt(parts[2], 10);
    const date = new Date(year, month, day);
    if (isNaN(date.getTime())) return '';
    return date.toISOString().split('T')[0];
  }

  useEffect(() => {
    if (id) {
      loadTask();
    }
  }, [id]);

  async function loadTask() {
    const tasks = await getTasks();
    const task = tasks.find(t => t.id === id);
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setContent(task.content || '');
      setDeadline(formatDateToDisplay(task.deadline || ''));
    }
  }

  function isValidDate(dateString: string): boolean {
    if (!dateString.trim()) return false;
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date.getTime());
  }

  function isPastDate(dateString: string): boolean {
    const parsedDate = parseDateFromDisplay(dateString);
    if (!parsedDate) return false;
    const date = new Date(parsedDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  }

  async function save() {
    if (!title.trim()) return;

    const parsedDeadline = parseDateFromDisplay(deadline);

    if (deadline.trim() && !parsedDeadline) {
      alert('Data inválida. Use o formato DD/MM/YYYY');
      return;
    }

    if (deadline.trim() && isPastDate(deadline)) {
      alert('Não é possível criar tarefa com data passada');
      return;
    }

    if (id) {
      await updateTask(id as string, {
        title,
        description,
        content,
        deadline: parsedDeadline,
      });
    } else {
      await addTask({
        id: Date.now().toString(),
        title,
        description,
        content,
        deadline: parsedDeadline,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
    }

    router.back();
  }

  return (
    <ScrollView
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
            styles.headerTitle,
            { color: isDark ? '#fff' : '#000' },
          ]}
        >
          {id ? 'Editar Tarefa' : 'Criar Tarefa'}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: isDark ? '#aaa' : '#666' }]}>
            Título
          </Text>
          <TextInput
            placeholder="Digite o título"
            style={[
              styles.input,
              {
                backgroundColor: isDark ? '#1a1a1a' : '#f0f0f0',
                color: isDark ? '#fff' : '#000',
              },
            ]}
            placeholderTextColor={isDark ? '#666' : '#999'}
            onChangeText={setTitle}
            value={title}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: isDark ? '#aaa' : '#666' }]}>
            Descrição
          </Text>
          <TextInput
            placeholder="Digite a descrição"
            style={[
              styles.input,
              {
                backgroundColor: isDark ? '#1a1a1a' : '#f0f0f0',
                color: isDark ? '#fff' : '#000',
              },
            ]}
            placeholderTextColor={isDark ? '#666' : '#999'}
            onChangeText={setDescription}
            value={description}
            multiline
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: isDark ? '#aaa' : '#666' }]}>
            Conteúdo
          </Text>
          <TextInput
            placeholder="conteúdo(ex:reels, shorts..)"
            style={[
              styles.input,
              {
                backgroundColor: isDark ? '#1a1a1a' : '#f0f0f0',
                color: isDark ? '#fff' : '#000',
              },
            ]}
            placeholderTextColor={isDark ? '#666' : '#999'}
            onChangeText={setContent}
            value={content}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: isDark ? '#aaa' : '#666' }]}>
            Prazo
          </Text>
          <TextInput
            placeholder="Digite o prazo (ex: 15/02/2026)"
            style={[
              styles.input,
              {
                backgroundColor: isDark ? '#1a1a1a' : '#f0f0f0',
                color: isDark ? '#fff' : '#000',
              },
            ]}
            placeholderTextColor={isDark ? '#666' : '#999'}
            onChangeText={setDeadline}
            value={deadline}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={save}>
          <Text style={styles.buttonText}>
            {id ? '💾 Atualizar Tarefa' : '➕ Criar Tarefa'}
          </Text>
        </TouchableOpacity>
      </View>


    </ScrollView>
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
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderRadius: 10,
    padding: 14,
    fontSize: 14,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#E85D9A',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
