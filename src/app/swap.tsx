import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { getExercise } from '@/core/exercises';
import { alternatives, type SwapReason } from '@/core/planner';
import { useApp } from '@/state/app-state';
import { Body, Card, Choice, Gap, Heading, Muted, Screen } from '@/ui/kit';

export default function Swap() {
  const { entry } = useLocalSearchParams<{ entry: string }>();
  const { data, t, lang, swapExercise } = useApp();
  const [reason, setReason] = useState<SwapReason | null>(null);
  const ei = Number(entry);
  const current = data.active?.entries[ei];
  if (!current || !data.plan) return null;

  // "No equipment" means: only offer bodyweight; otherwise use what they told us they have.
  const owned = reason === 'noEquipment' ? [] : data.plan.profile.equipment;
  const alts = reason ? alternatives(current.exerciseId, owned, reason) : [];

  return (
    <Screen>
      <Muted>{getExercise(current.exerciseId).name[lang]}</Muted>
      <Heading>{t('swap.why')}</Heading>
      <Gap h={8} />
      <View style={{ gap: 10 }}>
        {(['noEquipment', 'tooHard', 'discomfort'] as SwapReason[]).map((r) => (
          <Choice key={r} title={t(`swap.${r}`)} selected={reason === r} onPress={() => setReason(r)} />
        ))}
      </View>
      {reason === 'discomfort' && (
        <>
          <Gap />
          <Muted>{t('swap.pain')}</Muted>
        </>
      )}
      <Gap h={20} />
      {reason && (
        <View style={{ gap: 10 }}>
          {alts.length === 0 && <Muted>{t('swap.none')}</Muted>}
          {alts.map((x) => (
            <Card
              key={x.id}
              onPress={() => {
                swapExercise(ei, x.id);
                router.back();
              }}>
              <Heading>{x.name[lang]}</Heading>
              <Body>{x.cues[lang][0]}</Body>
              <Muted>{t('lib.level', { n: x.level })}</Muted>
            </Card>
          ))}
        </View>
      )}
    </Screen>
  );
}
