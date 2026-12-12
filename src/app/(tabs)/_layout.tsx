import { Redirect, Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { useTheme } from '@/hooks/use-theme';
import { useApp } from '@/state/app-state';

type SymbolName = ComponentProps<typeof SymbolView>['name'];

function TabIcon({ name, color }: { name: SymbolName; color: ColorValue }) {
  return <SymbolView name={name} tintColor={color as string} size={24} />;
}

function icon(name: SymbolName) {
  const render = ({ color }: { color: ColorValue }) => <TabIcon name={name} color={color} />;
  return render;
}

export default function TabsLayout() {
  const { data, t } = useApp();
  const c = useTheme();
  if (!data.plan) return <Redirect href="/onboarding" />;
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: c.accent, tabBarStyle: { backgroundColor: c.background } }}>
      <Tabs.Screen name="index" options={{ title: t('tab.today'), tabBarIcon: icon({ ios: 'figure.strengthtraining.traditional', android: 'fitness_center', web: 'fitness_center' }) }} />
      <Tabs.Screen name="library" options={{ title: t('tab.library'), tabBarIcon: icon({ ios: 'list.bullet', android: 'list', web: 'list' }) }} />
      <Tabs.Screen name="progress" options={{ title: t('tab.progress'), tabBarIcon: icon({ ios: 'chart.line.uptrend.xyaxis', android: 'trending_up', web: 'trending_up' }) }} />
      <Tabs.Screen name="settings" options={{ title: t('tab.settings'), tabBarIcon: icon({ ios: 'gearshape', android: 'settings', web: 'settings' }) }} />
    </Tabs>
  );
}
