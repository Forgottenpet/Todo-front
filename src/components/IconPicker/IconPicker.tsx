import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

type IconOption = {
  label: string;
  value: string;
};

type IconPickerProps = {
  label: string;
  value: string;
  options: IconOption[];
  onChange: (value: string) => void;
};

export function IconPicker({ label, value, options, onChange }: IconPickerProps) {
  return (
    <Box className="gap-3">
      <Text className="text-xs font-bold uppercase text-slate-600">{label}</Text>
      <Box className="flex-row flex-wrap gap-3">
        {options.map((option) => {
          const selected = option.value === value;

          return (
            <Pressable
              key={option.value}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChange(option.value)}
              className={`min-h-12 rounded-2xl px-4 py-3 ${
                selected ? 'bg-blue-600' : 'bg-white'
              }`}>
              <Text
                className={`text-sm font-bold ${
                  selected ? 'text-white' : 'text-slate-600'
                }`}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </Box>
    </Box>
  );
}
