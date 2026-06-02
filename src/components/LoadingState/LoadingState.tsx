import { ActivityIndicator } from 'react-native';

import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <Box className="flex-1 items-center justify-center gap-3 p-6">
      <ActivityIndicator color="#2563EB" />
      <Text className="text-sm font-medium text-slate-500">{message}</Text>
    </Box>
  );
}
