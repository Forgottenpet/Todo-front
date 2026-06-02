import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { PrimaryButton } from '@/components/PrimaryButton';

type ErrorStateProps = {
  title?: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = 'Something went wrong',
  message,
  retryLabel = 'Try again',
  onRetry,
}: ErrorStateProps) {
  return (
    <Box className="items-center justify-center gap-4 rounded-3xl bg-red-50 p-6">
      <Box className="gap-2">
        <Text className="text-center text-lg font-bold text-red-700">{title}</Text>
        <Text className="text-center text-sm text-red-600">{message}</Text>
      </Box>
      {onRetry ? <PrimaryButton label={retryLabel} onPress={onRetry} variant="danger" /> : null}
    </Box>
  );
}
