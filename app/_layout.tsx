import { Stack } from 'expo-router';
import { ThemeProvider } from '../src/contexts/ThemeContext';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="splash"
      >
        <Stack.Screen name="splash" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="create-task" />
        <Stack.Screen name="completed" />
        <Stack.Screen name="pending" />
        <Stack.Screen name="options" />
        <Stack.Screen name="credits" />
      </Stack>
    </ThemeProvider>
  );
}
