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

export default function LoginScreen() {
  const { error, loading, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordIsValid = isValidPassword(password);

  const handleLogin = async () => {
    await login(email.trim(), password);
  };

  return (
    <ScreenContainer scroll>
      <ScreenHeader
        title="Welcome back"
        subtitle="Sign in with your Firebase account to continue."
      />

      <Surface className="gap-5">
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
          placeholder="Your password"
          value={password}
          onChangeText={setPassword}
        />

        {error ? <ErrorState message={error} /> : null}

        <PrimaryButton
          label="Login"
          loading={loading}
          disabled={!email.trim() || !passwordIsValid}
          onPress={handleLogin}
        />

        <Box className="flex-row items-center justify-center gap-1">
          <Text className="text-sm text-slate-500">No account yet?</Text>
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/(auth)/register' as never)}
            className="px-1 py-2 active:opacity-70">
            <Text className="text-sm font-bold text-blue-600">
              Create one
            </Text>
          </Pressable>
        </Box>
      </Surface>
    </ScreenContainer>
  );
}
