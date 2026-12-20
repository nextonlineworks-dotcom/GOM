/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FixedMaterialLevel, LockedOrderData, MaterialMode, User } from '../types';

export interface FixedMaterialLevelConfig {
  level: FixedMaterialLevel;
  title: string;
  rechargeAmount: number; // ETB
  orderCount: number;
  minTargetEarnings: number; // ETB ("above X")
  totalCommission: number; // ETB sum of orderRewards
  orderRewards: number[]; // ETB reward per sequential order (length === orderCount)
  minWithdrawBankETB: number; // Minimum bank withdrawal ETB once cycle finishes
}

export const FIXED_MATERIAL_LEVELS: FixedMaterialLevelConfig[] = [
  {
    level: 1,
    title: 'Level 1',
    rechargeAmount: 1600,
    orderCount: 5,
    minTargetEarnings: 45000,
    totalCommission: 46280,
    // Starts at 1,450 ETB on a 3,100 ETB Order 1 and compounds proportionally -> 46,280 ETB rewards (49,380 ETB final wallet)
    orderRewards: [1450, 3280, 7120, 13450, 20980],
    minWithdrawBankETB: 45000,
  },
  {
    level: 2,
    title: 'Level 2',
    rechargeAmount: 3500,
    orderCount: 7,
    minTargetEarnings: 85000,
    totalCommission: 86850,
    // Starts at 2,150 ETB on a 5,000 ETB Order 1 and compounds proportionally -> 86,850 ETB rewards (91,850 ETB final wallet)
    orderRewards: [2150, 3680, 6120, 9850, 14960, 21450, 28640],
    minWithdrawBankETB: 85000,
  },
  {
    level: 3,
    title: 'Level 3',
    rechargeAmount: 8000,
    orderCount: 10,
    minTargetEarnings: 140000,
    totalCommission: 143110,
    // Starts at 2,840 ETB on a 9,500 ETB Order 1 and compounds proportionally -> 143,110 ETB rewards (152,610 ETB final wallet)
    orderRewards: [2840, 3890, 5240, 6980, 9320, 12450, 16380, 21150, 27240, 37620],
    minWithdrawBankETB: 100000,
  },
  {
    level: 4,
    title: 'Level 4',
    rechargeAmount: 13500,
    orderCount: 12,
    minTargetEarnings: 190000,
    totalCommission: 193320,
    // Starts at 3,450 ETB on a 15,000 ETB Order 1 and compounds proportionally -> 193,320 ETB rewards (208,320 ETB final wallet)
    orderRewards: [3450, 4340, 5480, 6920, 8680, 10940, 13720, 17180, 21420, 26480, 32560, 42150],
    minWithdrawBankETB: 100000,
  },
  {
    level: 5,
    title: 'Level 5',
    rechargeAmount: 22000,
    orderCount: 15,
    minTargetEarnings: 280000,
    totalCommission: 286350,
    // Starts at 4,120 ETB on a 23,500 ETB Order 1 and compounds proportionally -> 286,350 ETB rewards (309,850 ETB final wallet)
    orderRewards: [4120, 4980, 5980, 7180, 8620, 10340, 12420, 14880, 17780, 21180, 25140, 29720, 34880, 40680, 48450],
    minWithdrawBankETB: 100000,
  },
];

export function getFixedLevelConfig(level?: number | null): FixedMaterialLevelConfig | undefined {
  if (!level) return undefined;
  return FIXED_MATERIAL_LEVELS.find((cfg) => cfg.level === level);
}

export function isFixedMaterialUser(user?: Pick<User, 'materialMode' | 'fixedLevel'> | null): boolean {
  return Boolean(user && user.materialMode === 'fixed' && getFixedLevelConfig(user.fixedLevel));
}

export function needsFixedLevelSelection(user?: Pick<User, 'materialMode' | 'fixedLevel'> | null): boolean {
  return Boolean(user && user.materialMode === 'fixed' && !getFixedLevelConfig(user.fixedLevel));
}

export function getUserMaterialMode(user?: Pick<User, 'materialMode' | 'fixedLevel'> | null): MaterialMode {
  return user?.materialMode === 'fixed' ? 'fixed' : 'random';
}

export function getUserRequiredOrderCount(user?: Pick<User, 'materialMode' | 'fixedLevel'> | null): number {
  if (isFixedMaterialUser(user)) {
    const cfg = getFixedLevelConfig(user?.fixedLevel);
    if (cfg) return cfg.orderCount;
  }
  return 15;
}

export function getUserMinWithdrawETB(
  user?: Pick<User, 'materialMode' | 'fixedLevel'> | null,
  isTelebirr: boolean = false
): number {
  if (isFixedMaterialUser(user)) {
    const cfg = getFixedLevelConfig(user?.fixedLevel);
    if (cfg) {
      if (isTelebirr) return Math.min(50000, cfg.minWithdrawBankETB);
      return cfg.minWithdrawBankETB;
    }
  }
  if (isTelebirr) return 50000;
  return 100000;
}

export function getSimulatedFixedCostAndBalance(
  level: FixedMaterialLevel,
  startingBalance: number = 1500,
  userLockedCosts?: { [key: number]: LockedOrderData }
) {
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const cfg = getFixedLevelConfig(level) || FIXED_MATERIAL_LEVELS[0];

  const simulatedCosts: { [key: number]: number } = {};
  const simulatedRewards: { [key: number]: number } = {};
  const simulatedBalances: { [key: number]: number } = {};
  const simulatedRequiredRecharges: { [key: number]: number } = {};
  const simulatedWalletsBefore: { [key: number]: number } = {};

  let currentWallet = startingBalance;

  for (let k = 1; k <= cfg.orderCount; k++) {
    const existingLock = userLockedCosts ? userLockedCosts[k] : undefined;
    const isFirstOrder = k === 1;

    let materialCost = 0;
    let reward = cfg.orderRewards[k - 1] || 10000;
    let requiredRecharge = isFirstOrder ? cfg.rechargeAmount : 0;
    let walletBefore = currentWallet;

    if (existingLock && existingLock.materialCost !== undefined && existingLock.materialCost > 0) {
      materialCost = existingLock.materialCost;
      reward = existingLock.reward || reward;
      requiredRecharge = existingLock.requiredRecharge ?? (isFirstOrder ? cfg.rechargeAmount : 0);
      walletBefore = existingLock.walletBefore ?? currentWallet;
    } else {
      walletBefore = currentWallet;
      if (isFirstOrder) {
        materialCost = r2(walletBefore + cfg.rechargeAmount);
      } else {
        materialCost = r2(Math.max(10, walletBefore - 3.5));
      }
    }

    simulatedCosts[k] = materialCost;
    simulatedRewards[k] = reward;
    simulatedRequiredRecharges[k] = requiredRecharge;
    simulatedWalletsBefore[k] = walletBefore;

    if (isFirstOrder) {
      currentWallet = r2(walletBefore + requiredRecharge + reward);
    } else {
      currentWallet = r2(currentWallet + reward);
    }
    simulatedBalances[k] = currentWallet;
  }

  return {
    levelConfig: cfg,
    simulatedCosts,
    simulatedRewards,
    simulatedBalances,
    simulatedRequiredRecharges,
    simulatedWalletsBefore,
  };
}
