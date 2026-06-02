import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import {
  ErrorState,
  MetadataCard,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
  StatCard,
  Surface,
  TagPill,
} from '@/components';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { useAuth, useTaskLists } from '@/hooks';

export default function ProfileScreen() {
  const { loading, logout, user } = useAuth();
  const {
    error: listsError,
    lists,
    refresh,
    refreshing,
  } = useTaskLists();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const totalTasks = lists.reduce((sum, list) => sum + list.totalTasks, 0);
  const completedTasks = lists.reduce((sum, list) => sum + list.completedTasks, 0);
  const progress =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <ScreenContainer scroll>
      <ScreenHeader
        title="About"
        subtitle="Project overview, profile, and session controls."
      />

      <Box className="mb-6">
        <SectionHeader title="About the project" />
        <Surface className="gap-4">
          <Box className="flex-row flex-wrap gap-2">
            <TagPill label="React Native" color="#DBEAFE" />
            <TagPill label="Expo" color="#EDE9FE" />
            <TagPill label="Firebase Auth" color="#FEF3C7" />
            <TagPill label="Axios API" color="#D1FAE5" />
          </Box>

          <Box className="gap-2">
            <Text className="text-2xl font-extrabold text-slate-950">EduTask</Text>
            <Text className="text-base leading-6 text-slate-500">
              A mobile task manager for academic lists, coursework, and personal study
              routines. This app uses Expo Router, reusable components, Firebase
              Authentication, JWT authorization, and Axios services connected to the
              backend.
            </Text>
          </Box>
        </Surface>
      </Box>

      <Box className="mb-6">
        <SectionHeader title="About me" />
        <Surface className="gap-4">
          <Box className="flex-row items-center gap-4">
            <Box className="h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
              <Text className="text-xl font-extrabold text-blue-700">
                {(user?.name ?? 'User').slice(0, 2).toUpperCase()}
              </Text>
            </Box>
            <Box className="flex-1">
              <Text className="text-xs font-bold uppercase text-blue-600">Architect</Text>
              <Text className="text-lg font-extrabold text-slate-950">
                {user?.name ?? 'Todo Mobile User'}
              </Text>
              <Text className="text-sm text-slate-500">
                {user?.email ?? 'Firebase authenticated user'}
              </Text>
            </Box>
          </Box>
        </Surface>
      </Box>

      {listsError ? (
        <Box className="mb-6">
          <ErrorState message={listsError} onRetry={refresh} />
        </Box>
      ) : null}

      <Box className="mb-6 flex-row gap-3">
        <StatCard value={lists.length} label="Lists" />
        <StatCard value={completedTasks} label="Done" />
      </Box>

      <Box className="mb-6 gap-3">
        <MetadataCard label="Overall progress" value={`${progress}% completed`} />
        <MetadataCard
          label="Session"
          value={user ? `Signed in as ${user.email}` : 'No active backend user'}
        />
        <MetadataCard label="Security" value="Firebase ID token + Axios interceptor" />
      </Box>

      <Surface className="gap-4">
        <Box className="gap-2">
          <Text className="text-lg font-extrabold text-slate-950">Session</Text>
          <Text className="text-sm leading-5 text-slate-500">
            Logout signs out from Firebase. Protected screens will send you back to the
            login flow.
          </Text>
        </Box>
        <PrimaryButton
          label="Logout"
          loading={loading || refreshing}
          variant="danger"
          onPress={logout}
        />
      </Surface>
    </ScreenContainer>
  );
}
