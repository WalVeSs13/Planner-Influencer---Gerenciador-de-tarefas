import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '../types/Task';

function formatDateToDisplay(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

interface TaskCardProps {
  task: Task;
  onPress?: () => void;
  onEdit?: () => void;
  onToggleStatus?: () => void;
}

export default function TaskCard({
  task,
  onPress,
  onEdit,
  onToggleStatus,
}: TaskCardProps) {
  const backgroundColor =
    task.status === 'done' ? '#81C784' : '#FDD835';
  const textColor = task.status === 'done' ? '#fff' : '#000';

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View
        style={[
          styles.card,
          { backgroundColor },
        ]}
      >
        <View style={styles.content}>
          <Text style={[styles.title, { color: textColor }]}>
            {task.title}
          </Text>
          {task.description && (
            <Text style={[styles.text, { color: textColor }]}>
              {task.description}
            </Text>
          )}
          {task.content && (
            <Text style={[styles.text, { color: textColor }]}>
              🎥 {task.content}
            </Text>
          )}
          {task.deadline && (
            <Text style={[styles.text, { color: textColor }]}>
              📅 {formatDateToDisplay(task.deadline)}
            </Text>
          )}
        </View>

        <TouchableOpacity onPress={onEdit} style={styles.editButton}>
          <Text style={styles.editIcon}>✏️</Text>
        </TouchableOpacity>
        {/* status badge inside card (bottom-right) */}
        <TouchableOpacity
          onPress={onToggleStatus}
          style={[
            styles.statusBadge,
            { backgroundColor: task.status === 'done' ? '#81C784' : '#FDD835' },
          ]}
        >
          <Text style={[styles.statusText, { color: task.status === 'done' ? '#fff' : '#000' }]}>
            {task.status === 'done' ? '✅' : '⏳'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    marginBottom: 4,
  },
  editButton: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIcon: {
    fontSize: 18,
  },
  statusBadge: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    elevation: 2,
  },
  statusText: {
    fontSize: 18,
    fontWeight: '600',
  },
});

