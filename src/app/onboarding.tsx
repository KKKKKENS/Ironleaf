import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { ALL_EQUIPMENT, type Equipment, type Experience, type Goal, type Profile, type Units } from '@/core/types';
import { useApp } from '@/state/app-state';
import { Body, Button, Chip, Choice, Gap, Muted, Row, Screen, Title } from '@/ui/kit';

const STEPS = ['welcome', 'goal', 'exp', 'equip', 'days', 'minutes'] as const;

export default function Onboarding() {
  const { t, data, createPlan, updateSettings } = useApp();
  const prev = data.plan?.profile;
  const [step, setStep] = useState(prev ? 1 : 0);
  const [goal, setGoal] = useState<Goal | null>(prev?.goal ?? null);
  const [exp, setExp] = useState<Experience | null>(prev?.experience ?? null);
  const [equip, setEquip] = useState<Equipment[]>(prev?.equipment ?? []);
  const [days, setDays] = useState(prev?.daysPerWeek ?? 3);
  const [minutes, setMinutes] = useState<Profile['minutes']>(prev?.minutes ?? 45);
  const [units, setUnits] = useState<Units>(data.settings.units);

  const name = STEPS[step];
  const canNext = name === 'goal' ? !!goal : name === 'exp' ? !!exp : true;
  const last = step === STEPS.length - 1;

  const next = () => {
    if (!last) return setStep(step + 1);
    updateSettings({ units });
    createPlan({ goal: goal!, experience: exp!, equipment: equip, daysPerWeek: days, minutes });
    router.replace('/');
  };

  const toggle = (e: Equipment) => setEquip((cur) => (cur.includes(e) ? cur.filter((x) => x !== e) : [...cur, e]));

  const footer =
    name === 'welcome' ? (
      <Button title={t('onb.start')} onPress={next} />
    ) : (
      <Row>
        <Button kind="secondary" title={t('common.back')} onPress={() => (step > 1 || !prev ? setStep(step - 1) : router.back())} style={{ flex: 1 }} />
        <Button title={last ? t('onb.create') : t('common.next')} onPress={next} disabled={!canNext} style={{ flex: 2 }} />
      </Row>
    );

  return (
    <Screen footer={footer}>
      {name !== 'welcome' && <Muted>{`${step} / ${STEPS.length - 1}`}</Muted>}
      <Gap h={8} />

      {name === 'welcome' && (
        <View style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
          <Title style={{ fontSize: 40, lineHeight: 46 }}>🍃 {t('app.name')}</Title>
          <Title>{t('onb.welcome.title')}</Title>
          <Body>{t('onb.welcome.body')}</Body>
        </View>
      )}

      {name === 'goal' && (
        <View style={{ gap: 12 }}>
          <Title>{t('onb.goal.q')}</Title>
          {(['fatLoss', 'muscle', 'general'] as Goal[]).map((g) => (
            <Choice key={g} title={t(`goal.${g}`)} detail={t(`goal.${g}.d`)} selected={goal === g} onPress={() => setGoal(g)} />
          ))}
        </View>
      )}

      {name === 'exp' && (
        <View style={{ gap: 12 }}>
          <Title>{t('onb.exp.q')}</Title>
          {(['new', 'returning', 'some'] as Experience[]).map((x) => (
            <Choice key={x} title={t(`exp.${x}`)} detail={t(`exp.${x}.d`)} selected={exp === x} onPress={() => setExp(x)} />
          ))}
        </View>
      )}

      {name === 'equip' && (
        <View style={{ gap: 12 }}>
          <Title>{t('onb.equip.q')}</Title>
          <Muted>{t('onb.equip.hint')}</Muted>
          <Row style={{ flexWrap: 'wrap' }}>
            <Chip label={t('onb.equip.none')} selected={equip.length === 0} onPress={() => setEquip([])} />
            <Chip label={t('onb.equip.gym')} selected={equip.length === ALL_EQUIPMENT.length} onPress={() => setEquip([...ALL_EQUIPMENT])} />
          </Row>
          <Row style={{ flexWrap: 'wrap' }}>
            {ALL_EQUIPMENT.map((e) => (
              <Chip key={e} label={t(`equip.${e}`)} selected={equip.includes(e)} onPress={() => toggle(e)} />
            ))}
          </Row>
        </View>
      )}

      {name === 'days' && (
        <View style={{ gap: 12 }}>
          <Title>{t('onb.days.q')}</Title>
          <Muted>{t('onb.days.hint')}</Muted>
          <Row style={{ flexWrap: 'wrap' }}>
            {[2, 3, 4, 5, 6].map((d) => (
              <Chip key={d} label={String(d)} selected={days === d} onPress={() => setDays(d)} />
            ))}
          </Row>
        </View>
      )}

      {name === 'minutes' && (
        <View style={{ gap: 12 }}>
          <Title>{t('onb.minutes.q')}</Title>
          <Row>
            {([30, 45, 60] as const).map((m) => (
              <Chip key={m} label={t('common.min', { n: m })} selected={minutes === m} onPress={() => setMinutes(m)} />
            ))}
          </Row>
          <Gap />
          <Title style={{ fontSize: 20 }}>{t('onb.units.q')}</Title>
          <Row>
            {(['kg', 'lb'] as Units[]).map((u) => (
              <Chip key={u} label={u} selected={units === u} onPress={() => setUnits(u)} />
            ))}
          </Row>
        </View>
      )}
    </Screen>
  );
}
