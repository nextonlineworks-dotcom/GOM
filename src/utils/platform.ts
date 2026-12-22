/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Capacitor } from '@capacitor/core';

export type AndroidClientType = 'native_apk' | 'shortcut_pwa';

export interface PlatformEnvironment {
  isNativeApp: boolean;
  isNativeAndroid: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isStandalonePWA: boolean;
  /** Android user viewing the website in a browser tab OR an installed browser shortcut. */
  isAndroidWeb: boolean;
  /** Android user in a normal browser tab (must choose EITHER GOM.apk OR browser shortcut). */
  isAndroidBrowserTab: boolean;
  /** Android user inside an installed browser shortcut / PWA (cannot use/download Android APK). */
  isAndroidShortcutPWA: boolean;
  /** iPhone/iPad user inside Safari/browser tab (must install Home Screen shortcut for full access). */
  isIOSBrowserTab: boolean;
  /** True only in a normal non-iOS browser tab (never inside native APK, never inside shortcut PWA, never on iPhone). */
  canDownloadApkFromWebsite: boolean;
  /** 'native_apk' inside Capacitor Android APK, 'shortcut_pwa' inside Android installed browser shortcut, else null. */
  androidClientType: AndroidClientType | null;
}

export function getPlatformEnvironment(): PlatformEnvironment {
  const isNativeApp = Capacitor.isNativePlatform();
  const isNativeAndroid = isNativeApp && Capacitor.getPlatform() === 'android';

  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      isNativeApp,
      isNativeAndroid,
      isIOS: false,
      isAndroid: false,
      isStandalonePWA: false,
      isAndroidWeb: false,
      isAndroidBrowserTab: false,
      isAndroidShortcutPWA: false,
      isIOSBrowserTab: false,
      canDownloadApkFromWebsite: !isNativeApp,
      androidClientType: isNativeAndroid ? 'native_apk' : null,
    };
  }

  const ua = navigator.userAgent || '';
  const isIOS =
    (/iPad|iPhone|iPod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) &&
    !(window as unknown as { MSStream?: unknown }).MSStream;
  const isAndroid = /Android/i.test(ua) && !isIOS;

  const isStandalonePWA =
    !isNativeApp &&
    ((typeof window.matchMedia === 'function' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        window.matchMedia('(display-mode: minimal-ui)').matches)) ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
      (typeof document !== 'undefined' &&
        typeof document.referrer === 'string' &&
        document.referrer.startsWith('android-app://')));

  const isAndroidWeb = isAndroid && !isNativeApp;
  const isAndroidBrowserTab = isAndroidWeb && !isStandalonePWA;
  const isAndroidShortcutPWA = isAndroidWeb && isStandalonePWA;
  const isIOSBrowserTab = isIOS && !isNativeApp && !isStandalonePWA;
  const canDownloadApkFromWebsite = !isNativeApp && !isIOS && !isStandalonePWA;
  const androidClientType: AndroidClientType | null = isNativeAndroid
    ? 'native_apk'
    : isAndroidShortcutPWA
      ? 'shortcut_pwa'
      : null;

  return {
    isNativeApp,
    isNativeAndroid,
    isIOS,
    isAndroid,
    isStandalonePWA,
    isAndroidWeb,
    isAndroidBrowserTab,
    isAndroidShortcutPWA,
    isIOSBrowserTab,
    canDownloadApkFromWebsite,
    androidClientType,
  };
}

const ANDROID_BINDING_STORAGE_KEY = 'gom_android_client_bindings';

function normalizeClientBindingKeys(user: { id?: string; phoneNumber?: string }): string[] {
  const keys: string[] = [];
  const phoneDigits = String(user.phoneNumber || '').replace(/\D+/g, '');
  if (phoneDigits.length >= 9) keys.push(`phone:${phoneDigits.slice(-9)}`);
  const uid = String(user.id || '').trim().toLowerCase();
  if (uid) keys.push(`id:${uid}`);
  return keys;
}

function readLocalAndroidBindings(): Record<string, AndroidClientType> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(ANDROID_BINDING_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    const out: Record<string, AndroidClientType> = {};
    for (const [k, v] of Object.entries(parsed || {})) {
      if (v === 'native_apk' || v === 'shortcut_pwa') out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

function writeLocalAndroidBinding(keys: string[], clientType: AndroidClientType): void {
  if (typeof window === 'undefined') return;
  try {
    const current = readLocalAndroidBindings();
    for (const k of keys) current[k] = clientType;
    window.localStorage.setItem(ANDROID_BINDING_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors
  }
}

export function getCachedAndroidClientBinding(user: {
  id?: string;
  phoneNumber?: string;
  androidClientType?: AndroidClientType;
}): AndroidClientType | null {
  if (user.androidClientType === 'native_apk' || user.androidClientType === 'shortcut_pwa') {
    return user.androidClientType;
  }
  const map = readLocalAndroidBindings();
  for (const k of normalizeClientBindingKeys(user)) {
    if (map[k]) return map[k];
  }
  return null;
}

export async function checkAndBindAndroidClient(
  user: { id?: string; phoneNumber?: string; role?: string; androidClientType?: AndroidClientType },
  env: PlatformEnvironment = getPlatformEnvironment()
): Promise<{ allowed: boolean; conflict: boolean; boundType: AndroidClientType | null }> {
  if (user.role === 'admin' || !env.androidClientType) {
    return { allowed: true, conflict: false, boundType: user.androidClientType || null };
  }

  const targetType = env.androidClientType;
  const keys = normalizeClientBindingKeys(user);

  // Check backend binding first so enforcement works across sandboxed APK & shortcut PWA containers
  try {
    const res = await fetch('/api/android-client-binding', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user.id || '',
        phoneNumber: user.phoneNumber || '',
        clientType: targetType,
      }),
    });
    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      conflict?: boolean;
      boundType?: AndroidClientType;
    } | null;

    if (res.status === 409 || data?.conflict) {
      const bound = data?.boundType === 'native_apk' || data?.boundType === 'shortcut_pwa'
        ? data.boundType
        : targetType === 'native_apk'
          ? 'shortcut_pwa'
          : 'native_apk';
      writeLocalAndroidBinding(keys, bound);
      return { allowed: false, conflict: true, boundType: bound };
    }

    if (res.ok && data?.success) {
      writeLocalAndroidBinding(keys, targetType);
      return { allowed: true, conflict: false, boundType: targetType };
    }
  } catch {
    // Offline fallback: consult cached binding on this account/device
  }

  const cached = getCachedAndroidClientBinding(user);
  if (cached && cached !== targetType) {
    return { allowed: false, conflict: true, boundType: cached };
  }
  writeLocalAndroidBinding(keys, targetType);
  return { allowed: true, conflict: false, boundType: targetType };
}

export interface WebsiteApkMeta {
  available: boolean;
  versionName: string;
  sizeBytes: number;
}

export async function fetchWebsiteApkMeta(): Promise<WebsiteApkMeta> {
  for (const url of ['/app-release.json', '/api/app-release']) {
    try {
      const res = await fetch(url, { method: 'GET', cache: 'no-store' });
      if (!res.ok) continue;
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if (!ct.includes('application/json')) continue;
      const data = (await res.json()) as {
        available?: boolean;
        versionName?: string;
        sizeBytes?: number;
      };
      if (data && data.available) {
        return {
          available: true,
          versionName: String(data.versionName || ''),
          sizeBytes: Number(data.sizeBytes) || 0,
        };
      }
    } catch {
      // Try next metadata endpoint
    }
  }
  return { available: false, versionName: '', sizeBytes: 0 };
}

export async function startWebsiteApkDownload(): Promise<{
  ok: boolean;
  message: string;
}> {
  const env = getPlatformEnvironment();
  if (env.isNativeApp) {
    return {
      ok: false,
      message: 'You are already using the installed Android app.',
    };
  }
  if (env.isIOS) {
    return {
      ok: false,
      message: 'iPhone users can use the website directly or add it to the Home Screen.',
    };
  }
  if (env.isStandalonePWA) {
    return {
      ok: false,
      message:
        'You cannot download GOM.apk from an installed browser shortcut. Please open the website in Chrome to download the official APK.',
    };
  }

  const candidateUrls = ['/GOM.apk', '/api/download-apk'];
  let lastError = 'The Android APK is not published on the website yet. Please try again later.';
  let downloadUrl: string | null = null;

  for (const url of candidateUrls) {
    const controller = new AbortController();
    try {
      let res = await fetch(url, {
        method: 'HEAD',
        cache: 'no-store',
        signal: controller.signal,
      });
      if (res.status === 405 || res.status === 501) {
        res = await fetch(url, {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal,
        });
        controller.abort();
      }
      if (!res.ok) {
        if (res.status === 502) {
          lastError = 'Unable to download GOM.apk right now. Please try again shortly.';
        }
        continue;
      }
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if (ct.includes('text/html') || ct.includes('application/json')) {
        continue;
      }
      downloadUrl = url;
      break;
    } catch {
      controller.abort();
    }
  }

  if (!downloadUrl) {
    return { ok: false, message: lastError };
  }

  // Use a native same-origin HTTP download so Android Chrome shows live progress
  // and a 1-tap "Open" button right inside the browser.
  const link = document.createElement('a');
  link.href = downloadUrl;
  link.download = 'GOM.apk';
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();

  return {
    ok: true,
    message: 'Download started! Tap "Open" on your browser bar when it finishes to install right away.',
  };
}
