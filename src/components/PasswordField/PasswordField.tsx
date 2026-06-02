import { useMemo, useState } from 'react';
import { SymbolView } from 'expo-symbols';
import { TextInput, type TextInputProps } from 'react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

type PasswordFieldProps = Omit<TextInputProps, 'secureTextEntry'> & {
  label: string;
  showRequirements?: boolean;
};

type PasswordRequirement = {
  label: string;
  valid: boolean;
};

export function getPasswordRequirements(password: string): PasswordRequirement[] {
  return [
    {
      label: 'At least 8 characters',
      valid: password.length >= 8,
    },
    {
      label: 'One uppercase letter',
      valid: /[A-Z]/.test(password),
    },
    {
      label: 'One number',
      valid: /\d/.test(password),
    },
    {
      label: 'One special character',
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];
}

export function isValidPassword(password: string) {
  return getPasswordRequirements(password).every((item) => item.valid);
}

export function PasswordField({
  label,
  onBlur,
  onFocus,
  showRequirements = true,
  value,
  ...props
}: PasswordFieldProps) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const password = String(value ?? '');
  const requirements = useMemo(() => getPasswordRequirements(password), [password]);
  const shouldShowRequirements = showRequirements && focused && password.length > 0;

  return (
    <Box className="gap-2">
      <Text className="text-xs font-bold uppercase text-slate-600">{label}</Text>

      <Box className="min-h-14 flex-row items-center rounded-2xl border border-slate-200 bg-white">
        <TextInput
          {...props}
          value={password}
          secureTextEntry={!visible}
          placeholderTextColor="#94A3B8"
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          className="min-h-14 flex-1 px-4 text-base text-slate-950"
        />

        <Pressable
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
          accessibilityRole="button"
          onPress={() => setVisible((current) => !current)}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-blue-50 active:opacity-70">
          <SymbolView
            name={{
              ios: visible ? 'eye.slash.fill' : 'eye.fill',
              android: visible ? 'visibility_off' : 'visibility',
              web: visible ? 'visibility_off' : 'visibility',
            }}
            size={20}
            tintColor="#2563EB"
          />
        </Pressable>
      </Box>

      {shouldShowRequirements ? (
        <Box className="gap-2 rounded-2xl bg-slate-50 p-3">
          {requirements.map((item) => (
            <Box key={item.label} className="flex-row items-center gap-2">
              <Box
                className={`h-2.5 w-2.5 rounded-full ${
                  item.valid ? 'bg-emerald-500' : 'bg-red-500'
                }`}
              />
              <Text
                className={`text-sm font-semibold ${
                  item.valid ? 'text-emerald-700' : 'text-red-600'
                }`}>
                {item.label}
              </Text>
            </Box>
          ))}
        </Box>
      ) : null}
    </Box>
  );
}
