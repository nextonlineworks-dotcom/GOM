/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FixedMaterialLevel, MaterialMode, User } from '../types';

export interface FixedMaterialLevelConfig {
  level: FixedMaterialLevel;
  title: string;
  rechargeAmount: number;
  orderCount: number;
  minTargetEarnings: number;
  totalCommission: number;
  orderRewards: number[];
  minWithdrawBankETB: number;
}

// Pre-Assigned Material mode has been removed; the system uses the standard 10-order cycle.
export const FIXED_MATERIAL_LEVELS: FixedMaterialLevelConfig[] = [];

export function getFixedLevelConfig(_level?: number | null): FixedMaterialLevelConfig | undefined {
  return undefined;
}

export function isFixedMaterialUser(_user?: Pick<User, 'materialMode' | 'fixedLevel'> | null): boolean {
  return false;
}

export function needsFixedLevelSelection(_user?: Pick<User, 'materialMode' | 'fixedLevel'> | null): boolean {
  return false;
}

export function getUserMaterialMode(_user?: Pick<User, 'materialMode' | 'fixedLevel'> | null): MaterialMode {
  return 'random';
}

export function getUserRequiredOrderCount(_user?: Pick<User, 'materialMode' | 'fixedLevel'> | null): number {
  return 10;
}

export function getUserMinWithdrawETB(
  _user?: Pick<User, 'materialMode' | 'fixedLevel'> | null,
  isTelebirr: boolean = false
): number {
  if (isTelebirr) return 50000;
  return 100000;
}

// Required invited users to reset into the next cycle:
// 1->2: 3, 2->3: 10, 3->4: 20, 4->5: 30, 5->6: 40, 6->7: 50,
// 7->8: 100, 8->9: 200, 9->10: 300, 10->11: 400, 11->12: 500, then +100 each cycle.
export const CYCLE_INVITE_THRESHOLDS = [3, 10, 20, 30, 40, 50, 100, 200, 300, 400, 500];

export function getRequiredInvitesForNextCycle(completedCycles: number = 0): number {
  const safeCycles = Math.max(0, Math.floor(Number(completedCycles) || 0));
  if (safeCycles < CYCLE_INVITE_THRESHOLDS.length) {
    return CYCLE_INVITE_THRESHOLDS[safeCycles];
  }
  return 500 + (safeCycles - (CYCLE_INVITE_THRESHOLDS.length - 1)) * 100;
}

export function getMatchedReferralCount(user: User, allUsers: User[] = []): number {
  const userPhoneDigits = (user.phoneNumber || '').replace(/[^0-9]/g, '');
  const userInviteCodeUpper = (user.inviteCode || '').trim().toUpperCase();
  return allUsers.filter(u => {
    if (u.id === user.id || !u.referredBy) return false;
    const ref = String(u.referredBy).trim();
    if (ref === user.id) return true;
    if (user.phoneNumber && ref === user.phoneNumber) return true;
    const refDigits = ref.replace(/[^0-9]/g, '');
    if (userPhoneDigits.length >= 6 && refDigits === userPhoneDigits) return true;
    if (userInviteCodeUpper && ref.toUpperCase() === userInviteCodeUpper) return true;
    return false;
  }).length;
}

export function getEffectiveInvitedCount(
  user: User,
  allUsers: User[] = [],
  claimedInviteRewardsCount: number = 0,
  claimedPhoneTails?: string[]
): number {
  const adminAddedCount = Array.isArray(user.adminInvitedMembers)
    ? user.adminInvitedMembers.length
    : 0;
  const claimedCount = Math.max(0, Math.floor(Number(claimedInviteRewardsCount) || 0));
  const storedReferralCount = Math.max(0, Math.floor(Number(user.referralCount) || 0));

  let uniqueRealInviteCount: number;
  if (claimedPhoneTails) {
    const claimedTailSet = new Set(claimedPhoneTails.filter(Boolean).map(t => t.slice(-4)));
    const userPhoneDigits = (user.phoneNumber || '').replace(/[^0-9]/g, '');
    const userInviteCodeUpper = (user.inviteCode || '').trim().toUpperCase();
    const extraMatchedCount = allUsers.filter(u => {
      if (u.id === user.id || !u.referredBy) return false;
      const ref = String(u.referredBy).trim();
      const refDigits = ref.replace(/[^0-9]/g, '');
      const isMatch =
        ref === user.id ||
        Boolean(user.phoneNumber && ref === user.phoneNumber) ||
        (userPhoneDigits.length >= 6 && refDigits === userPhoneDigits) ||
        Boolean(userInviteCodeUpper && ref.toUpperCase() === userInviteCodeUpper);
      if (!isMatch) return false;
      const tail = (u.phoneNumber || '').replace(/[^0-9]/g, '').slice(-4);
      return !tail || !claimedTailSet.has(tail);
    }).length;
    uniqueRealInviteCount = claimedCount + extraMatchedCount;
  } else {
    uniqueRealInviteCount = Math.max(claimedCount, getMatchedReferralCount(user, allUsers));
  }

  return Math.max(uniqueRealInviteCount + adminAddedCount, storedReferralCount);
}

export function hasWithdrawnInCurrentCycle(
  user: User,
  transactions: Array<{
    userId?: string;
    userPhone?: string;
    type?: string;
    status?: string;
    amount?: number;
    createdAt?: string;
  }> = []
): boolean {
  const userPhoneDigits = (user.phoneNumber || '').replace(/[^0-9]/g, '');
  const resetCutoffMs = user.lastCycleResetAt ? Date.parse(user.lastCycleResetAt) : NaN;
  return transactions.some(tx => {
    if (tx.type !== 'withdraw' || tx.status === 'rejected') return false;
    if (!(Number(tx.amount) > 0)) return false;
    const txPhoneDigits = (tx.userPhone || '').replace(/[^0-9]/g, '');
    const belongsToUser =
      tx.userId === user.id ||
      (userPhoneDigits.length >= 6 && txPhoneDigits === userPhoneDigits);
    if (!belongsToUser) return false;
    if (!isNaN(resetCutoffMs)) {
      const txMs = tx.createdAt ? Date.parse(tx.createdAt) : NaN;
      if (isNaN(txMs) || txMs < resetCutoffMs) return false;
    }
    return true;
  });
}

export interface CycleResetEligibility {
  currentCycle: number;
  nextCycle: number;
  completedOrders: number;
  requiredOrders: number;
  ordersCompleted: boolean;
  hasWithdrawnOnce: boolean;
  invitedCount: number;
  requiredInvites: number;
  invitesMet: boolean;
  canReset: boolean;
}

export function getCycleResetEligibility(
  user: User,
  allUsers: User[] = [],
  transactions: Array<{
    userId?: string;
    userPhone?: string;
    type?: string;
    status?: string;
    amount?: number;
    createdAt?: string;
  }> = [],
  claimedInviteRewardsCount: number = 0,
  claimedPhoneTails?: string[]
): CycleResetEligibility {
  const completedCycles = Math.max(0, Math.floor(Number(user.completedCycles) || 0));
  const requiredOrders = getUserRequiredOrderCount(user);
  const completedOrders = (user.completedOrderIds || []).length;
  const ordersCompleted = completedOrders >= requiredOrders;
  const hasWithdrawnOnce = hasWithdrawnInCurrentCycle(user, transactions);
  const invitedCount = getEffectiveInvitedCount(
    user,
    allUsers,
    claimedInviteRewardsCount,
    claimedPhoneTails
  );
  const requiredInvites = getRequiredInvitesForNextCycle(completedCycles);
  const invitesMet = invitedCount >= requiredInvites;

  return {
    currentCycle: completedCycles + 1,
    nextCycle: completedCycles + 2,
    completedOrders,
    requiredOrders,
    ordersCompleted,
    hasWithdrawnOnce,
    invitedCount,
    requiredInvites,
    invitesMet,
    canReset: ordersCompleted && hasWithdrawnOnce && invitesMet,
  };
}

const INVITED_FIRST_NAMES = [
  'Abebe', 'Tigist', 'Dawit', 'Hana', 'Yonas', 'Meron', 'Samuel', 'Kidist',
  'Biruk', 'Rahel', 'Daniel', 'Sara', 'Betelhem', 'Elias', 'Mekdes', 'Robel',
  'Selamawit', 'Natnael', 'Liya', 'Henok', 'Biniyam', 'Eden', 'Kirubel', 'Mahlet',
  'Nahom', 'Rediet', 'Solomon', 'Tsehay', 'Yonatan', 'Frehiwot', 'Kalkidan', 'Mikiyas',
  'Amanuel', 'Fikir', 'Bereket', 'Hiwot', 'Samson', 'Wubit', 'Tewodros', 'Saba',
  'Eyob', 'Meseret', 'Kaleb', 'Ruth', 'Getnet', 'Yeshi', 'Abel', 'Lulit',
  'Tadesse', 'Genet', 'Fikru', 'Almaz', 'Zelalem', 'Aster', 'Temesgen', 'Eyerusalem',
];

const INVITED_LAST_NAMES = [
  'Kebede', 'Mengistu', 'Tadesse', 'Girma', 'Bekele', 'Alemu', 'Desta', 'Solomon',
  'Haile', 'Negash', 'Wolde', 'Fekadu', 'Zerihun', 'Tesfaye', 'Abate', 'Getachew',
  'Kassa', 'Yohannes', 'Assefa', 'Gebre', 'Mekonnen', 'Berhanu', 'Demissie', 'Worku',
  'Shiferaw', 'Lemma', 'Mulugeta', 'Tilahun', 'Dagne', 'Belay', 'Ayele', 'Kiflu',
  'Fisseha', 'Bogale', 'Gashaw', 'Adane', 'Nega', 'Tsegaye', 'Melaku', 'Mamo',
];

export function generateRandomInvitedMembers(
  count: number,
  options?: {
    existingNames?: string[];
    amount?: number;
    status?: 'pending' | 'credited';
    seed?: string;
    deterministic?: boolean;
  }
): Array<{
  id: string;
  name: string;
  phoneTail: string;
  amount: number;
  status: 'pending' | 'credited';
  createdAt: string;
}> {
  const safeCount = Math.max(0, Math.min(500, Math.floor(Number(count) || 0)));
  if (safeCount === 0) return [];

  const amount = options?.amount ?? 500;
  const status = options?.status ?? 'pending';
  const usedNames = new Set((options?.existingNames || []).map(n => n.toLowerCase()));
  const seedStr = options?.seed || `${Date.now()}`;
  const deterministic = Boolean(options?.deterministic);

  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const nextRand = () => {
    if (!deterministic) return Math.random();
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    return ((hash >>> 0) % 100000) / 100000;
  };

  const nowMs = Date.now();
  const entries = [];
  for (let i = 0; i < safeCount; i++) {
    let candidate = '';
    for (let attempt = 0; attempt < 12; attempt++) {
      const fIdx = Math.floor(nextRand() * INVITED_FIRST_NAMES.length);
      const lIdx = Math.floor(nextRand() * INVITED_LAST_NAMES.length);
      const name = `${INVITED_FIRST_NAMES[fIdx]} ${INVITED_LAST_NAMES[lIdx]}`;
      if (!usedNames.has(name.toLowerCase())) {
        candidate = name;
        break;
      }
    }
    if (!candidate) {
      const fIdx = Math.floor(nextRand() * INVITED_FIRST_NAMES.length);
      const lIdx = Math.floor(nextRand() * INVITED_LAST_NAMES.length);
      const initial = String.fromCharCode(65 + Math.floor(nextRand() * 26));
      candidate = `${INVITED_FIRST_NAMES[fIdx]} ${initial}. ${INVITED_LAST_NAMES[lIdx]}`;
    }
    usedNames.add(candidate.toLowerCase());

    const phoneTail = String(1000 + Math.floor(nextRand() * 9000));
    const offsetMinutes = deterministic ? (i + 1) * 47 : Math.floor(nextRand() * 240);
    const createdAt = new Date(nowMs - offsetMinutes * 60 * 1000).toISOString();
    const id = deterministic
      ? `team-gen-${seedStr}-${i}`
      : `adm-inv-${nowMs}-${i}-${Math.floor(Math.random() * 10000)}`;

    entries.push({
      id,
      name: candidate,
      phoneTail,
      amount,
      status,
      createdAt,
    });
  }
  return entries;
}


