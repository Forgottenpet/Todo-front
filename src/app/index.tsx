import { Redirect } from 'expo-router';

import { LoadingState } from '@/components';
import { useAuth } from '@/hooks';

export default function IndexRoute() {
  const { initializing, isAuthenticated } = useAuth();

  if (initializing) {
    return <LoadingState message="Checking session..." />;
  }

  return <Redirect href={isAuthenticated ? '/(tabs)' : '/(auth)/login'} />;
}
