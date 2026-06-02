import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

type FilterChipProps = {
  label: string;
  selected?: boolean;
  onPress: () => void;
};

export function FilterChip({ label, selected = false, onPress }: FilterChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      className={`rounded-full px-4 py-2 ${
        selected ? 'bg-blue-600' : 'bg-white'
      }`}>
      <Text
        className={`text-sm font-bold ${
          selected ? 'text-white' : 'text-slate-600'
        }`}>
        {label}
      </Text>
    </Pressable>
  );
}
