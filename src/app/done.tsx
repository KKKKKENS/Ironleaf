import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { lastFinishedIndex } from '@/core/history';
import { nextSessionIndex } from '@/core/planner';
import { useApp } from '@/state/app-state';
import { sessionName } from '@/ui/format';
import { Body, Button, Card, Gap, Muted, Screen, Title } from '@/ui/kit';

export default function Done() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, t } = useApp();
  const w = data.workouts.find((x) => x.id === id);
  const plan = data.plan;
  if (!w || !plan) return null;

  const sets = w.entries.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0);
  const minutes = Math.max(1, Math.round((new Date(w.finishedAt!).getTime() - new Date(w.startedAt).getTime()) / 60000));
  const next = plan.sessions[nextSessionIndex(plan, lastFinishedIndex(data.workouts))];

  return (
    <Screen footer={<Button title={t('done.close')} onPress={() => router.replace('/')} />}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
        <Title style={{ fontSize: 56, lineHeight: 64 }}>🍃</Title>
        <Title>{t('done.title')}</Title>
        <Card>
          <Body>{t('done.sets', { n: sets })}</Body>
          <Body>{t('done.time', { n: minutes })}</Body>
        </Card>
        <Gap h={4} />
        <Muted>{t('done.next', { name: sessionName(t, next.key) })}</Muted>
      </View>
    </Screen>
  );
}
