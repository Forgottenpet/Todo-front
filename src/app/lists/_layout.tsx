import { Redirect, Stack } from 'expo-router';

import { LoadingState } from '@/components';
import { useAuth } from '@/hooks';

export default function ListsLayout() {
  const { initializing, isAuthenticated } = useAuth();

  if (initializing) {
    return <LoadingState message="Checking session..." />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#F8FAFC',
        },
        headerTintColor: '#2563EB',
        headerTitleStyle: {
          color: '#0F172A',
          fontSize: 17,
          fontWeight: '800',
        },
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
        headerTitleAlign: 'left',
      }}>
      <Stack.Screen name="index" options={{ title: 'Task lists' }} />
      <Stack.Screen name="create" options={{ title: 'Create list' }} />
      <Stack.Screen name="[id]" options={{ title: 'List detail' }} />
      <Stack.Screen name="[id]/edit" options={{ title: 'Edit list' }} />
      <Stack.Screen name="[id]/tasks/create" options={{ title: 'Create task' }} />
      <Stack.Screen name="[id]/tasks/[taskId]" options={{ title: 'Task detail' }} />
      <Stack.Screen name="[id]/tasks/[taskId]/edit" options={{ title: 'Edit task' }} />
    </Stack>
  );
}
