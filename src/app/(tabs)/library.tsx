import { router } from 'expo-router';
import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { EXERCISES } from '@/core/exercises';
import { hasEquipment } from '@/core/planner';
import { useTheme } from '@/hooks/use-theme';
import { useApp } from '@/state/app-state';
import { Card, Chip, Gap, Heading, Muted, Row, Screen, Title } from '@/ui/kit';

export default function Library() {
  const { data, t, lang } = useApp();
  const c = useTheme();
  const [q, setQ] = useState('');
  const [mine, setMine] = useState(true);
  const owned = data.plan?.profile.equipment ?? [];
  const query = q.trim().toLowerCase();

  const list = EXERCISES.filter((x) => (!mine || hasEquipment(x, owned)))
    .filter((x) => !query || x.name.en.toLowerCase().includes(query) || x.name.zh.includes(q.trim()))
    .sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));

  return (
    <Screen>
      <Title>{t('tab.library')}</Title>
      <Gap h={10} />
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder={t('lib.search')}
        placeholderTextColor={c.textSecondary}
        clearButtonMode="while-editing"
        style={{ height: 44, borderRadius: 10, paddingHorizontal: 12, backgroundColor: c.backgroundElement, color: c.text, fontSize: 16 }}
      />
      <Gap h={10} />
      <Row>
        <Chip label={t('lib.mine')} selected={mine} onPress={() => setMine(!mine)} />
      </Row>
      <Gap h={10} />
      <View style={{ gap: 8 }}>
        {list.map((x) => (
          <Card key={x.id} onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: x.id } })} style={{ paddingVertical: 12 }}>
            <Heading>{x.name[lang]}</Heading>
            <Muted>{`${x.needs.length ? x.needs.map((n) => t(`equip.${n}`)).join(' + ') : t('lib.bodyweight')} · ${t('lib.level', { n: x.level })}`}</Muted>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
