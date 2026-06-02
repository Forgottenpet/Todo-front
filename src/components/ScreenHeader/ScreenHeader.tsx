import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export function ScreenHeader({
  title,
  subtitle,
  actionLabel,
  onActionPress,
}: ScreenHeaderProps) {
  return (
    <Box className="mb-6 flex-row items-start justify-between gap-4">
      <Box className="flex-1 gap-1">
        <Text className="text-3xl font-extrabold text-slate-950">{title}</Text>
        {subtitle ? <Text className="text-base text-slate-500">{subtitle}</Text> : null}
      </Box>

      {actionLabel ? (
        <Pressable
          accessibilityRole="button"
          onPress={onActionPress}
          className="rounded-full bg-blue-100 px-4 py-2 active:opacity-80">
          <Text className="text-sm font-bold text-blue-700">{actionLabel}</Text>
        </Pressable>
      ) : null}
    </Box>
  );
}
