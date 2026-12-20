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
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getUserRequiredOrderCount } from '../utils/materialModes';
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

export const InviteGiftSection: React.FC = () => {
  const { currentUser, formatPrice, redeemGiftCode, creditInviteGiftReward } = useApp();

  const userPhone = (currentUser?.phoneNumber || '').trim();
  const isRegisteredUser = Boolean(currentUser && userPhone);
  const displayName =
    (currentUser?.username || currentUser?.userName || '').trim() ||
    (userPhone ? `Member ${userPhone.slice(-4)}` : 'GOM Member');
  const requiredOrders = getUserRequiredOrderCount(currentUser);
  const completedOrders = (currentUser?.completedOrderIds || []).length;
  const remainingOrders = Math.max(0, requiredOrders - completedOrders);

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
    setShareFeedback({ tone: 'success', text: 'Inviter code copied to clipboard.' });
    window.setTimeout(() => setCopiedInviterCode(false), 2000);
  };

  const handleShareWebsiteLink = async () => {
    if (!inviterCode || shareBusy !== 'none') return;
    setShareBusy('link');
    setShareFeedback(null);
    try {
      const msg = buildWebsiteShareMessage(inviterCode);
      const res = await shareInviteText(msg, 'Share GOM Invitation Link');
      setShowShareDialog(false);
      setShareFeedback({
        tone: 'success',
        text: res.shared
          ? 'Invitation link ready to share!'
          : 'Invitation message copied to clipboard.',
      });
    } catch {
      setShareFeedback({ tone: 'error', text: 'Could not open share dialog. Please try copying the code.' });
    } finally {
      setShareBusy('none');
    }
  };

  const handleShareInstalledApk = async () => {
    if (!inviterCode || shareBusy !== 'none') return;
    setShareBusy('apk');
    setShareFeedback(null);
    try {
      const msg = buildApkFileShareMessage(inviterCode);
      const res = await shareInviteApkFile(msg, 'Share GOM APK');
      setShowShareDialog(false);
      setShareFeedback({
        tone: 'success',
        text: res.usedFallback
          ? 'APK file unavailable on this device. Shared invite link message instead.'
          : 'GOM.apk and your invitation code are ready to share!',
      });
    } catch {
      setShareFeedback({ tone: 'error', text: 'Could not prepare APK file for sharing.' });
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
      setInviteeError('Please register or sign in with a phone number first.');
      return;
    }
    setInviteeError('');
    setVerifiedInviter(null);
    if (!inviterPasteInput.trim()) {
      setInviteeError('Paste an inviter code or shared invitation message first.');
      return;
    }
    const result = verifyInviterCode(inviterPasteInput, userPhone);
    if (result.status === 'InvalidFormat') {
      setInviteeError(result.reason);
      return;
    }
    if (result.status === 'SelfInviteNotAllowed') {
      setInviteeError('Self-invitation is not allowed. Please use a friend’s inviter code.');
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
        setInviteeError(res.reason || 'One-time code generation is already locked.');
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
    setInviteeShareNote('Gift bonus code copied. Send it back to your inviter.');
    window.setTimeout(() => setCopiedGeneratedGift(false), 2000);
  };

  const handleSendGiftToInviter = async () => {
    if (!inviteState.generatedGiftCodeForInviter) return;
    const msg = buildReturnGiftShareMessage(
      inviteState.generatedGiftCodeForInviter,
      inviteState.boundInviterName
    );
    const res = await shareInviteText(msg, 'Send Gift Bonus Code to Inviter');
    setInviteeShareNote(
      res.shared
        ? 'Share sheet opened with your Gift Bonus Code.'
        : 'Message copied! Paste it to your inviter on Telegram or WhatsApp.'
    );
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
          setRedeemFeedback({ tone: 'error', text: verified.reason });
          return;
        }
        if (verified.status === 'SelfReferralNotAllowed') {
          setRedeemFeedback({ tone: 'error', text: verified.reason });
          return;
        }
        if (verified.status === 'NotForThisAccount') {
          setRedeemFeedback({ tone: 'error', text: verified.reason });
          return;
        }
        if (verified.status === 'AlreadyRedeemed') {
          setRedeemFeedback({
            tone: 'error',
            text: `Gift code from ${verified.inviteeName} has already been redeemed.`,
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
          setRedeemFeedback({ tone: 'error', text: res.message });
          return;
        }

        setRedeemInput('');
        setRedeemFeedback({
          tone: res.status === 'pending' ? 'pending' : 'success',
          text: res.message,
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
        text: err?.message || 'Unable to redeem code. Please try again.',
      });
    } finally {
      setRedeemBusy(false);
    }
  };

  const claimedCount = inviteState.claimedRewards.length;
  const lockedAmount = Math.max(
    inviteState.pendingInviteEarnings,
    Number(currentUser?.pendingInviteEarnings) || 0
  );

  return (
    <div className="space-y-4">
      {/* CARD 1: Invitation & Gift Bonus Rule Card */}
      <div className="bg-white rounded-[24px] p-4 border border-slate-200/80 shadow-xs space-y-3.5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-deep-forest text-amber-300 flex items-center justify-center shrink-0">
            <Gift size={19} />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-black text-slate-950 tracking-tight">
              Invitation &amp; Gift Bonus Rules
            </h4>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
              Earn <strong className="text-slate-950">{INVITE_BONUS_AMOUNT} {REWARD_UNIT}</strong> for each invited friend (strictly 1 time per invited user). Share your code, have them send back their generated Gift Bonus Code, and redeem it below.
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-3 flex items-start gap-2.5">
          <Lock size={15} className="text-amber-700 shrink-0 mt-0.5" />
          <p className="text-[11px] text-amber-950 font-semibold leading-snug">
            Invitation earnings stay locked and cannot be added to your wallet or withdrawn until you complete all {requiredOrders} assigned orders. Once completed, they are added to your wallet automatically with a notification.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-0.5">
          <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Per Friend
            </span>
            <span className="block text-xs font-black text-slate-950 tabular-nums mt-0.5">
              {formatPrice(INVITE_BONUS_AMOUNT)}
            </span>
          </div>
          <div className="bg-amber-50/70 border border-amber-200/70 rounded-xl p-2.5 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-700">
              Locked Pending
            </span>
            <span className="block text-xs font-black text-amber-900 tabular-nums mt-0.5">
              {formatPrice(lockedAmount)}
            </span>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-xl p-2.5 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-700">
              Orders Done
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
              <span className="block text-xs font-black leading-tight">My Team</span>
              <span className="block text-[10px] font-semibold text-slate-300 truncate">
                {claimedCount > 0
                  ? `${claimedCount} invited friend${claimedCount === 1 ? '' : 's'} & gift list`
                  : 'View invited friends & received gifts'}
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
                Invite Friends &amp; Share APK
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Share your personal code or the GOM app directly.
              </p>
            </div>
          </div>
          {isRegisteredUser && inviteState.inviterCodeCopyCount > 0 && (
            <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full shrink-0 tabular-nums">
              {inviteState.inviterCodeCopyCount} copies
            </span>
          )}
        </div>

        {!isRegisteredUser ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-xs text-slate-600 font-medium flex items-center gap-2.5">
            <AlertCircle size={16} className="text-slate-400 shrink-0" />
            <span>Register or sign in with your phone number to unlock your personal Inviter Code and APK sharing options.</span>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-3">
              <span className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                Your Personal Inviter Code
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
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowShareDialog(true)}
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-deep-forest hover:bg-emerald-950 active:scale-[0.98] text-amber-300 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
              >
                <Share2 size={14} />
                <span>Share APK &amp; Code</span>
              </button>
            </div>

            <button
              type="button"
              disabled={shareBusy !== 'none'}
              onClick={handleShareWebsiteLink}
              className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-bronze hover:bg-bronze-hover active:scale-[0.99] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-60"
            >
              <Link2 size={14} />
              <span>{shareBusy === 'link' ? 'Preparing Link...' : 'Share Website Link & Code'}</span>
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

      {/* CARD 3: Invited by Someone? Card (Invitee — strictly 1 time only) */}
      <div className="bg-white rounded-[24px] p-4 border border-slate-200/80 shadow-xs space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <UserPlus size={19} />
            </div>
            <div>
              <h4 className="text-sm font-black text-slate-950 tracking-tight">
                Invited by Someone?
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Generate a 1-time Gift Bonus Code for your inviter.
              </p>
            </div>
          </div>
          {inviteState.hasUsedOneTimeGiftGeneration && (
            <span className="text-[9px] font-black uppercase bg-slate-900 text-amber-300 px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1">
              <Lock size={9} />
              Locked
            </span>
          )}
        </div>

        {inviteState.hasUsedOneTimeGiftGeneration ? (
          <div className="space-y-3">
            <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-300">
                <Lock size={12} />
                <span>Locked · 1 Time Only</span>
              </div>
              <p className="text-[11px] text-slate-200 leading-relaxed">
                This device or account has already used its one-time invitation code generation.
              </p>
              {inviteState.boundInviterName && (
                <div className="pt-2 border-t border-white/15 text-[11px] space-y-0.5">
                  <p className="text-slate-300">
                    Inviter: <strong className="text-white">{inviteState.boundInviterName}</strong>
                  </p>
                  {inviteState.boundInviterPhone && (
                    <p className="text-slate-300 font-mono">
                      Phone: <strong className="text-white">{inviteState.boundInviterPhone}</strong>
                    </p>
                  )}
                </div>
              )}
            </div>

            {inviteState.generatedGiftCodeForInviter && (
              <div className="space-y-2">
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3">
                  <span className="block text-[9px] font-extrabold uppercase tracking-wider text-blue-700 mb-1">
                    Your Generated Gift Bonus Code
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
                    <span>{copiedGeneratedGift ? 'Copied' : 'Copy Code'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSendGiftToInviter}
                    className="min-h-[42px] px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send size={13} />
                    <span>Send to Inviter</span>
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
            Sign in with your registered phone number to verify an inviter code.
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
              placeholder="Paste GOM-INV-... code or full invitation message"
              className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl px-3 py-2.5 text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none resize-none"
            />

            <button
              type="button"
              onClick={handleVerifyInviterInput}
              className="w-full min-h-[42px] px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck size={14} />
              <span>Verify Inviter Code</span>
            </button>

            {verifiedInviter && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-800">
                  <CheckCircle2 size={13} />
                  <span>Inviter Verified</span>
                </div>
                <div className="text-xs text-slate-800 space-y-0.5">
                  <p>
                    Name: <strong className="text-slate-950">{verifiedInviter.inviterName}</strong>
                  </p>
                  <p className="font-mono">
                    Phone: <strong className="text-slate-950">{verifiedInviter.inviterPhone}</strong>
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
                  <span>Generate 1-Time Gift Code for Inviter</span>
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
                Gift / Bonus Box
              </h4>
              <p className="text-[10px] font-semibold text-amber-100">
                Redeem received GOM-GIFT-... or promo codes
              </p>
            </div>
          </div>
          {claimedCount > 0 && (
            <span className="text-[10px] font-black bg-white text-amber-800 px-2.5 py-1 rounded-full shrink-0 tabular-nums shadow-xs">
              {claimedCount} Claimed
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
            placeholder="Paste GOM-GIFT-... code (or full message) or admin gift code"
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
                <span>Verifying...</span>
              </>
            ) : (
              <span>Redeem Bonus Code</span>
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
              <span>Invitation Rewards</span>
              {remainingOrders > 0 && lockedAmount > 0 && (
                <span>Finish {remainingOrders} more order{remainingOrders === 1 ? '' : 's'}</span>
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
                    {entry.status === 'credited' ? 'In Wallet' : 'Locked'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SHARE APK & CODE DIALOG */}
      <AnimatePresence>
        {showShareDialog && (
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
                  <h4 className="text-base font-black text-slate-950">Share APK &amp; Code</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Choose how you want to invite your friend.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={shareBusy !== 'none'}
                  onClick={() => setShowShareDialog(false)}
                  className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer"
                  aria-label="Close"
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
                    <p className="text-xs font-black text-slate-950">
                      Option 1: Share Website Link
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5 truncate">
                      {APK_DOWNLOAD_URL}
                    </p>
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
                    <p className="text-xs font-black text-slate-950">
                      Option 2: Share Installed APK File
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {shareBusy === 'apk'
                        ? 'Preparing GOM.apk...'
                        : 'Sends GOM.apk directly with your invite code'}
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
        {showMyTeam && (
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
                      My Team
                    </h4>
                    <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      Successfully invited friends &amp; received gifts
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMyTeam(false)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer shrink-0"
                  aria-label="Close My Team"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-4 overflow-y-auto space-y-3.5 flex-1">
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 text-center">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Team
                    </span>
                    <span className="block text-sm font-black text-slate-950 tabular-nums mt-0.5">
                      {claimedCount}
                    </span>
                  </div>
                  <div className="bg-amber-50/70 border border-amber-200/70 rounded-xl p-2.5 text-center">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-700">
                      Locked
                    </span>
                    <span className="block text-xs font-black text-amber-900 tabular-nums mt-0.5">
                      {formatPrice(lockedAmount)}
                    </span>
                  </div>
                  <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-xl p-2.5 text-center">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                      In Wallet
                    </span>
                    <span className="block text-xs font-black text-emerald-900 tabular-nums mt-0.5">
                      {formatPrice(inviteState.creditedInviteEarnings)}
                    </span>
                  </div>
                </div>

                {inviteState.claimedRewards.length === 0 ? (
                  <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-6 text-center space-y-2">
                    <div className="w-11 h-11 rounded-2xl bg-slate-200/70 text-slate-400 flex items-center justify-center mx-auto">
                      <Users size={20} />
                    </div>
                    <p className="text-xs font-black text-slate-800">No invited friends yet</p>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Share your inviter code, then redeem your friend&apos;s Gift Bonus Code in the Gift / Bonus Box to add them to your team and receive {INVITE_BONUS_AMOUNT} {REWARD_UNIT}.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-0.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                        Received Gift List ({claimedCount})
                      </span>
                      {remainingOrders > 0 && lockedAmount > 0 && (
                        <span className="text-[10px] font-bold text-amber-700">
                          {remainingOrders} order{remainingOrders === 1 ? '' : 's'} left to unlock
                        </span>
                      )}
                    </div>

                    {inviteState.claimedRewards.map((entry, idx) => {
                      const phoneTail = (entry.inviteePhoneKey || '').slice(-4);
                      const initial = (entry.inviteeName || 'M').trim().charAt(0).toUpperCase() || 'M';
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
                          key={entry.dedupeKey || `${entry.inviteePhoneKey}-${idx}`}
                          className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 flex items-center justify-between gap-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-deep-forest text-amber-300 text-xs font-black flex items-center justify-center shrink-0">
                              {initial}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-black text-slate-900 truncate">
                                {entry.inviteeName || 'GOM Member'}
                              </p>
                              <p className="text-[10px] font-semibold text-slate-500 font-mono truncate">
                                {phoneTail ? `•••${phoneTail}` : 'Verified Member'}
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
                              {isCredited ? 'In Wallet' : 'Locked'}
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
