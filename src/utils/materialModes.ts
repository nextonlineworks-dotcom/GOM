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
