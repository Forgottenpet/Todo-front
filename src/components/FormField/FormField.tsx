import { TextInput, TextInputProps } from 'react-native';

import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export function FormField({ label, error, className, ...props }: FormFieldProps) {
  return (
    <Box className="gap-2">
      <Text className="text-xs font-bold uppercase text-slate-600">{label}</Text>
      <TextInput
        placeholderTextColor="#94A3B8"
        className={`min-h-14 rounded-2xl border bg-white px-4 text-base text-slate-950 ${
          error ? 'border-red-300' : 'border-slate-200'
        } ${className ?? ''}`}
        {...props}
      />
      {error ? <Text className="text-sm text-red-500">{error}</Text> : null}
    </Box>
  );
}
