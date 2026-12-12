import * as Haptics from 'expo-haptics';
import { useKeepAwake } from 'expo-keep-awake';
import { router, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { getExercise } from '@/core/exercises';
import { lastEntry } from '@/core/history';
import { nextTarget } from '@/core/progression';
import type { Effort, SetLog } from '@/core/types';
import { useTheme } from '@/hooks/use-theme';
import { maybeShowInterstitial } from '@/monetization';
import { useApp } from '@/state/app-state';
import { sessionName, whyLine } from '@/ui/format';
import { Button, Card, Chip, Gap, Heading, Muted, Row, Screen, Title } from '@/ui/kit';

function confirm(message: string, onYes: () => void, yes: string, no: string) {
  if (Platform.OS === 'web') {
    if (globalThis.confirm?.(message)) onYes();
    return;
  }
  Alert.alert('', message, [{ text: no, style: 'cancel' }, { text: yes, style: 'destructive', onPress: onYes }]);
}

function useRest() {
  const [endAt, setEndAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!endAt) return;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= endAt) {
        setEndAt(null);
        if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      }
    }, 250);
    return () => clearInterval(id);
  }, [endAt]);
  const left = endAt ? Math.max(0, Math.ceil((endAt - now) / 1000)) : 0;
  return {
    left,
    active: !!endAt,
    start: (sec: number) => {
      const t = Date.now();
      setNow(t);
      setEndAt(t + sec * 1000);
    },
    stop: () => setEndAt(null),
  };
}

const num = (s: string): number | undefined => {
  const v = parseFloat(s.replace(',', '.'));
  return Number.isFinite(v) && v >= 0 ? v : undefined;
};

function NumBox({ value, onChange, label, done }: { value?: number; onChange: (v?: number) => void; label: string; done: boolean }) {
  const c = useTheme();
  const shown = value === undefined ? '' : String(value);
  const [text, setText] = useState(shown);
  const [prev, setPrev] = useState(shown);
  if (shown !== prev) {
    // The stored value changed from outside (swap, unit change): show it.
    setPrev(shown);
    setText(shown);
  }
  return (
    <TextInput
      accessibilityLabel={label}
      value={text}
      onChangeText={setText}
      onEndEditing={() => onChange(num(text))}
      onBlur={() => onChange(num(text))}
      placeholder={label}
      placeholderTextColor={c.textSecondary}
      keyboardType="decimal-pad"
      selectTextOnFocus
      style={[styles.input, { color: c.text, borderColor: c.border, backgroundColor: done ? c.accentSoft : c.background }]}
    />
  );
}

export default function Workout() {
  useKeepAwake();
  const { data, t, lang, updateSet, setEffort, finishWorkout, discardWorkout } = useApp();
  const c = useTheme();
  const rest = useRest();
  const w = data.active;
  const unit = data.settings.units;

  if (!w || !data.plan) {
    return (
      <Screen>
        <Button title={t('done.close')} onPress={() => router.replace('/')} />
      </Screen>
    );
  }
  const plan = data.plan;
  const doneSets = w.entries.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0);

  const tick = (ei: number, si: number, s: SetLog, restSec: number) => {
    const nowDone = !s.done;
    updateSet(ei, si, { done: nowDone });
    if (nowDone) {
      if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      rest.start(restSec);
    }
  };

  const finish = () => {
    const saved = finishWorkout();
    maybeShowInterstitial(data.settings.premium);
    if (saved) router.replace({ pathname: '/done', params: { id: saved.id } });
  };

  const discard = () =>
    confirm(t('wo.discard.q'), () => { discardWorkout(); router.replace('/'); }, t('wo.discard'), t('common.cancel'));

  const footer = rest.active ? (
    <Row style={{ justifyContent: 'space-between' }}>
      <View>
        <Muted>{t('wo.rest')}</Muted>
        <Title>{`${Math.floor(rest.left / 60)}:${String(rest.left % 60).padStart(2, '0')}`}</Title>
      </View>
      <Button kind="secondary" title={t('wo.skipRest')} onPress={rest.stop} />
    </Row>
  ) : (
    <Button title={t('wo.finish')} onPress={finish} disabled={doneSets === 0} />
  );

  return (
    <Screen footer={footer}>
      <Stack.Screen options={{ title: sessionName(t, w.sessionKey), headerRight: () => <Button kind="ghost" title={t('common.cancel')} onPress={discard} /> }} />
      <View style={{ gap: 14 }}>
        {w.entries.map((entry, ei) => {
          const x = getExercise(entry.exerciseId);
          const target = nextTarget(entry.slot, lastEntry(data.workouts, entry.exerciseId), unit, plan.profile.equipment);
          const allDone = entry.sets.every((s) => s.done);
          return (
            <Card key={`${ei}-${entry.exerciseId}`}>
              <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ flex: 1 }}>
                  <Heading>{x.name[lang]}</Heading>
                  <Muted>{whyLine(t, target, x, lang)}</Muted>
                </View>
                <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: x.id } })} hitSlop={10}>
                  <Text style={{ color: c.accent, fontWeight: '600' }}>{t('wo.howTo')}</Text>
                </Pressable>
              </Row>
              <Gap h={10} />
              {entry.sets.map((s, si) => (
                <Row key={si} style={{ marginBottom: 8 }}>
                  <Muted style={{ width: 52 }}>{t('wo.set', { n: si + 1 })}</Muted>
                  {x.load === 'weight' && (
                    <>
                      <NumBox label={t('wo.weight')} value={s.weight} done={s.done} onChange={(v) => updateSet(ei, si, { weight: v, unit })} />
                      <Muted>{unit}</Muted>
                    </>
                  )}
                  {x.load === 'time' ? (
                    <>
                      <NumBox label={t('wo.sec')} value={s.seconds} done={s.done} onChange={(v) => updateSet(ei, si, { seconds: v })} />
                      <Muted>s</Muted>
                    </>
                  ) : (
                    <>
                      <NumBox label={t('wo.reps')} value={s.reps} done={s.done} onChange={(v) => updateSet(ei, si, { reps: v })} />
                      <Muted>×</Muted>
                    </>
                  )}
                  <Pressable
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: s.done }}
                    onPress={() => tick(ei, si, s, entry.slot.restSec)}
                    style={[styles.check, { borderColor: c.accent, backgroundColor: s.done ? c.accent : 'transparent' }]}>
                    <Text style={{ color: s.done ? c.accentText : c.accent, fontSize: 18, fontWeight: '700' }}>✓</Text>
                  </Pressable>
                </Row>
              ))}
              {allDone && (
                <>
                  <Muted>{t('wo.effort.q')}</Muted>
                  <Gap h={6} />
                  <Row>
                    {(['easy', 'ok', 'hard'] as Effort[]).map((ef) => (
                      <Chip key={ef} label={`${ef === 'easy' ? '😌' : ef === 'ok' ? '🙂' : '😮‍💨'} ${t(`effort.${ef}`)}`} selected={entry.effort === ef} onPress={() => setEffort(ei, ef)} />
                    ))}
                  </Row>
                </>
              )}
              {!entry.sets.some((s) => s.done) && (
                <Pressable onPress={() => router.push({ pathname: '/swap', params: { entry: String(ei) } })} hitSlop={8} style={{ marginTop: 4 }}>
                  <Muted style={{ textDecorationLine: 'underline' }}>{t('wo.cant')}</Muted>
                </Pressable>
              )}
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { flex: 1, minWidth: 56, height: 44, borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, fontSize: 17, textAlign: 'center' },
  check: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
