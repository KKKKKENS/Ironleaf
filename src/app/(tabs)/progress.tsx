import { View } from 'react-native';

import { findExercise } from '@/core/exercises';
import { finished, weekStreak } from '@/core/history';
import { useApp } from '@/state/app-state';
import { AdBanner } from '@/monetization';
import { formatWeight, sessionName } from '@/ui/format';
import { Body, Card, Gap, Heading, Muted, Row, Screen, Title } from '@/ui/kit';

export default function Progress() {
  const { data, t, lang } = useApp();
  const list = finished(data.workouts).reverse();
  const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en', { month: 'short', day: 'numeric', weekday: 'short' });

  return (
    <Screen>
      <Title>{t('tab.progress')}</Title>
      <Gap />
      <Row>
        <Card style={{ flex: 1 }}>
          <Title>{list.length}</Title>
          <Muted>{t('prog.workouts')}</Muted>
        </Card>
        <Card style={{ flex: 1 }}>
          <Title>{weekStreak(data.workouts)}</Title>
          <Muted>{t('prog.streak')}</Muted>
        </Card>
      </Row>
      <AdBanner />
      <Gap h={20} />
      <Heading>{t('prog.history')}</Heading>
      <Gap h={8} />
      {list.length === 0 && <Muted>{t('prog.empty')}</Muted>}
      <View style={{ gap: 8 }}>
        {list.map((w) => (
          <Card key={w.id}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Heading>{sessionName(t, w.sessionKey)}</Heading>
              <Muted>{fmtDate(w.finishedAt!)}</Muted>
            </Row>
            <Gap h={4} />
            {w.entries
              .filter((e) => e.sets.some((s) => s.done))
              .map((e, i) => {
                const x = findExercise(e.exerciseId);
                const sets = e.sets.filter((s) => s.done);
                const desc = sets
                  .map((s) => (s.seconds !== undefined ? `${s.seconds}s` : s.weight !== undefined ? `${formatWeight(s.weight)}×${s.reps ?? 0}` : `×${s.reps ?? 0}`))
                  .join('  ');
                return (
                  <Body key={i} style={{ fontSize: 14 }} numberOfLines={1}>
                    {`${x ? x.name[lang] : e.exerciseId}  ·  ${desc}`}
                  </Body>
                );
              })}
          </Card>
        ))}
      </View>
    </Screen>
  );
}
