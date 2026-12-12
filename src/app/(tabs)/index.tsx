import { router } from 'expo-router';
import { View } from 'react-native';

import { getExercise } from '@/core/exercises';
import { lastEntry, lastFinishedIndex, weekStreak, workoutsThisWeek } from '@/core/history';
import { nextSessionIndex } from '@/core/planner';
import { nextTarget } from '@/core/progression';
import { useTheme } from '@/hooks/use-theme';
import { AdBanner } from '@/monetization';
import { useApp } from '@/state/app-state';
import { sessionName, targetLine, whyLine } from '@/ui/format';
import { Body, Button, Card, Gap, Heading, Muted, Row, Screen, Title } from '@/ui/kit';

export default function Today() {
  const { data, t, lang, startWorkout } = useApp();
  const c = useTheme();
  const plan = data.plan;
  if (!plan) return null;

  const index = nextSessionIndex(plan, lastFinishedIndex(data.workouts));
  const session = plan.sessions[index];
  const streak = weekStreak(data.workouts);
  const unit = data.settings.units;

  const go = () => {
    if (startWorkout()) router.push('/workout');
  };

  return (
    <Screen footer={<Button title={data.active ? t('today.resume') : t('today.start')} onPress={go} />}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Muted>{streak > 0 ? `🔥 ${t('today.streak', { n: streak })}` : t('today.streak0')}</Muted>
        <Muted>{t('today.thisWeek', { n: workoutsThisWeek(data.workouts), d: plan.profile.daysPerWeek })}</Muted>
      </Row>
      <Gap h={16} />
      <Muted>{t('today.next')}</Muted>
      <Title>{sessionName(t, session.key)}</Title>
      <Gap />

      <View style={{ gap: 10 }}>
        {session.slots.map((slot) => {
          const x = getExercise(slot.exerciseId);
          const target = nextTarget(slot, lastEntry(data.workouts, slot.exerciseId), unit, plan.profile.equipment);
          return (
            <Card key={slot.exerciseId} onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: x.id } })}>
              <Heading>{x.name[lang]}</Heading>
              <Body style={{ color: c.accent, fontWeight: '600', marginTop: 2 }}>{targetLine(t, slot, target, x, unit)}</Body>
              <Muted style={{ marginTop: 4 }}>{whyLine(t, target, x, lang)}</Muted>
            </Card>
          );
        })}
      </View>

      <Gap h={24} />
      <Heading>{t('today.plan')}</Heading>
      <Muted>{t('today.rotationHint')}</Muted>
      <Gap h={8} />
      <Row style={{ flexWrap: 'wrap' }}>
        {plan.sessions.map((s, i) => (
          <View
            key={s.key}
            style={{
              paddingVertical: 6,
              paddingHorizontal: 12,
              borderRadius: 999,
              backgroundColor: i === index ? c.accentSoft : c.backgroundElement,
              borderWidth: 1,
              borderColor: i === index ? c.accent : 'transparent',
            }}>
            <Muted style={{ color: i === index ? c.text : c.textSecondary }}>{`${i + 1}. ${sessionName(t, s.key)}`}</Muted>
          </View>
        ))}
      </Row>
      <Gap h={16} />
      <AdBanner />
    </Screen>
  );
}
