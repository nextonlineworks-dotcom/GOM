/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Gift,
  Copy,
  Check,
  Share2,
  Link2,
  Smartphone,
  ShieldCheck,
  Lock,
  UserPlus,
  Users,
  AlertCircle,
  CheckCircle2,
  Send,
  X,
  RefreshCw,
  Clock,
  ChevronRight,
  Download,
  Share,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  getUserRequiredOrderCount,
  getEffectiveInvitedCount,
  generateRandomInvitedMembers,
} from '../utils/materialModes';
import { getPlatformEnvironment, isAdminAccountEntity, startWebsiteApkDownload } from '../utils/platform';
import { getInviteTranslations } from '../utils/inviteTranslations';
import { getUiTranslations } from '../utils/uiTranslations';
import {
  APK_DOWNLOAD_URL,
  INVITE_BONUS_AMOUNT,
  REWARD_UNIT,
  buildApkFileShareMessage,
  buildReturnGiftShareMessage,
  buildWebsiteShareMessage,
  extractGiftCode,
  generateGiftBonusCode,
  generateInviterCode,
  verifyGiftBonusCode,
  verifyInviterCode,
} from '../utils/inviteGiftCodeEngine';
import {
  UserInviteState,
  commitOneTimeInviteeBinding,
  copyToClipboardSafe,
  getInviteUsedKeys,
  getUserInviteState,
  incrementInviterCopyCount,
  shareInviteApkFile,
  shareInviteText,
} from '../utils/inviteStorage';

interface VerifiedInviterPreview {
  code: string;
  inviterName: string;
  inviterPhone: string;
  normalizedInviterPhone: string;
}

function maskInviterPhone(phone: string): string {
  const cleaned = (phone || '').trim();
  if (!cleaned) return '';
  if (cleaned.length <= 4) {
    return `${'*'.repeat(Math.max(0, cleaned.length - 2))}${cleaned.slice(-2)}`;
  }
  return `${cleaned.slice(0, -4)}**${cleaned.slice(-2)}`;
}

export type InviteGiftSectionMode = 'all' | 'invitation' | 'gift';

interface InviteGiftSectionProps {
  mode?: InviteGiftSectionMode;
}

export const InviteGiftSection: React.FC<InviteGiftSectionProps> = ({ mode = 'all' }) => {
  const showInvitation = mode === 'all' || mode === 'invitation';
  const showGift = mode === 'all' || mode === 'gift';
  const { currentUser, users, formatPrice, redeemGiftCode, creditInviteGiftReward, language } = useApp();
  const it = useMemo(() => getInviteTranslations(language), [language]);

  const userPhone = (currentUser?.phoneNumber || '').trim();
  const isRegisteredUser = Boolean(currentUser && userPhone);
  const displayName =
    (currentUser?.username || currentUser?.userName || '').trim() ||
    (userPhone ? `Member ${userPhone.slice(-4)}` : it.defaultMemberName);
  const requiredOrders = getUserRequiredOrderCount(currentUser);
  const completedOrders = (currentUser?.completedOrderIds || []).length;
  const remainingOrders = Math.max(0, requiredOrders - completedOrders);

  const platformEnv = useMemo(() => getPlatformEnvironment(), []);
  const [androidApkBusy, setAndroidApkBusy] = useState(false);
  const [androidApkNote, setAndroidApkNote] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);

  const handleGateDownloadApk = async () => {
    if (androidApkBusy) return;
    const uiP = getUiTranslations(language).platform;
    setAndroidApkBusy(true);
    setAndroidApkNote(null);
    try {
      const res = await startWebsiteApkDownload();
      setAndroidApkNote({
        tone: res.ok ? 'success' : 'error',
        text: res.ok ? uiP.downloadStartedMsg : res.message,
      });
    } catch {
      setAndroidApkNote({
        tone: 'error',
        text: uiP.downloadFailedMsg,
      });
    } finally {
      setAndroidApkBusy(false);
    }
  };

  const [inviteState, setInviteState] = useState<UserInviteState>(() =>
    getUserInviteState(userPhone)
  );

  // Sync state when user phone or order completion changes
  useEffect(() => {
    setInviteState(getUserInviteState(userPhone));
  }, [userPhone, completedOrders, currentUser?.pendingInviteEarnings]);

  const refreshState = useCallback(() => {
    setInviteState(getUserInviteState(userPhone));
  }, [userPhone]);

  // Card 2: Inviter code & share modal
  const inviterCode = useMemo(() => {
    if (!isRegisteredUser) return '';
    return generateInviterCode({
      name: displayName,
      phone: userPhone,
      rank: 'STD',
      copyCount: inviteState.inviterCodeCopyCount,
    });
  }, [
    isRegisteredUser,
    displayName,
    userPhone,
    inviteState.inviterCodeCopyCount,
  ]);

  const [copiedInviterCode, setCopiedInviterCode] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showMyTeam, setShowMyTeam] = useState(false);
  const [shareBusy, setShareBusy] = useState<'none' | 'link' | 'apk'>('none');
  const [shareFeedback, setShareFeedback] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);

  const handleCopyInviterCode = async () => {
    if (!inviterCode) return;
    await copyToClipboardSafe(inviterCode);
    await incrementInviterCopyCount(userPhone);
    refreshState();
    setCopiedInviterCode(true);
    setShareFeedback({ tone: 'success', text: it.inviterCodeCopied });
    window.setTimeout(() => setCopiedInviterCode(false), 2000);
  };

  const handleShareWebsiteLink = async () => {
    if (!inviterCode || shareBusy !== 'none') return;
    setShareBusy('link');
    setShareFeedback(null);
    try {
      const msg = buildWebsiteShareMessage(inviterCode, language);
      const res = await shareInviteText(msg, it.shareTitleLink);
      setShowShareDialog(false);
      setShareFeedback({
        tone: 'success',
        text: res.shared ? it.shareLinkReady : it.shareLinkCopied,
      });
    } catch {
      setShareFeedback({ tone: 'error', text: it.shareOpenError });
    } finally {
      setShareBusy('none');
    }
  };

  const handleShareInstalledApk = async () => {
    if (!inviterCode || shareBusy !== 'none') return;
    setShareBusy('apk');
    setShareFeedback(null);
    try {
      const msg = buildApkFileShareMessage(inviterCode, language);
      const res = await shareInviteApkFile(msg, it.shareTitleApk);
      setShowShareDialog(false);
      setShareFeedback({
        tone: 'success',
        text: res.usedFallback ? it.shareApkFallback : it.shareApkReady,
      });
    } catch {
      setShareFeedback({ tone: 'error', text: it.shareApkError });
    } finally {
      setShareBusy('none');
    }
  };

  // Card 3: Invitee 1-time code binding
  const [inviterPasteInput, setInviterPasteInput] = useState('');
  const [inviteeError, setInviteeError] = useState('');
  const [inviteeBusy, setInviteeBusy] = useState(false);
  const [verifiedInviter, setVerifiedInviter] = useState<VerifiedInviterPreview | null>(null);
  const [copiedGeneratedGift, setCopiedGeneratedGift] = useState(false);
  const [inviteeShareNote, setInviteeShareNote] = useState('');

  const handleVerifyInviterInput = () => {
    if (!isRegisteredUser) {
      setInviteeError(it.errSignInFirst);
      return;
    }
    setInviteeError('');
    setVerifiedInviter(null);
    if (!inviterPasteInput.trim()) {
      setInviteeError(it.errPasteInviterFirst);
      return;
    }
    const result = verifyInviterCode(inviterPasteInput, userPhone);
    if (result.status === 'InvalidFormat') {
      setInviteeError(it.errInvalidInviter);
      return;
    }
    if (result.status === 'SelfInviteNotAllowed') {
      setInviteeError(it.errSelfInvite);
      return;
    }
    setVerifiedInviter({
      code: result.code,
      inviterName: result.inviterName,
      inviterPhone: result.inviterPhone,
      normalizedInviterPhone: result.normalizedInviterPhone,
    });
  };

  const handleGenerateOneTimeGiftCode = async () => {
    if (!isRegisteredUser || !verifiedInviter || inviteeBusy) return;
    setInviteeBusy(true);
    setInviteeError('');
    try {
      const code = generateGiftBonusCode({
        inviterPhone: verifiedInviter.inviterPhone,
        inviteePhone: userPhone,
        inviteeName: displayName,
      });
      const res = await commitOneTimeInviteeBinding({
        inviteePhone: userPhone,
        inviterName: verifiedInviter.inviterName,
        inviterPhone: verifiedInviter.inviterPhone,
        generatedGiftCode: code,
      });
      refreshState();
      if (!res.ok) {
        setInviteeError(it.errGenAlreadyLocked);
        setVerifiedInviter(null);
        return;
      }
      setInviterPasteInput('');
      setVerifiedInviter(null);
    } finally {
      setInviteeBusy(false);
    }
  };

  const handleCopyGeneratedGift = async () => {
    if (!inviteState.generatedGiftCodeForInviter) return;
    await copyToClipboardSafe(inviteState.generatedGiftCodeForInviter);
    setCopiedGeneratedGift(true);
    setInviteeShareNote(it.giftCodeCopiedNote);
    window.setTimeout(() => setCopiedGeneratedGift(false), 2000);
  };

  const handleSendGiftToInviter = async () => {
    if (!inviteState.generatedGiftCodeForInviter) return;
    const msg = buildReturnGiftShareMessage(
      inviteState.generatedGiftCodeForInviter,
      inviteState.boundInviterName,
      language
    );
    const res = await shareInviteText(msg, it.shareTitleReturnGift);
    setInviteeShareNote(res.shared ? it.giftShareOpenedNote : it.giftShareCopiedNote);
  };

  // Card 4: Gift / Bonus Box (Redeem Invitee Gift Code or Admin Gift Code)
  const [redeemInput, setRedeemInput] = useState('');
  const [redeemBusy, setRedeemBusy] = useState(false);
  const [redeemFeedback, setRedeemFeedback] = useState<{
    tone: 'success' | 'pending' | 'error';
    text: string;
  } | null>(null);

  const handleRedeemCode = async () => {
    if (!isRegisteredUser || !redeemInput.trim() || redeemBusy) return;
    setRedeemBusy(true);
    setRedeemFeedback(null);

    try {
      const maybeCryptoGift = extractGiftCode(redeemInput);
      if (maybeCryptoGift) {
        const usedKeys = getInviteUsedKeys();
        const verified = verifyGiftBonusCode(maybeCryptoGift, userPhone, usedKeys);
        if (verified.status === 'InvalidFormat') {
          setRedeemFeedback({ tone: 'error', text: it.errInvalidGift });
          return;
        }
        if (verified.status === 'SelfReferralNotAllowed') {
          setRedeemFeedback({ tone: 'error', text: it.errSelfGift });
          return;
        }
        if (verified.status === 'NotForThisAccount') {
          setRedeemFeedback({ tone: 'error', text: it.errGiftNotForAccount });
          return;
        }
        if (verified.status === 'AlreadyRedeemed') {
          setRedeemFeedback({
            tone: 'error',
            text: it.errGiftAlreadyRedeemed(verified.inviteeName),
          });
          return;
        }

        const res = await creditInviteGiftReward({
          dedupeKey: verified.canonicalDedupeKey,
          inviteeName: verified.inviteeName,
          inviteePhoneKey: verified.inviteePhoneKey,
          amount: INVITE_BONUS_AMOUNT,
        });
        refreshState();

        if (!res.success) {
          setRedeemFeedback({
            tone: 'error',
            text:
              res.status === 'already_redeemed'
                ? it.errGiftAlreadyRedeemed(verified.inviteeName)
                : res.message || it.errUnableRedeem,
          });
          return;
        }

        setRedeemInput('');
        const rewardFormatted = (res.amount ?? INVITE_BONUS_AMOUNT).toLocaleString();
        setRedeemFeedback({
          tone: res.status === 'pending' ? 'pending' : 'success',
          text:
            res.status === 'pending'
              ? it.msgGiftLockedPending(
                  rewardFormatted,
                  verified.inviteeName,
                  Math.max(1, remainingOrders)
                )
              : it.msgGiftCreditedNow(rewardFormatted, verified.inviteeName),
        });
        return;
      }

      // Fallback for standard admin gift codes so existing Gift Center codes continue to work
      const adminRes = await redeemGiftCode(redeemInput);
      if (adminRes.success) {
        setRedeemInput('');
        setRedeemFeedback({ tone: 'success', text: adminRes.message });
      } else {
        setRedeemFeedback({ tone: 'error', text: adminRes.message });
      }
    } catch (err: any) {
      setRedeemFeedback({
        tone: 'error',
        text: err?.message || it.errUnableRedeem,
      });
    } finally {
      setRedeemBusy(false);
    }
  };

  const combinedTeamEntries = useMemo(() => {
    const claimed = inviteState.claimedRewards.map((entry, idx) => ({
      id: entry.dedupeKey || `claimed-${entry.inviteePhoneKey}-${idx}`,
      name: entry.inviteeName || it.defaultMemberName,
      phoneTail: (entry.inviteePhoneKey || '').slice(-4),
      amount: entry.amount,
      status: entry.status,
      createdAt: entry.createdAt,
    }));

    const claimedTails = new Set<string>(claimed.map(c => c.phoneTail).filter((t): t is string => Boolean(t)));
    const userPhoneDigits = (currentUser?.phoneNumber || '').replace(/[^0-9]/g, '');
    const userInviteCodeUpper = (currentUser?.inviteCode || '').trim().toUpperCase();
    const matchedReferrals = currentUser
      ? (users || [])
          .filter(u => {
            if (u.id === currentUser.id || !u.referredBy) return false;
            const ref = String(u.referredBy).trim();
            if (ref === currentUser.id) return true;
            if (currentUser.phoneNumber && ref === currentUser.phoneNumber) return true;
            const refDigits = ref.replace(/[^0-9]/g, '');
            if (userPhoneDigits.length >= 6 && refDigits === userPhoneDigits) return true;
            if (userInviteCodeUpper && ref.toUpperCase() === userInviteCodeUpper) return true;
            return false;
          })
          .filter(u => {
            const tail = (u.phoneNumber || '').replace(/[^0-9]/g, '').slice(-4);
            return !tail || !claimedTails.has(tail);
          })
          .map(u => {
            const phoneDigits = (u.phoneNumber || '').replace(/[^0-9]/g, '');
            const tail = phoneDigits.slice(-4);
            return {
              id: `ref-${u.id}`,
              name: (u.username || u.userName || '').trim() || (tail ? `Member ${tail}` : it.defaultMemberName),
              phoneTail: tail,
              amount: INVITE_BONUS_AMOUNT,
              status: completedOrders >= requiredOrders ? ('credited' as const) : ('pending' as const),
              createdAt: u.createdAt || new Date().toISOString(),
            };
          })
      : [];

    const adminAdded = Array.isArray(currentUser?.adminInvitedMembers)
      ? currentUser.adminInvitedMembers.map(m => ({
          id: m.id,
          name: m.name || it.defaultMemberName,
          phoneTail: m.phoneTail || '',
          amount: Number(m.amount) || INVITE_BONUS_AMOUNT,
          status: m.status === 'credited' ? ('credited' as const) : ('pending' as const),
          createdAt: m.createdAt,
        }))
      : [];

    const combined = [...claimed, ...matchedReferrals, ...adminAdded];
    const targetCount = currentUser
      ? Math.max(
          combined.length,
          getEffectiveInvitedCount(currentUser, users || [], claimed.length, Array.from(claimedTails))
        )
      : combined.length;

    if (targetCount > combined.length) {
      const missing = targetCount - combined.length;
      const fallbackEntries = generateRandomInvitedMembers(missing, {
        existingNames: combined.map(e => e.name),
        amount: INVITE_BONUS_AMOUNT,
        status: completedOrders >= requiredOrders ? 'credited' : 'pending',
        seed: currentUser?.id || userPhone || 'gom-team',
        deterministic: true,
      });
      return [...combined, ...fallbackEntries];
    }
    return combined;
  }, [
    inviteState.claimedRewards,
    currentUser,
    users,
    userPhone,
    completedOrders,
    requiredOrders,
    it.defaultMemberName,
  ]);

  const claimedCount = combinedTeamEntries.length;
  const lockedAmount = Math.max(
    inviteState.pendingInviteEarnings,
    Number(currentUser?.pendingInviteEarnings) || 0
  );

  if (!isAdminAccountEntity(currentUser) && platformEnv.isIOSBrowserTab) {
    const uiP = getUiTranslations(language).platform;
    return (
      <div className="bg-white rounded-[24px] p-5 border border-amber-200/80 shadow-xs space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-deep-forest text-amber-300 flex items-center justify-center shrink-0">
            <Share size={20} />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-black text-slate-950 tracking-tight">
              {uiP.modalTitleIos}
            </h4>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
              {mode === 'gift' ? uiP.iosGateGift : uiP.iosGateInvite}
            </p>
          </div>
        </div>
        <div className="bg-amber-50/90 border border-amber-200/80 rounded-2xl p-3.5 text-[11px] text-amber-950 font-semibold space-y-1.5 leading-relaxed">
          <p>{uiP.iosStep1}</p>
          <p>{uiP.iosStep2}</p>
          <p>{uiP.iosStep3}</p>
        </div>
      </div>
    );
  }

  if (!isAdminAccountEntity(currentUser) && platformEnv.isAndroidBrowserTab) {
    const uiP = getUiTranslations(language).platform;
    return (
      <div className="bg-white rounded-[24px] p-5 border border-emerald-200/80 shadow-xs space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-deep-forest text-emerald-300 flex items-center justify-center shrink-0">
            <Smartphone size={20} />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-black text-slate-950 tracking-tight">
              {uiP.chooseOneAndroidTitle}
            </h4>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
              {uiP.androidGateBothGeneral}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleGateDownloadApk()}
          disabled={androidApkBusy}
          className="w-full min-h-[46px] bg-deep-forest hover:bg-emerald-950 disabled:opacity-75 text-white font-black rounded-2xl px-4 py-3 text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
        >
          {androidApkBusy ? (
            <RefreshCw size={15} className="animate-spin" />
          ) : (
            <Download size={15} />
          )}
          <span>{androidApkBusy ? uiP.startingDownload : uiP.downloadGomApk}</span>
        </button>

        {androidApkNote && (
          <div
            role="status"
            aria-live="polite"
            className={`px-3.5 py-2.5 rounded-xl text-[11px] font-bold border flex items-center gap-2 ${
              androidApkNote.tone === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200/80'
                : 'bg-red-50 text-red-700 border-red-200/80'
            }`}
          >
            {androidApkNote.tone === 'success' ? (
              <CheckCircle2 size={13} className="shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle size={13} className="shrink-0 text-red-500" />
            )}
            <span>{androidApkNote.text}</span>
          </div>
        )}

        <div className="bg-amber-50/80 border border-amber-200/70 rounded-2xl p-3.5 text-[11px] text-amber-950 font-semibold space-y-1 leading-relaxed">
          <p className="font-black text-amber-900">{uiP.installShortcutBtn}</p>
          <p>{uiP.shortcutManualHint}</p>
          <p className="text-[10px] text-amber-800/90 pt-0.5">{uiP.chooseOneAndroidBody}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {showInvitation && (
        <>
      {/* CARD 1: Invitation & Gift Bonus Rule Card */}
      <div className="bg-white rounded-[24px] p-4 border border-slate-200/80 shadow-xs space-y-3.5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-deep-forest text-amber-300 flex items-center justify-center shrink-0">
            <Gift size={19} />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-black text-slate-950 tracking-tight">
              {it.rulesTitle}
            </h4>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
              {it.rulesBodyPrefix}{' '}
              <strong className="text-slate-950">
                {INVITE_BONUS_AMOUNT} {REWARD_UNIT}
              </strong>{' '}
              {it.rulesBodySuffix}
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-3 flex items-start gap-2.5">
          <Lock size={15} className="text-amber-700 shrink-0 mt-0.5" />
          <p className="text-[11px] text-amber-950 font-semibold leading-snug">
            {it.lockedNotice(requiredOrders)}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-0.5">
          <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
              {it.statPerFriend}
            </span>
            <span className="block text-xs font-black text-slate-950 tabular-nums mt-0.5">
              {formatPrice(INVITE_BONUS_AMOUNT)}
            </span>
          </div>
          <div className="bg-amber-50/70 border border-amber-200/70 rounded-xl p-2.5 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-700">
              {it.statLockedPending}
            </span>
            <span className="block text-xs font-black text-amber-900 tabular-nums mt-0.5">
              {formatPrice(lockedAmount)}
            </span>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-xl p-2.5 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-700">
              {it.statOrdersDone}
            </span>
            <span className="block text-xs font-black text-emerald-900 tabular-nums mt-0.5">
              {completedOrders}/{requiredOrders}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            refreshState();
            setShowMyTeam(true);
          }}
          className="w-full min-h-[46px] px-3.5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 active:scale-[0.99] text-white flex items-center justify-between gap-2 transition-all cursor-pointer shadow-xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-xl bg-amber-300 text-slate-950 flex items-center justify-center shrink-0">
              <Users size={15} />
            </div>
            <div className="text-left min-w-0">
              <span className="block text-xs font-black leading-tight">{it.myTeam}</span>
              <span className="block text-[10px] font-semibold text-slate-300 truncate">
                {claimedCount > 0 ? it.myTeamBtnSubHasFriends(claimedCount) : it.myTeamBtnSubEmpty}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10px] font-black bg-amber-300 text-slate-950 px-2 py-0.5 rounded-full tabular-nums">
              {claimedCount}
            </span>
            <ChevronRight size={15} className="text-slate-300" />
          </div>
        </button>
      </div>

      {/* CARD 2: Invite Friends & Share APK Card (Inviter) */}
      <div className="bg-white rounded-[24px] p-4 border border-slate-200/80 shadow-xs space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Users size={19} />
            </div>
            <div>
              <h4 className="text-sm font-black text-slate-950 tracking-tight">
                {it.inviteFriendsTitle}
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">{it.inviteFriendsSub}</p>
            </div>
          </div>
          {isRegisteredUser && inviteState.inviterCodeCopyCount > 0 && (
            <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full shrink-0 tabular-nums">
              {it.copiesBadge(inviteState.inviterCodeCopyCount)}
            </span>
          )}
        </div>

        {!isRegisteredUser ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-xs text-slate-600 font-medium flex items-center gap-2.5">
            <AlertCircle size={16} className="text-slate-400 shrink-0" />
            <span>{it.registerToUnlockInvite}</span>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-3">
              <span className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                {it.yourInviterCodeLabel}
              </span>
              <p className="font-mono text-[11px] font-bold text-slate-900 break-all select-all leading-relaxed">
                {inviterCode}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyInviterCode}
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-900 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedInviterCode ? (
                  <>
                    <Check size={14} className="text-emerald-600" />
                    <span className="text-emerald-700">{it.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>{it.copyCode}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowShareDialog(true)}
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-deep-forest hover:bg-emerald-950 active:scale-[0.98] text-amber-300 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
              >
                <Share2 size={14} />
                <span>{it.shareApkAndCode}</span>
              </button>
            </div>

            <button
              type="button"
              disabled={shareBusy !== 'none'}
              onClick={handleShareWebsiteLink}
              className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-bronze hover:bg-bronze-hover active:scale-[0.99] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60"
            >
              <Link2 size={14} />
              <span>{shareBusy === 'link' ? it.preparingLink : it.shareWebsiteLinkAndCode}</span>
            </button>

            {shareFeedback && (
              <div
                className={`rounded-xl p-2.5 text-[11px] font-bold flex items-center gap-1.5 ${
                  shareFeedback.tone === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {shareFeedback.tone === 'success' ? (
                  <CheckCircle2 size={13} className="shrink-0" />
                ) : (
                  <AlertCircle size={13} className="shrink-0" />
                )}
                <span>{shareFeedback.text}</span>
              </div>
            )}
          </div>
        )}
      </div>
        </>
      )}

      {showGift && (
        <>
      {/* CARD 3: Invited by Someone? Card (Invitee — strictly 1 time only) */}
      <div className="bg-white rounded-[24px] p-4 border border-slate-200/80 shadow-xs space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <UserPlus size={19} />
            </div>
            <div>
              <h4 className="text-sm font-black text-slate-950 tracking-tight">
                {it.invitedBySomeoneTitle}
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">{it.invitedBySomeoneSub}</p>
            </div>
          </div>
          {inviteState.hasUsedOneTimeGiftGeneration && (
            <span className="text-[9px] font-black uppercase bg-slate-900 text-amber-300 px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1">
              <Lock size={9} />
              {it.lockedBadge}
            </span>
          )}
        </div>

        {inviteState.hasUsedOneTimeGiftGeneration ? (
          <div className="space-y-3">
            <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-300">
                <Lock size={12} />
                <span>{it.lockedOneTimeHeader}</span>
              </div>
              <p className="text-[11px] text-slate-200 leading-relaxed">{it.lockedOneTimeBody}</p>
              {inviteState.boundInviterName && (
                <div className="pt-2 border-t border-white/15 text-[11px] space-y-0.5">
                  <p className="text-slate-300">
                    {it.inviterLabel}: <strong className="text-white">{inviteState.boundInviterName}</strong>
                  </p>
                  {inviteState.boundInviterPhone && (
                    <p className="text-slate-300 font-mono">
                      {it.phoneLabel}: <strong className="text-white">{maskInviterPhone(inviteState.boundInviterPhone)}</strong>
                    </p>
                  )}
                </div>
              )}
            </div>

            {inviteState.generatedGiftCodeForInviter && (
              <div className="space-y-2">
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3">
                  <span className="block text-[9px] font-extrabold uppercase tracking-wider text-blue-700 mb-1">
                    {it.generatedGiftCodeLabel}
                  </span>
                  <p className="font-mono text-[11px] font-bold text-slate-950 break-all select-all">
                    {inviteState.generatedGiftCodeForInviter}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyGeneratedGift}
                    className="min-h-[42px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copiedGeneratedGift ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                    <span>{copiedGeneratedGift ? it.copied : it.copyCode}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSendGiftToInviter}
                    className="min-h-[42px] px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send size={13} />
                    <span>{it.sendToInviter}</span>
                  </button>
                </div>

                {inviteeShareNote && (
                  <p className="text-[11px] font-semibold text-emerald-700 text-center">
                    {inviteeShareNote}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : !isRegisteredUser ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-600 font-medium">
            {it.signInToVerify}
          </div>
        ) : (
          <div className="space-y-2.5">
            <textarea
              rows={2}
              value={inviterPasteInput}
              onChange={(e) => {
                setInviterPasteInput(e.target.value);
                setInviteeError('');
                setVerifiedInviter(null);
              }}
              placeholder={it.pasteInviterPlaceholder}
              className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl px-3 py-2.5 text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none resize-none"
            />

            <button
              type="button"
              onClick={handleVerifyInviterInput}
              className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck size={14} />
              <span>{it.verifyInviterBtn}</span>
            </button>

            {verifiedInviter && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-800">
                  <CheckCircle2 size={13} />
                  <span>{it.inviterVerified}</span>
                </div>
                <div className="text-xs text-slate-800 space-y-0.5">
                  <p>
                    {it.nameLabel}: <strong className="text-slate-950">{verifiedInviter.inviterName}</strong>
                  </p>
                  <p className="font-mono">
                    {it.phoneLabel}: <strong className="text-slate-950">{maskInviterPhone(verifiedInviter.inviterPhone)}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  disabled={inviteeBusy}
                  onClick={handleGenerateOneTimeGiftCode}
                  className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {inviteeBusy ? (
                    <RefreshCw size={13} className="animate-spin" />
                  ) : (
                    <Lock size={13} />
                  )}
                  <span>{it.generateOneTimeGiftBtn}</span>
                </button>
              </div>
            )}

            {inviteeError && (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-2.5 text-[11px] font-bold text-rose-700 flex items-start gap-1.5">
                <AlertCircle size={13} className="shrink-0 mt-0.5" />
                <span>{inviteeError}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* CARD 4: Gift / Bonus Box (Redeem Code — Inviter) */}
      <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-white rounded-[24px] p-4 border border-amber-400/80 shadow-sm space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-amber-600 shrink-0 shadow-xs">
              <Gift size={18} />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-tight text-white leading-tight">
                {it.giftBoxTitle}
              </h4>
              <p className="text-[10px] font-semibold text-amber-100">{it.giftBoxSub}</p>
            </div>
          </div>
          {claimedCount > 0 && (
            <span className="text-[10px] font-black bg-white text-amber-800 px-2.5 py-1 rounded-full shrink-0 tabular-nums shadow-xs">
              {it.claimedBadge(claimedCount)}
            </span>
          )}
        </div>

        <div className="bg-black/20 border border-white/20 rounded-2xl p-3 space-y-2.5">
          <textarea
            rows={2}
            value={redeemInput}
            onChange={(e) => {
              setRedeemInput(e.target.value);
              setRedeemFeedback(null);
            }}
            placeholder={it.redeemPlaceholder}
            className="w-full bg-white/15 border border-white/30 text-white placeholder:text-amber-100/75 font-mono font-bold text-xs px-3 py-2.5 rounded-xl focus:outline-none focus:border-white resize-none"
          />
          <button
            type="button"
            disabled={redeemBusy || !redeemInput.trim() || !isRegisteredUser}
            onClick={handleRedeemCode}
            className="w-full min-h-[44px] bg-white hover:bg-amber-50 disabled:opacity-50 text-slate-900 font-black text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
          >
            {redeemBusy ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                <span>{it.verifying}</span>
              </>
            ) : (
              <span>{it.redeemBonusBtn}</span>
            )}
          </button>
        </div>

        {redeemFeedback && (
          <div
            className={`p-3 rounded-xl text-[11px] font-bold flex items-start gap-2 ${
              redeemFeedback.tone === 'success'
                ? 'bg-emerald-950/85 text-emerald-100 border border-emerald-400/70'
                : redeemFeedback.tone === 'pending'
                ? 'bg-slate-950/80 text-amber-200 border border-amber-300/70'
                : 'bg-rose-950/85 text-rose-100 border border-rose-400/70'
            }`}
          >
            {redeemFeedback.tone === 'pending' ? (
              <Clock size={14} className="shrink-0 mt-0.5" />
            ) : redeemFeedback.tone === 'success' ? (
              <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
            ) : (
              <AlertCircle size={14} className="shrink-0 mt-0.5" />
            )}
            <span>{redeemFeedback.text}</span>
          </div>
        )}

        {/* Claimed Invitation Rewards List */}
        {inviteState.claimedRewards.length > 0 && (
          <div className="bg-black/15 border border-white/15 rounded-2xl p-3 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-amber-100">
              <span>{it.invitationRewardsHeader}</span>
              {remainingOrders > 0 && lockedAmount > 0 && (
                <span>{it.finishMoreOrders(remainingOrders)}</span>
              )}
            </div>
            <div className="space-y-1.5 max-h-40 overflow-y-auto">
              {inviteState.claimedRewards.map((entry) => (
                <div
                  key={entry.dedupeKey}
                  className="bg-white/10 rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 text-[11px]"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">{entry.inviteeName}</p>
                    <p className="text-[10px] text-amber-100/80 font-mono">
                      +{formatPrice(entry.amount)}
                    </p>
                  </div>
                  <span
                    className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full shrink-0 ${
                      entry.status === 'credited'
                        ? 'bg-emerald-400 text-emerald-950'
                        : 'bg-amber-200 text-amber-950'
                    }`}
                  >
                    {entry.status === 'credited' ? it.statusInWallet : it.statusLocked}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
        </>
      )}

      {/* SHARE APK & CODE DIALOG */}
      <AnimatePresence>
        {showInvitation && showShareDialog && (
          <div
            className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => shareBusy === 'none' && setShowShareDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[26px] p-5 w-full max-w-sm shadow-2xl border border-slate-200 space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-base font-black text-slate-950">{it.shareDialogTitle}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{it.shareDialogSub}</p>
                </div>
                <button
                  type="button"
                  disabled={shareBusy !== 'none'}
                  onClick={() => setShowShareDialog(false)}
                  className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer"
                  aria-label={it.closeLabel}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  disabled={shareBusy !== 'none'}
                  onClick={handleShareWebsiteLink}
                  className="w-full text-left p-3.5 rounded-2xl border-2 border-slate-200 hover:border-bronze bg-slate-50/70 transition-all cursor-pointer flex items-start gap-3 disabled:opacity-60"
                >
                  <div className="w-9 h-9 rounded-xl bg-bronze text-white flex items-center justify-center shrink-0">
                    <Link2 size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-950">{it.option1Title}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5 truncate">{APK_DOWNLOAD_URL}</p>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={shareBusy !== 'none'}
                  onClick={handleShareInstalledApk}
                  className="w-full text-left p-3.5 rounded-2xl border-2 border-slate-200 hover:border-deep-forest bg-slate-50/70 transition-all cursor-pointer flex items-start gap-3 disabled:opacity-60"
                >
                  <div className="w-9 h-9 rounded-xl bg-deep-forest text-amber-300 flex items-center justify-center shrink-0">
                    <Smartphone size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-950">{it.option2Title}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {shareBusy === 'apk' ? it.preparingApk : it.option2Sub}
                    </p>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MY TEAM & RECEIVED GIFTS MODAL */}
      <AnimatePresence>
        {showInvitation && showMyTeam && (
          <div
            className="fixed inset-0 z-[85] bg-slate-950/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setShowMyTeam(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-[28px] sm:rounded-[28px] w-full max-w-md max-h-[82vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
            >
              <div className="px-5 pt-5 pb-3.5 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-deep-forest text-amber-300 flex items-center justify-center shrink-0">
                    <Users size={19} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base font-black text-slate-950 tracking-tight leading-tight">
                      {it.myTeam}
                    </h4>
                    <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      {it.myTeamModalSub}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMyTeam(false)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer shrink-0"
                  aria-label={it.closeMyTeamLabel}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-4 overflow-y-auto space-y-3.5 flex-1">
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 text-center">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      {it.statTeam}
                    </span>
                    <span className="block text-sm font-black text-slate-950 tabular-nums mt-0.5">
                      {claimedCount}
                    </span>
                  </div>
                  <div className="bg-amber-50/70 border border-amber-200/70 rounded-xl p-2.5 text-center">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-700">
                      {it.statLocked}
                    </span>
                    <span className="block text-xs font-black text-amber-900 tabular-nums mt-0.5">
                      {formatPrice(lockedAmount)}
                    </span>
                  </div>
                  <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-xl p-2.5 text-center">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                      {it.statInWallet}
                    </span>
                    <span className="block text-xs font-black text-emerald-900 tabular-nums mt-0.5">
                      {formatPrice(inviteState.creditedInviteEarnings)}
                    </span>
                  </div>
                </div>

                {combinedTeamEntries.length === 0 ? (
                  <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-6 text-center space-y-2">
                    <div className="w-11 h-11 rounded-2xl bg-slate-200/70 text-slate-400 flex items-center justify-center mx-auto">
                      <Users size={20} />
                    </div>
                    <p className="text-xs font-black text-slate-800">{it.noInvitedYet}</p>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {it.noInvitedHint(INVITE_BONUS_AMOUNT, REWARD_UNIT)}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-0.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                        {it.receivedGiftListTitle(claimedCount)}
                      </span>
                      {remainingOrders > 0 && lockedAmount > 0 && (
                        <span className="text-[10px] font-bold text-amber-700">
                          {it.ordersLeftToUnlock(remainingOrders)}
                        </span>
                      )}
                    </div>

                    {combinedTeamEntries.map((entry, idx) => {
                      const phoneTail = (entry.phoneTail || '').slice(-4);
                      const initial = (entry.name || 'M').trim().charAt(0).toUpperCase() || 'M';
                      let dateLabel = '';
                      try {
                        dateLabel = new Date(entry.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        });
                      } catch {
                        dateLabel = '';
                      }
                      const isCredited = entry.status === 'credited';

                      return (
                        <div
                          key={entry.id || `${entry.phoneTail}-${idx}`}
                          className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 flex items-center justify-between gap-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-deep-forest text-amber-300 text-xs font-black flex items-center justify-center shrink-0">
                              {initial}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-black text-slate-900 truncate">
                                {entry.name || it.defaultMemberName}
                              </p>
                              <p className="text-[10px] font-semibold text-slate-500 font-mono truncate">
                                {phoneTail ? `•••${phoneTail}` : it.verifiedMember}
                                {dateLabel ? ` · ${dateLabel}` : ''}
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0 space-y-1">
                            <p className="text-xs font-black text-emerald-700 tabular-nums">
                              +{formatPrice(entry.amount)}
                            </p>
                            <span
                              className={`inline-block text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                                isCredited
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {isCredited ? it.statusInWallet : it.statusLocked}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
