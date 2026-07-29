import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';

import { colors } from '@/lib/theme';

// Navigation en pile (expo-router) : "/" = liste, "/note/[id]" = détail
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
        }}>
        <Stack.Screen name="index" options={{ title: '📝 Mes notes' }} />
        <Stack.Screen name="note/[id]" options={{ title: 'Détail de la note' }} />
      </Stack>
    </>
  );
}
