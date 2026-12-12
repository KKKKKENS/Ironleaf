import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function Screen({ children, scroll = true, footer }: { children: ReactNode; scroll?: boolean; footer?: ReactNode }) {
  const c = useTheme();
  const inner = <View style={styles.inner}>{children}</View>;
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: c.background }]} edges={['top', 'left', 'right']}>
      {scroll ? <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">{inner}</ScrollView> : inner}
      {footer ? <View style={[styles.footer, { borderTopColor: c.border, backgroundColor: c.background }]}>{footer}</View> : null}
    </SafeAreaView>
  );
}

type TxtProps = { children: ReactNode; style?: StyleProp<TextStyle>; numberOfLines?: number };

export function Title({ children, style }: TxtProps) {
  const c = useTheme();
  return <Text style={[styles.title, { color: c.text }, style]}>{children}</Text>;
}
export function Heading({ children, style }: TxtProps) {
  const c = useTheme();
  return <Text style={[styles.heading, { color: c.text }, style]}>{children}</Text>;
}
export function Body({ children, style, numberOfLines }: TxtProps) {
  const c = useTheme();
  return <Text numberOfLines={numberOfLines} style={[styles.body, { color: c.text }, style]}>{children}</Text>;
}
export function Muted({ children, style, numberOfLines }: TxtProps) {
  const c = useTheme();
  return <Text numberOfLines={numberOfLines} style={[styles.muted, { color: c.textSecondary }, style]}>{children}</Text>;
}

export function Card({ children, style, onPress }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  const c = useTheme();
  const s = [styles.card, { backgroundColor: c.backgroundElement }, style];
  return onPress ? (
    <Pressable onPress={onPress} style={({ pressed }) => [...s, pressed && { opacity: 0.7 }]}>{children}</Pressable>
  ) : (
    <View style={s}>{children}</View>
  );
}

export function Button({ title, onPress, kind = 'primary', disabled, style }: {
  title: string; onPress: () => void; kind?: 'primary' | 'secondary' | 'danger' | 'ghost'; disabled?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const c = useTheme();
  const bg = kind === 'primary' ? c.accent : kind === 'secondary' ? c.backgroundSelected : 'transparent';
  const fg = kind === 'primary' ? c.accentText : kind === 'danger' ? c.danger : kind === 'ghost' ? c.accent : c.text;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: bg, opacity: disabled ? 0.4 : pressed ? 0.75 : 1 }, style]}>
      <Text style={[styles.buttonText, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

/** A large selectable option, used in onboarding. */
export function Choice({ title, detail, selected, onPress }: { title: string; detail?: string; selected: boolean; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.choice,
        { borderColor: selected ? c.accent : c.border, backgroundColor: selected ? c.accentSoft : c.background, opacity: pressed ? 0.8 : 1 },
      ]}>
      <Text style={[styles.choiceTitle, { color: c.text }]}>{title}</Text>
      {detail ? <Text style={[styles.muted, { color: c.textSecondary }]}>{detail}</Text> : null}
    </Pressable>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, { borderColor: selected ? c.accent : c.border, backgroundColor: selected ? c.accentSoft : 'transparent' }]}>
      <Text style={{ color: selected ? c.text : c.textSecondary, fontWeight: selected ? '600' : '400' }}>{label}</Text>
    </Pressable>
  );
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

export function Gap({ h = 12 }: { h?: number }) {
  return <View style={{ height: h }} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flexGrow: 1 },
  inner: { flex: 1, padding: 20, paddingBottom: 40, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  footer: { padding: 16, borderTopWidth: StyleSheet.hairlineWidth },
  title: { fontSize: 28, fontWeight: '700', lineHeight: 34 },
  heading: { fontSize: 18, fontWeight: '600', lineHeight: 24 },
  body: { fontSize: 16, lineHeight: 22 },
  muted: { fontSize: 14, lineHeight: 20 },
  card: { borderRadius: 14, padding: 16 },
  button: { minHeight: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  buttonText: { fontSize: 16, fontWeight: '600' },
  choice: { borderWidth: 1.5, borderRadius: 14, padding: 16, gap: 2 },
  choiceTitle: { fontSize: 17, fontWeight: '600' },
  chip: { borderWidth: 1, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
