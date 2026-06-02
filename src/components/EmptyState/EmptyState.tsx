import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { PrimaryButton } from '@/components/PrimaryButton';

type EmptyStateProps = {
  title: string;
  message: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export function EmptyState({
  title,
  message,
  actionLabel,
  onActionPress,
}: EmptyStateProps) {
  return (
    <Box className="items-center justify-center gap-4 rounded-3xl bg-blue-50 p-6">
      <Box className="h-12 w-12 items-center justify-center rounded-2xl bg-blue-100">
        <Text className="text-xl font-bold text-blue-700">+</Text>
      </Box>
      <Box className="gap-2">
        <Text className="text-center text-lg font-bold text-slate-950">{title}</Text>
        <Text className="text-center text-sm text-slate-500">{message}</Text>
      </Box>
      {actionLabel ? (
        <PrimaryButton label={actionLabel} onPress={onActionPress} variant="secondary" />
      ) : null}
    </Box>
  );
}
