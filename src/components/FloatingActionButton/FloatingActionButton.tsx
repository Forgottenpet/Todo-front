import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

type FloatingActionButtonProps = {
  onPress?: () => void;
  label?: string;
};

export function FloatingActionButton({
  onPress,
  label = '+',
}: FloatingActionButtonProps) {
  return (
    <Pressable
      accessibilityLabel="Create"
      accessibilityRole="button"
      onPress={onPress}
      className="absolute bottom-28 right-6 h-14 w-14 items-center justify-center rounded-full bg-blue-600 active:opacity-80">
      <Text className="text-3xl font-medium leading-8 text-white">{label}</Text>
    </Pressable>
  );
}
