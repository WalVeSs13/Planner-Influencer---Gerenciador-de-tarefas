import React from 'react';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#E85D9A',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: {
          display: 'none',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tarefas',
          tabBarLabel: 'Tarefas',
        }}
      />
      <Tabs.Screen
        name="options"
        options={{
          title: 'Opções',
          tabBarLabel: 'Opções',
        }}
      />
      {/* keep the explore route available but hide it from the tab bar */}
      <Tabs.Screen
        name="explore"
        options={{
          tabBarButton: () => null,
        }}
      />
    </Tabs>
  );
}
