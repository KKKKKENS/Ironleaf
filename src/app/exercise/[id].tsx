import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { findExercise, imageUrl } from '@/core/exercises';
import { bestSet } from '@/core/history';
import { useTheme } from '@/hooks/use-theme';
import { useApp } from '@/state/app-state';
import { formatWeight } from '@/ui/format';
import { Body, Card, Gap, Heading, Muted, Row, Screen, Title } from '@/ui/kit';

export default function ExerciseDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, t, lang } = useApp();
  const c = useTheme();
  const x = findExercise(id);
  if (!x) return null;
  const best = bestSet(data.workouts, x.id);
  const img0 = imageUrl(x, 0);
  const img1 = imageUrl(x, 1);

  return (
    <Screen>
      <Stack.Screen options={{ title: x.name[lang] }} />
      <Title>{x.name[lang]}</Title>
      <Muted>{t('lib.level', { n: x.level })}</Muted>
      <Gap />
      {img0 && (
        <>
          <Row>
            <Image source={img0} style={{ flex: 1, aspectRatio: 1, borderRadius: 12, backgroundColor: c.backgroundElement }} contentFit="cover" transition={150} />
            {img1 && <Image source={img1} style={{ flex: 1, aspectRatio: 1, borderRadius: 12, backgroundColor: c.backgroundElement }} contentFit="cover" transition={150} />}
          </Row>
          <Muted style={{ fontSize: 11, marginTop: 4 }}>{t('lib.imageCredit')}</Muted>
          <Gap />
        </>
      )}
      <Heading>{t('lib.cues')}</Heading>
      <Gap h={6} />
      <View style={{ gap: 6 }}>
        {x.cues[lang].map((cue, i) => (
          <Body key={i}>{`${i + 1}. ${cue}`}</Body>
        ))}
      </View>
      <Gap />
      <Heading>{t('lib.needs')}</Heading>
      <Body>{x.needs.length ? x.needs.map((n) => t(`equip.${n}`)).join(' + ') : t('lib.bodyweight')}</Body>
      {best && (
        <>
          <Gap />
          <Card>
            <Muted>{t('lib.best')}</Muted>
            <Heading>
              {best.weight !== undefined
                ? `${formatWeight(best.weight)} ${best.unit ?? ''} × ${best.reps ?? 0}`
                : best.seconds !== undefined
                  ? `${best.seconds} s`
                  : `× ${best.reps ?? 0}`}
            </Heading>
          </Card>
        </>
      )}
    </Screen>
  );
}
