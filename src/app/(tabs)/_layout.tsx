import { Redirect, Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { SymbolViewProps } from 'expo-symbols';
import type { ColorValue } from 'react-native';

import { LoadingState } from '@/components';
import { useAuth } from '@/hooks';

type TabIconProps = {
  color: ColorValue;
  focused: boolean;
  name: SymbolViewProps['name'];
};

function TabIcon({ color, focused, name }: TabIconProps) {
  return (
    <SymbolView
      name={name}
      size={focused ? 24 : 22}
      tintColor={color}
      weight={focused ? 'bold' : 'regular'}
    />
  );
}

export default function TabsLayout() {
  const { initializing, isAuthenticated } = useAuth();

  if (initializing) {
    return <LoadingState message="Checking session..." />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: 2,
        },
        tabBarItemStyle: {
          borderRadius: 22,
          paddingVertical: 6,
        },
        tabBarStyle: {
          position: 'absolute',
          left: 20,
          right: 20,
          bottom: 18,
          height: 70,
          borderTopWidth: 0,
          borderRadius: 30,
          backgroundColor: '#FFFFFF',
          paddingTop: 8,
          paddingBottom: 8,
          elevation: 0,
          shadowColor: 'transparent',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              color={color}
              focused={focused}
              name={{ ios: 'house.fill', android: 'home', web: 'home' }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              color={color}
              focused={focused}
              name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              color={color}
              focused={focused}
              name={{
                ios: 'person.crop.circle.fill',
                android: 'person',
                web: 'person',
              }}
            />
          ),
        }}
      />
    </Tabs>
  );
}
