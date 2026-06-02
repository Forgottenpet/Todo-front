import { router } from 'expo-router';
import { useState } from 'react';

import {
  ErrorState,
  FormField,
  isValidPassword,
  PasswordField,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  Surface,
} from '@/components';
import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useAuth } from '@/hooks';

export default function RegisterScreen() {
  const { error, loading, register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordIsValid = isValidPassword(password);

  const handleRegister = async () => {
    await register(name.trim(), email.trim(), password);
  };

  return (
    <ScreenContainer scroll>
      <ScreenHeader
        title="Create account"
        subtitle="Register with Firebase and create your backend profile."
      />

      <Surface className="gap-5">
        <FormField
          label="Name"
          placeholder="Your name"
          value={name}
          onChangeText={setName}
        />

        <FormField
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <PasswordField
          label="Password"
          placeholder="Create a strong password"
          value={password}
          onChangeText={setPassword}
        />

        {error ? <ErrorState message={error} /> : null}

        <PrimaryButton
          label="Create account"
          loading={loading}
          disabled={!name.trim() || !email.trim() || !passwordIsValid}
          onPress={handleRegister}
        />

        <Box className="flex-row items-center justify-center gap-1">
          <Text className="text-sm text-slate-500">Already have an account?</Text>
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/(auth)/login')}
            className="px-1 py-2 active:opacity-70">
            <Text className="text-sm font-bold text-blue-600">
              Login
            </Text>
          </Pressable>
        </Box>
      </Surface>
    </ScreenContainer>
  );
}
