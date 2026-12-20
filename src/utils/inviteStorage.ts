/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Capacitor, registerPlugin } from '@capacitor/core';
import { secureStorage } from './crypto';
import {
  APK_FILE_NAME,
  getDeviceGenLockKey,
  getPhoneGenLockKey,
  normalizeInvitePhone,
} from './inviteGiftCodeEngine';

export interface InviteRewardEntry {
  dedupeKey: string;
  inviteeName: string;
  inviteePhoneKey: string;
  amount: number;
  status: 'pending' | 'credited';
  createdAt: string;
  creditedAt?: string;
}

export interface UserInviteState {
  inviterCodeCopyCount: number;
  hasBoundInviter: boolean;
  boundInviterName: string;
  boundInviterPhone: string;
  generatedGiftCodeForInviter: string;
  hasUsedOneTimeGiftGeneration: boolean;
  claimedRewards: InviteRewardEntry[];
  pendingInviteEarnings: number;
  creditedInviteEarnings: number;
}

interface PersistedInviteStore {
  usedKeys: string[];
  deviceBound?: {
    boundInviterName: string;
    boundInviterPhone: string;
    generatedGiftCodeForInviter: string;
    boundByPhoneKey: string;
  };
  users: Record<
    string,
    {
      inviterCodeCopyCount: number;
      hasBoundInviter: boolean;
      boundInviterName: string;
      boundInviterPhone: string;
      generatedGiftCodeForInviter: string;
      hasUsedOneTimeGiftGeneration: boolean;
      claimedRewards: InviteRewardEntry[];
    }
  >;
}

const STORAGE_KEY = 'gom_crypto_invite_store_v1';

// In-memory async mutex so rapid double-taps or concurrent calls cannot double-credit or bypass locks
let mutexChain: Promise<void> = Promise.resolve();

export async function withInviteMutex<T>(task: () => Promise<T> | T): Promise<T> {
  const prev = mutexChain;
  let release!: () => void;
  mutexChain = new Promise<void>((resolve) => {
    release = resolve;
  });
  await prev;
  try {
    return await task();
  } finally {
    release();
  }
}

function readStore(): PersistedInviteStore {
  try {
    const raw = secureStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { usedKeys: [], users: {} };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedInviteStore>;
    return {
      usedKeys: Array.isArray(parsed.usedKeys) ? parsed.usedKeys.filter((k) => typeof k === 'string') : [],
      deviceBound: parsed.deviceBound,
      users: parsed.users && typeof parsed.users === 'object' ? parsed.users : {},
    };
  } catch {
    return { usedKeys: [], users: {} };
  }
}

function writeStore(store: PersistedInviteStore): void {
  try {
    secureStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (err) {
    console.warn('[inviteStorage] Failed to persist store:', err);
  }
}

function getOrCreateUserBucket(store: PersistedInviteStore, phoneKey: string) {
  if (!store.users[phoneKey]) {
    store.users[phoneKey] = {
      inviterCodeCopyCount: 0,
      hasBoundInviter: false,
      boundInviterName: '',
      boundInviterPhone: '',
      generatedGiftCodeForInviter: '',
      hasUsedOneTimeGiftGeneration: false,
      claimedRewards: [],
    };
  }
  if (!Array.isArray(store.users[phoneKey].claimedRewards)) {
    store.users[phoneKey].claimedRewards = [];
  }
  return store.users[phoneKey];
}

export function getInviteUsedKeys(): Set<string> {
  const store = readStore();
  return new Set(store.usedKeys);
}

export function isInviteeGenerationLocked(phone: string): boolean {
  const store = readStore();
  const usedSet = new Set(store.usedKeys);
  const phoneKey = normalizeInvitePhone(phone);
  if (usedSet.has(getDeviceGenLockKey())) return true;
  if (phoneKey && usedSet.has(getPhoneGenLockKey(phoneKey))) return true;
  if (phoneKey && store.users[phoneKey]?.hasUsedOneTimeGiftGeneration) return true;
  return false;
}

export function getUserInviteState(phone: string): UserInviteState {
  const store = readStore();
  const phoneKey = normalizeInvitePhone(phone);
  const usedSet = new Set(store.usedKeys);
  const bucket = phoneKey ? store.users[phoneKey] : undefined;
  const deviceLocked = usedSet.has(getDeviceGenLockKey());
  const phoneLocked = Boolean(phoneKey && usedSet.has(getPhoneGenLockKey(phoneKey)));

  const claims = Array.isArray(bucket?.claimedRewards) ? bucket!.claimedRewards : [];
  const pendingInviteEarnings = claims
    .filter((c) => c.status === 'pending')
    .reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
  const creditedInviteEarnings = claims
    .filter((c) => c.status === 'credited')
    .reduce((sum, c) => sum + (Number(c.amount) || 0), 0);

  const hasBoundInviter = Boolean(
    bucket?.hasBoundInviter || (deviceLocked && store.deviceBound?.generatedGiftCodeForInviter)
  );
  const boundInviterName =
    bucket?.boundInviterName || store.deviceBound?.boundInviterName || '';
  const boundInviterPhone =
    bucket?.boundInviterPhone || store.deviceBound?.boundInviterPhone || '';
  const generatedGiftCodeForInviter =
    bucket?.generatedGiftCodeForInviter ||
    store.deviceBound?.generatedGiftCodeForInviter ||
    '';

  return {
    inviterCodeCopyCount: Math.max(0, bucket?.inviterCodeCopyCount || 0),
    hasBoundInviter,
    boundInviterName,
    boundInviterPhone,
    generatedGiftCodeForInviter,
    hasUsedOneTimeGiftGeneration: Boolean(
      deviceLocked || phoneLocked || bucket?.hasUsedOneTimeGiftGeneration
    ),
    claimedRewards: claims,
    pendingInviteEarnings: Math.round(pendingInviteEarnings * 100) / 100,
    creditedInviteEarnings: Math.round(creditedInviteEarnings * 100) / 100,
  };
}

export async function incrementInviterCopyCount(phone: string): Promise<number> {
  return withInviteMutex(() => {
    const phoneKey = normalizeInvitePhone(phone);
    if (!phoneKey) return 0;
    const store = readStore();
    const bucket = getOrCreateUserBucket(store, phoneKey);
    bucket.inviterCodeCopyCount = Math.max(0, bucket.inviterCodeCopyCount || 0) + 1;
    writeStore(store);
    return bucket.inviterCodeCopyCount;
  });
}

export async function commitOneTimeInviteeBinding(params: {
  inviteePhone: string;
  inviterName: string;
  inviterPhone: string;
  generatedGiftCode: string;
}): Promise<{ ok: boolean; reason?: string; state: UserInviteState }> {
  return withInviteMutex(() => {
    const phoneKey = normalizeInvitePhone(params.inviteePhone);
    if (!phoneKey) {
      return {
        ok: false,
        reason: 'Please sign in with a registered phone number first.',
        state: getUserInviteState(''),
      };
    }

    const store = readStore();
    const usedSet = new Set(store.usedKeys);
    const deviceKey = getDeviceGenLockKey();
    const phoneLock = getPhoneGenLockKey(phoneKey);
    const bucket = getOrCreateUserBucket(store, phoneKey);

    if (usedSet.has(deviceKey) || usedSet.has(phoneLock) || bucket.hasUsedOneTimeGiftGeneration) {
      return {
        ok: false,
        reason: 'This 1-time invitation reward code has already been generated on this device or account.',
        state: getUserInviteState(params.inviteePhone),
      };
    }

    bucket.hasBoundInviter = true;
    bucket.boundInviterName = params.inviterName;
    bucket.boundInviterPhone = params.inviterPhone;
    bucket.generatedGiftCodeForInviter = params.generatedGiftCode;
    bucket.hasUsedOneTimeGiftGeneration = true;

    store.deviceBound = {
      boundInviterName: params.inviterName,
      boundInviterPhone: params.inviterPhone,
      generatedGiftCodeForInviter: params.generatedGiftCode,
      boundByPhoneKey: phoneKey,
    };

    usedSet.add(deviceKey);
    usedSet.add(phoneLock);
    store.usedKeys = Array.from(usedSet);
    writeStore(store);

    return { ok: true, state: getUserInviteState(params.inviteePhone) };
  });
}

export async function commitGiftBonusClaim(params: {
  inviterPhone: string;
  dedupeKey: string;
  inviteeName: string;
  inviteePhoneKey: string;
  amount: number;
  creditImmediately: boolean;
}): Promise<{ ok: boolean; alreadyRedeemed?: boolean; entry?: InviteRewardEntry; state: UserInviteState }> {
  return withInviteMutex(() => {
    const phoneKey = normalizeInvitePhone(params.inviterPhone);
    const store = readStore();
    const usedSet = new Set(store.usedKeys);

    if (usedSet.has(params.dedupeKey)) {
      return {
        ok: false,
        alreadyRedeemed: true,
        state: getUserInviteState(params.inviterPhone),
      };
    }

    const bucket = getOrCreateUserBucket(store, phoneKey);
    const nowIso = new Date().toISOString();
    const entry: InviteRewardEntry = {
      dedupeKey: params.dedupeKey,
      inviteeName: params.inviteeName,
      inviteePhoneKey: params.inviteePhoneKey,
      amount: params.amount,
      status: params.creditImmediately ? 'credited' : 'pending',
      createdAt: nowIso,
      ...(params.creditImmediately ? { creditedAt: nowIso } : {}),
    };

    bucket.claimedRewards = [entry, ...bucket.claimedRewards];
    usedSet.add(params.dedupeKey);
    store.usedKeys = Array.from(usedSet);
    writeStore(store);

    return {
      ok: true,
      entry,
      state: getUserInviteState(params.inviterPhone),
    };
  });
}

export async function releasePendingInviteEarningsForPhone(
  phone: string
): Promise<{ releasedAmount: number; releasedCount: number; state: UserInviteState }> {
  return withInviteMutex(() => {
    const phoneKey = normalizeInvitePhone(phone);
    if (!phoneKey) {
      return { releasedAmount: 0, releasedCount: 0, state: getUserInviteState('') };
    }

    const store = readStore();
    const bucket = store.users[phoneKey];
    if (!bucket || !Array.isArray(bucket.claimedRewards)) {
      return { releasedAmount: 0, releasedCount: 0, state: getUserInviteState(phone) };
    }

    const pending = bucket.claimedRewards.filter((c) => c.status === 'pending');
    if (pending.length === 0) {
      return { releasedAmount: 0, releasedCount: 0, state: getUserInviteState(phone) };
    }

    const releasedAmount =
      Math.round(pending.reduce((sum, c) => sum + (Number(c.amount) || 0), 0) * 100) / 100;
    const nowIso = new Date().toISOString();
    bucket.claimedRewards = bucket.claimedRewards.map((c) =>
      c.status === 'pending' ? { ...c, status: 'credited', creditedAt: nowIso } : c
    );
    writeStore(store);

    return {
      releasedAmount,
      releasedCount: pending.length,
      state: getUserInviteState(phone),
    };
  });
}

export function getPendingInviteEarningsForPhone(phone: string): number {
  return getUserInviteState(phone).pendingInviteEarnings;
}

// --- Native Android Share Bridge (with Web Share / Clipboard fallback) ---

interface InviteSharePluginInterface {
  shareText(options: { text: string; title?: string }): Promise<{ shared: boolean }>;
  shareInstalledApk(options: {
    message: string;
    apkFileName?: string;
    title?: string;
  }): Promise<{ shared: boolean; usedFallback?: boolean }>;
}

const InviteShareNative = registerPlugin<InviteSharePluginInterface>('InviteShare');

export async function copyToClipboardSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export async function shareInviteText(
  text: string,
  title: string = 'Share GOM Invitation'
): Promise<{ shared: boolean; copied: boolean }> {
  const copied = await copyToClipboardSafe(text);

  if (Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android') {
    try {
      await InviteShareNative.shareText({ text, title });
      return { shared: true, copied };
    } catch {
      // Fallback to Web Share / clipboard below
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text });
      return { shared: true, copied };
    } catch {
      // User cancelled or unsupported
    }
  }

  return { shared: false, copied };
}

export async function shareInviteApkFile(
  message: string,
  title: string = 'Share GOM APK'
): Promise<{ shared: boolean; copied: boolean; usedFallback: boolean }> {
  const copied = await copyToClipboardSafe(message);

  if (Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android') {
    try {
      const res = await InviteShareNative.shareInstalledApk({
        message,
        apkFileName: APK_FILE_NAME,
        title,
      });
      return {
        shared: Boolean(res?.shared),
        copied,
        usedFallback: Boolean(res?.usedFallback),
      };
    } catch {
      const fallback = await shareInviteText(message, title);
      return { shared: fallback.shared, copied: fallback.copied, usedFallback: true };
    }
  }

  const fallback = await shareInviteText(message, title);
  return { shared: fallback.shared, copied: fallback.copied, usedFallback: true };
}
