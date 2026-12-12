import { StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/state/app-state';

// Ads and the one-time "remove ads" purchase.
//
// Not wired to real SDKs yet: AdMob (react-native-google-mobile-ads) and RevenueCat
// (react-native-purchases) need the owner's account IDs and a native development build,
// so they cannot run in Expo Go. Until then:
// - in development, the banner shows a grey placeholder and the purchase toggles a local flag;
// - in production builds, no ad is shown and the purchase reports "not available yet".
//
// Rules to keep when wiring the real SDKs (see README → Monetization):
// - never show an ad during a workout; banner on Today/Progress only, interstitial at most
//   once after finishing a workout;
// - non-personalised ads only; never pass any workout or body data to an ad network;
// - show the consent form (Google UMP) where required before requesting ads.

export const ADS_CONFIGURED = false;
export const PURCHASES_CONFIGURED = false;

export function AdBanner() {
  const { data, t } = useApp();
  if (data.settings.premium) return null;
  if (!ADS_CONFIGURED && !__DEV__) return null;
  return (
    <View style={styles.banner} accessibilityLabel={t('ad.label')}>
      <Text style={styles.label}>{t('ad.label')} · 320×50</Text>
    </View>
  );
}

/** Call once after a finished workout. No-op until AdMob is configured. */
export async function maybeShowInterstitial(premium: boolean): Promise<void> {
  if (premium || !ADS_CONFIGURED) return;
}

export type PurchaseResult = { ok: true } | { ok: false; reason: 'notConfigured' | 'cancelled' | 'failed' };

export async function purchaseRemoveAds(): Promise<PurchaseResult> {
  if (!PURCHASES_CONFIGURED) return __DEV__ ? { ok: true } : { ok: false, reason: 'notConfigured' };
  return { ok: false, reason: 'notConfigured' };
}

export async function restorePurchases(): Promise<PurchaseResult> {
  return { ok: false, reason: 'notConfigured' };
}

const styles = StyleSheet.create({
  banner: {
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#9AA39E',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  label: { color: '#7A847F', fontSize: 12 },
});
