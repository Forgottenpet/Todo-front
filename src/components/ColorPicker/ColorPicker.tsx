import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

type ColorPickerProps = {
  label: string;
  value: string;
  colors: string[];
  onChange: (color: string) => void;
};

export function ColorPicker({ label, value, colors, onChange }: ColorPickerProps) {
  return (
    <Box className="gap-3">
      <Text className="text-xs font-bold uppercase text-slate-600">{label}</Text>
      <Box className="flex-row flex-wrap gap-3">
        {colors.map((color) => {
          const selected = color === value;

          return (
            <Pressable
              key={color}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChange(color)}
              className={`h-14 w-14 items-center justify-center rounded-2xl ${
                selected ? 'border-4 border-blue-100' : ''
              }`}
              style={{ backgroundColor: color }}>
              {selected ? <Text className="text-xl font-bold text-white">✓</Text> : null}
            </Pressable>
          );
        })}
      </Box>
    </Box>
  );
}
