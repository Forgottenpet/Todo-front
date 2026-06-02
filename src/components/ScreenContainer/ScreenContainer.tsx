import { SafeAreaView, ScrollView } from 'react-native';

import { Box } from '@/components/ui/box';

type ScreenContainerProps = {
  children: React.ReactNode;
  scroll?: boolean;
};

export function ScreenContainer({ children, scroll = false }: ScreenContainerProps) {
  if (scroll) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerClassName="px-5 pb-36 pt-6">
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <Box className="flex-1 px-5 pb-28 pt-6">{children}</Box>
    </SafeAreaView>
  );
}
