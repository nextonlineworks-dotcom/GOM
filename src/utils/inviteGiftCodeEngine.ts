/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { sha256 } from 'js-sha256';

export const INVITE_BONUS_AMOUNT = 200;
export const REWARD_UNIT = 'ETB';
export const APP_NAME = 'GOM';
export const APK_FILE_NAME = 'GOM.apk';
export const APK_DOWNLOAD_URL = 'https://gom.nextonlineworks.workers.dev/';
export const INVITER_PREFIX = 'GOM-INV-';
export const GIFT_PREFIX = 'GOM-GIFT-';
const INVITE_CRYPTO_SALT = 'GOM_INVITE_GIFT_HMAC_V1_2026_ETH_9X7K';
export const INVITER_MAC_BYTES = 4;
export const GIFT_MAC_BYTES = 6;

const INVITER_CODE_REGEX = /GOM-INV-[A-Za-z0-9_-]+/i;
const GIFT_CODE_REGEX = /GOM-GIFT-[A-Za-z0-9_-]+/i;

const KNOWN_COUNTRY_CODES = ['251', '254', '253', '252', '291', '211', '249', '971', '244', '86', '44', '1'];

const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder('utf-8', { fatal: false });

function sanitizeField(value: string, maxLen: number): string {
  return (value || '')
    .replace(/[|\r\n`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(b64url: string): Uint8Array | null {
  try {
    if (!b64url || !/^[A-Za-z0-9_-]+$/.test(b64url)) return null;
    let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4;
    if (pad === 1) return null;
    if (pad === 2) b64 += '==';
    else if (pad === 3) b64 += '=';
    const binary = atob(b64);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function sha256Bytes(input: string): Uint8Array {
  const buf = sha256.arrayBuffer(input);
  return new Uint8Array(buf);
}

function concatBytes(a: Uint8Array, b: Uint8Array): Uint8Array {
  const out = new Uint8Array(a.length + b.length);
  out.set(a, 0);
  out.set(b, a.length);
  return out;
}

/**
 * Normalizes a phone number by stripping non-digits, removing leading country
 * calling codes when >= 9 local digits remain, and trimming leading zeros.
 * Resolves local (09...) and international (+2519...) formats to the same key.
 */
export function normalizeInvitePhone(rawPhone: string): string {
  let digits = (rawPhone || '').replace(/\D/g, '');
  if (!digits) return '';

  // Remove international 00 prefix if present
  if (digits.startsWith('00') && digits.length > 10) {
    digits = digits.slice(2);
  }

  for (const cc of KNOWN_COUNTRY_CODES) {
    if (digits.startsWith(cc)) {
      const rest = digits.slice(cc.length).replace(/^0+/, '');
      if (rest.length >= 9) {
        return rest;
      }
    }
  }

  const trimmed = digits.replace(/^0+/, '');
  return trimmed || digits;
}

export function getDeviceGenLockKey(): string {
  return 'INVITE_GIFT_GEN_LOCK:DEVICE';
}

export function getPhoneGenLockKey(phone: string): string {
  const norm = normalizeInvitePhone(phone);
  return `INVITE_GIFT_GEN_LOCK:${norm}`;
}

export function getGiftClaimDedupeKey(inviteePhone: string): string {
  const norm = normalizeInvitePhone(inviteePhone);
  return `INVITE_GIFT:${norm}`;
}

export function extractInviterCode(rawInput: string): string | null {
  if (!rawInput) return null;
  const match = rawInput.match(INVITER_CODE_REGEX);
  if (!match) return null;
  const body = match[0].slice(INVITER_PREFIX.length);
  return body ? `${INVITER_PREFIX}${body}` : null;
}

export function extractGiftCode(rawInput: string): string | null {
  if (!rawInput) return null;
  const match = rawInput.match(GIFT_CODE_REGEX);
  if (!match) return null;
  const body = match[0].slice(GIFT_PREFIX.length);
  return body ? `${GIFT_PREFIX}${body}` : null;
}

export function generateInviterCode(params: {
  name: string;
  phone: string;
  rank?: string;
  copyCount?: number;
}): string {
  const cleanName = sanitizeField(params.name || 'GOM Member', 32) || 'GOM Member';
  const cleanPhone = sanitizeField(params.phone || '', 20);
  const cleanRank = sanitizeField(params.rank || 'M', 12) || 'M';
  const safeCopy = Math.max(0, Math.floor(params.copyCount || 0));

  const payload = `${cleanName}|${cleanPhone}|${cleanRank}|${safeCopy}`;
  const payloadBytes = utf8Encoder.encode(payload);
  const mac = sha256Bytes(`INV_V1:${payload}:${INVITE_CRYPTO_SALT}`).slice(0, INVITER_MAC_BYTES);
  return `${INVITER_PREFIX}${bytesToBase64Url(concatBytes(payloadBytes, mac))}`;
}

export type InviterVerifyResult =
  | {
      status: 'Valid';
      code: string;
      inviterName: string;
      inviterPhone: string;
      normalizedInviterPhone: string;
      rank: string;
      copyCount: number;
    }
  | {
      status: 'InvalidFormat';
      reason: string;
    }
  | {
      status: 'SelfInviteNotAllowed';
      inviterName: string;
      inviterPhone: string;
      normalizedInviterPhone: string;
    };

export function verifyInviterCode(
  rawInput: string,
  currentUserPhone: string
): InviterVerifyResult {
  const extracted = extractInviterCode(rawInput);
  if (!extracted) {
    return {
      status: 'InvalidFormat',
      reason: `Could not find a valid ${INVITER_PREFIX}... invitation code.`,
    };
  }

  const encoded = extracted.slice(INVITER_PREFIX.length);
  const rawBytes = base64UrlToBytes(encoded);
  if (!rawBytes || rawBytes.length <= INVITER_MAC_BYTES + 2) {
    return {
      status: 'InvalidFormat',
      reason: 'Invitation code is corrupted or incomplete.',
    };
  }

  const payloadBytes = rawBytes.slice(0, rawBytes.length - INVITER_MAC_BYTES);
  const receivedMac = rawBytes.slice(rawBytes.length - INVITER_MAC_BYTES);
  const payload = utf8Decoder.decode(payloadBytes);
  const expectedMac = sha256Bytes(`INV_V1:${payload}:${INVITE_CRYPTO_SALT}`).slice(0, INVITER_MAC_BYTES);

  if (!constantTimeEqual(receivedMac, expectedMac)) {
    return {
      status: 'InvalidFormat',
      reason: 'Invitation code verification failed. Please double-check the code.',
    };
  }

  const parts = payload.split('|');
  if (parts.length < 4) {
    return {
      status: 'InvalidFormat',
      reason: 'Invitation code payload is invalid.',
    };
  }

  const [inviterName, inviterPhone, rank, copyCountRaw] = parts;
  const normalizedInviterPhone = normalizeInvitePhone(inviterPhone);
  const normalizedSelf = normalizeInvitePhone(currentUserPhone);

  if (!normalizedInviterPhone) {
    return {
      status: 'InvalidFormat',
      reason: 'Invitation code does not contain a valid phone number.',
    };
  }

  if (normalizedSelf && normalizedSelf === normalizedInviterPhone) {
    return {
      status: 'SelfInviteNotAllowed',
      inviterName: inviterName || 'GOM Member',
      inviterPhone,
      normalizedInviterPhone,
    };
  }

  return {
    status: 'Valid',
    code: extracted,
    inviterName: inviterName || 'GOM Member',
    inviterPhone,
    normalizedInviterPhone,
    rank: rank || 'M',
    copyCount: Math.max(0, Number.parseInt(copyCountRaw, 10) || 0),
  };
}

export function generateGiftBonusCode(params: {
  inviterPhone: string;
  inviteePhone: string;
  inviteeName: string;
}): string {
  const inviterKey = normalizeInvitePhone(params.inviterPhone);
  const inviteeKey = normalizeInvitePhone(params.inviteePhone);
  const cleanInviteeName = sanitizeField(params.inviteeName || 'GOM Member', 32) || 'GOM Member';

  const payload = `${inviterKey}|${inviteeKey}|${cleanInviteeName}`;
  const payloadBytes = utf8Encoder.encode(payload);
  const mac = sha256Bytes(`GIFT_V1:${payload}:${INVITE_CRYPTO_SALT}`).slice(0, GIFT_MAC_BYTES);
  return `${GIFT_PREFIX}${bytesToBase64Url(concatBytes(payloadBytes, mac))}`;
}

export type GiftVerifyResult =
  | {
      status: 'Valid';
      code: string;
      canonicalDedupeKey: string;
      targetInviterPhoneKey: string;
      inviteePhoneKey: string;
      inviteeName: string;
    }
  | {
      status: 'InvalidFormat';
      reason: string;
    }
  | {
      status: 'NotForThisAccount';
      reason: string;
    }
  | {
      status: 'SelfReferralNotAllowed';
      reason: string;
    }
  | {
      status: 'AlreadyRedeemed';
      canonicalDedupeKey: string;
      inviteePhoneKey: string;
      inviteeName: string;
    };

export function verifyGiftBonusCode(
  rawInput: string,
  currentUserPhone: string,
  usedKeys: Iterable<string>
): GiftVerifyResult {
  const extracted = extractGiftCode(rawInput);
  if (!extracted) {
    return {
      status: 'InvalidFormat',
      reason: `Could not find a valid ${GIFT_PREFIX}... bonus code.`,
    };
  }

  const encoded = extracted.slice(GIFT_PREFIX.length);
  const rawBytes = base64UrlToBytes(encoded);
  if (!rawBytes || rawBytes.length <= GIFT_MAC_BYTES + 2) {
    return {
      status: 'InvalidFormat',
      reason: 'Gift bonus code is corrupted or incomplete.',
    };
  }

  const payloadBytes = rawBytes.slice(0, rawBytes.length - GIFT_MAC_BYTES);
  const receivedMac = rawBytes.slice(rawBytes.length - GIFT_MAC_BYTES);
  const payload = utf8Decoder.decode(payloadBytes);
  const expectedMac = sha256Bytes(`GIFT_V1:${payload}:${INVITE_CRYPTO_SALT}`).slice(0, GIFT_MAC_BYTES);

  if (!constantTimeEqual(receivedMac, expectedMac)) {
    return {
      status: 'InvalidFormat',
      reason: 'Gift bonus code verification failed. Please double-check the code.',
    };
  }

  const parts = payload.split('|');
  if (parts.length < 3) {
    return {
      status: 'InvalidFormat',
      reason: 'Gift bonus code payload is invalid.',
    };
  }

  const targetInviterPhoneKey = normalizeInvitePhone(parts[0]);
  const inviteePhoneKey = normalizeInvitePhone(parts[1]);
  const inviteeName = parts.slice(2).join(' ').trim() || 'GOM Member';
  const currentPhoneKey = normalizeInvitePhone(currentUserPhone);

  if (!targetInviterPhoneKey || !inviteePhoneKey) {
    return {
      status: 'InvalidFormat',
      reason: 'Gift bonus code is missing valid account details.',
    };
  }

  if (currentPhoneKey && inviteePhoneKey === currentPhoneKey) {
    return {
      status: 'SelfReferralNotAllowed',
      reason: 'You cannot redeem your own generated invitation gift code.',
    };
  }

  if (!currentPhoneKey || targetInviterPhoneKey !== currentPhoneKey) {
    return {
      status: 'NotForThisAccount',
      reason: 'This gift bonus code was issued for a different inviter phone number.',
    };
  }

  const canonicalDedupeKey = getGiftClaimDedupeKey(inviteePhoneKey);
  const usedSet = usedKeys instanceof Set ? usedKeys : new Set(usedKeys);
  if (usedSet.has(canonicalDedupeKey)) {
    return {
      status: 'AlreadyRedeemed',
      canonicalDedupeKey,
      inviteePhoneKey,
      inviteeName,
    };
  }

  return {
    status: 'Valid',
    code: extracted,
    canonicalDedupeKey,
    targetInviterPhoneKey,
    inviteePhoneKey,
    inviteeName,
  };
}

export function buildWebsiteShareMessage(inviterCode: string): string {
  return [
    `Join me on ${APP_NAME} and get a 1,500 ${REWARD_UNIT} registration bonus!`,
    `App link: ${APK_DOWNLOAD_URL}`,
    '',
    'How to claim your bonus & invitation:',
    `1. Open the link above, install ${APP_NAME}, and register to get your 1,500 ${REWARD_UNIT} registration bonus.`,
    '2. Go to My page and tap Invitation (Gift & Bonus Center).',
    '3. Under Invited by Someone?, paste my inviter code below.',
    '4. Tap Verify Inviter Code, then tap Generate 1-Time Gift Code for Inviter.',
    '5. Tap Send to Inviter (or copy the generated code and send it back to me).',
    '',
    'My Inviter Code (tap to copy):',
    `\`${inviterCode}\``,
  ].join('\n');
}

export function buildApkFileShareMessage(inviterCode: string): string {
  return [
    `Install the attached ${APK_FILE_NAME} file to join me on ${APP_NAME} and get a 1,500 ${REWARD_UNIT} registration bonus!`,
    '',
    'Follow these steps:',
    `1. Install and open the attached ${APK_FILE_NAME} app.`,
    `2. Register with your phone number to get your 1,500 ${REWARD_UNIT} registration bonus.`,
    '3. Go to My page and tap Invitation (Gift & Bonus Center).',
    '4. Under Invited by Someone?, paste my inviter code below.',
    '5. Tap Verify Inviter Code, then tap Generate 1-Time Gift Code for Inviter.',
    '6. Tap Send to Inviter (or copy the generated code and send it back to me).',
    '',
    'My Inviter Code (tap to copy):',
    `\`${inviterCode}\``,
  ].join('\n');
}

export function buildReturnGiftShareMessage(giftCode: string, inviterName: string): string {
  const safeName = sanitizeField(inviterName, 32) || 'friend';
  return [
    `Hi ${safeName}, I installed ${APP_NAME} using your invitation!`,
    '',
    `How to claim your ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT} bonus:`,
    '1. Copy the Gift Bonus Code below.',
    `2. Open ${APP_NAME}, go to My page, and tap Invitation.`,
    '3. Paste the code into Gift / Bonus Box and tap Redeem Bonus Code.',
    '4. Complete your assigned orders to add the bonus to your wallet.',
    '',
    'My Gift Bonus Code (tap to copy):',
    `\`${giftCode}\``,
  ].join('\n');
}
