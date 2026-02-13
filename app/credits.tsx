import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../src/contexts/ThemeContext';

export default function Credits() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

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
            styles.headerTitle,
            { color: isDark ? '#fff' : '#000' },
          ]}
        >
          Créditos
        </Text>
      </View>

      <View style={styles.content}>
        <View
          style={[
            styles.card,
            { backgroundColor: isDark ? '#1a1a1a' : '#f9f9f9' },
          ]}
        >
          <Text style={[styles.logo, { marginBottom: 16 }]}>🎀</Text>
          <Text
            style={[
              styles.appName,
              { color: isDark ? '#fff' : '#000' },
            ]}
          >
            Planner
          </Text>
          <Text style={styles.appNamePink}>Influencers</Text>

          <View style={styles.divider} />

          <Text
            style={[
              styles.creditText,
              { color: isDark ? '#fff' : '#000' },
            ]}
          >
            Desenvolvido por
          </Text>
          <Text
            style={[
              styles.devName,
              { color: isDark ? '#fff' : '#000' },
            ]}
          >
            Hellon Pereira Alves
          </Text>
          <Text
            style={[
              styles.devRole,
              { color: isDark ? '#aaa' : '#666' },
            ]}
          >
            Dev Mobile e Web
          </Text>

          <View style={styles.divider} />

          <Text
            style={[
              styles.footer,
              { color: isDark ? '#aaa' : '#666' },
            ]}
          >
            © 2026 Planner Influencer
          </Text>
        </View>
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
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  logo: {
    fontSize: 48,
  },
  appName: {
    fontSize: 20,
    fontWeight: '600',
  },
  appNamePink: {
    color: '#E85D9A',
    fontSize: 20,
    fontWeight: '700',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 16,
  },
  creditText: {
    fontSize: 14,
    marginBottom: 8,
  },
  devName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  devRole: {
    fontSize: 14,
  },
  footer: {
    fontSize: 12,
    marginTop: 8,
  },
});
