import { ActivityIndicator } from 'react-native';

import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

type PrimaryButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
};

const variants = {
  primary: 'bg-blue-600',
  secondary: 'bg-blue-100',
  danger: 'bg-red-600',
};

const textVariants = {
  primary: 'text-white',
  secondary: 'text-blue-700',
  danger: 'text-white',
};

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
      className={`min-h-14 items-center justify-center rounded-2xl px-5 ${
        variants[variant]
      } ${isDisabled ? 'opacity-50' : 'active:opacity-80'}`}>
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? '#1D4ED8' : '#FFFFFF'} />
      ) : (
        <Text className={`text-base font-bold ${textVariants[variant]}`}>{label}</Text>
      )}
    </Pressable>
  );
}
