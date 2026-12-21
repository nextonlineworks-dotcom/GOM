/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Capacitor } from '@capacitor/core';

export interface PlatformEnvironment {
  isNativeApp: boolean;
  isNativeAndroid: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isStandalonePWA: boolean;
  /** Android user viewing the website in a browser tab OR an installed browser shortcut. */
  isAndroidWeb: boolean;
  /** Android user in a normal browser tab (allowed to download GOM.apk). */
  isAndroidBrowserTab: boolean;
  /** Android user inside an installed browser shortcut / PWA (blocked from downloading a second APK). */
  isAndroidShortcutPWA: boolean;
  /** iPhone/iPad user inside Safari/browser tab (must install Home Screen shortcut for full access). */
  isIOSBrowserTab: boolean;
  /** True only in a normal non-iOS browser tab (never inside native APK, never inside shortcut PWA, never on iPhone). */
  canDownloadApkFromWebsite: boolean;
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
  };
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
