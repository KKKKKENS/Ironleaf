import { router } from 'expo-router';
import { Alert, Platform, Share } from 'react-native';

import type { Units } from '@/core/types';
import type { LangSetting } from '@/i18n';
import { purchaseRemoveAds, restorePurchases } from '@/monetization';
import { useApp } from '@/state/app-state';
import { Body, Button, Card, Chip, Gap, Heading, Muted, Row, Screen, Title } from '@/ui/kit';

function ask(message: string, yes: string, no: string, onYes: () => void) {
  if (Platform.OS === 'web') {
    if (globalThis.confirm?.(message)) onYes();
  } else {
    Alert.alert('', message, [{ text: no, style: 'cancel' }, { text: yes, style: 'destructive', onPress: onYes }]);
  }
}

function notify(message: string) {
  if (Platform.OS === 'web') globalThis.alert?.(message);
  else Alert.alert('', message);
}

export default function Settings() {
  const { data, t, updateSettings, resetAll } = useApp();
  const s = data.settings;

  const buy = async () => {
    const r = await purchaseRemoveAds();
    if (r.ok) updateSettings({ premium: true });
    else if (r.reason === 'notConfigured') notify(t('set.soon'));
  };
  const restore = async () => {
    const r = await restorePurchases();
    if (r.ok) updateSettings({ premium: true });
    else if (r.reason === 'notConfigured') notify(t('set.soon'));
  };
  const exportData = () => {
    const json = JSON.stringify({ app: 'ironleaf', exportedAt: new Date().toISOString(), plan: data.plan, workouts: data.workouts }, null, 2);
    Share.share({ message: json }).catch(() => {});
  };

  return (
    <Screen>
      <Title>{t('tab.settings')}</Title>
      <Gap />

      <Heading>{t('set.plan')}</Heading>
      <Gap h={8} />
      <Button kind="secondary" title={t('set.redo')} onPress={() => ask(t('set.redo.q'), t('common.next'), t('common.cancel'), () => router.push('/onboarding'))} />

      <Gap h={20} />
      <Heading>{t('set.units')}</Heading>
      <Gap h={8} />
      <Row>
        {(['kg', 'lb'] as Units[]).map((u) => (
          <Chip key={u} label={u} selected={s.units === u} onPress={() => updateSettings({ units: u })} />
        ))}
      </Row>

      <Gap h={20} />
      <Heading>{t('set.language')}</Heading>
      <Gap h={8} />
      <Row>
        {(['auto', 'en', 'zh'] as LangSetting[]).map((l) => (
          <Chip key={l} label={l === 'auto' ? t('set.lang.auto') : l === 'en' ? 'English' : '简体中文'} selected={s.lang === l} onPress={() => updateSettings({ lang: l })} />
        ))}
      </Row>

      <Gap h={20} />
      <Card>
        <Heading>{t('set.premium')}</Heading>
        {s.premium ? (
          <Body>{t('set.premium.owned')}</Body>
        ) : (
          <>
            <Muted>{t('set.premium.d')}</Muted>
            <Gap h={10} />
            <Button title={t('set.premium')} onPress={buy} />
            <Button kind="ghost" title={t('set.restore')} onPress={restore} />
          </>
        )}
      </Card>

      <Gap h={20} />
      <Heading>{t('set.data')}</Heading>
      <Muted>{t('set.data.d')}</Muted>
      <Gap h={8} />
      <Button kind="secondary" title={t('set.export')} onPress={exportData} />
      <Gap h={8} />
      <Button kind="danger" title={t('set.reset')} onPress={() => ask(t('set.reset.q'), t('set.reset'), t('common.cancel'), () => { resetAll().then(() => router.replace('/onboarding')); })} />

      <Gap h={20} />
      <Heading>{t('set.about')}</Heading>
      <Muted>{t('set.disclaimer')}</Muted>
      <Gap h={6} />
      <Muted>{`Ironleaf 0.1.0 · ${t('set.openSource')}`}</Muted>
    </Screen>
  );
}
