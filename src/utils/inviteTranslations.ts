/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Language } from './translations';

const APP_NAME = 'GOM';
const APK_FILE_NAME = 'GOM.apk';
const REWARD_UNIT = 'ETB';
const INVITE_BONUS_AMOUNT = 500;
const INVITER_PREFIX = 'GOM-INV-';
const GIFT_PREFIX = 'GOM-GIFT-';

export interface InviteTranslationPack {
  // MyTab entry & modal header
  menuTitle: string;
  menuLockedSub: (amount: string) => string;
  centerTitle: string;
  centerSubtitle: (bonus: number, unit: string) => string;

  // Android web gate
  gateShortcutTitle: string;
  gateApkTitle: string;
  gateShortcutBody: string;
  gateApkBody: string;
  gateStartingDownload: string;
  gateDownloadBtn: string;

  // Card 1: Rules & My Team trigger
  rulesTitle: string;
  rulesBodyPrefix: string;
  rulesBodySuffix: string;
  lockedNotice: (requiredOrders: number) => string;
  statPerFriend: string;
  statLockedPending: string;
  statOrdersDone: string;
  myTeam: string;
  myTeamBtnSubHasFriends: (count: number) => string;
  myTeamBtnSubEmpty: string;

  // Card 2: Inviter code & Share
  inviteFriendsTitle: string;
  inviteFriendsSub: string;
  copiesBadge: (count: number) => string;
  registerToUnlockInvite: string;
  yourInviterCodeLabel: string;
  copied: string;
  copyCode: string;
  shareApkAndCode: string;
  preparingLink: string;
  shareWebsiteLinkAndCode: string;
  inviterCodeCopied: string;
  shareLinkReady: string;
  shareLinkCopied: string;
  shareOpenError: string;
  shareApkFallback: string;
  shareApkReady: string;
  shareApkError: string;
  shareTitleLink: string;
  shareTitleApk: string;

  // Card 3: Invitee 1-time binding
  invitedBySomeoneTitle: string;
  invitedBySomeoneSub: string;
  lockedBadge: string;
  lockedOneTimeHeader: string;
  lockedOneTimeBody: string;
  inviterLabel: string;
  phoneLabel: string;
  nameLabel: string;
  generatedGiftCodeLabel: string;
  sendToInviter: string;
  giftCodeCopiedNote: string;
  giftShareOpenedNote: string;
  giftShareCopiedNote: string;
  shareTitleReturnGift: string;
  signInToVerify: string;
  pasteInviterPlaceholder: string;
  verifyInviterBtn: string;
  inviterVerified: string;
  generateOneTimeGiftBtn: string;
  errSignInFirst: string;
  errPasteInviterFirst: string;
  errSelfInvite: string;
  errInvalidInviter: string;
  errGenAlreadyLocked: string;

  // Card 4: Gift / Bonus Box
  giftBoxTitle: string;
  giftBoxSub: string;
  claimedBadge: (count: number) => string;
  redeemPlaceholder: string;
  verifying: string;
  redeemBonusBtn: string;
  invitationRewardsHeader: string;
  finishMoreOrders: (remaining: number) => string;
  statusInWallet: string;
  statusLocked: string;
  errInvalidGift: string;
  errSelfGift: string;
  errGiftNotForAccount: string;
  errGiftAlreadyRedeemed: (inviteeName: string) => string;
  msgGiftLockedPending: (amount: string, inviteeName: string, remaining: number) => string;
  msgGiftCreditedNow: (amount: string, inviteeName: string) => string;
  errUnableRedeem: string;

  // Share dialog
  shareDialogTitle: string;
  shareDialogSub: string;
  closeLabel: string;
  option1Title: string;
  option2Title: string;
  preparingApk: string;
  option2Sub: string;

  // My Team modal
  myTeamModalSub: string;
  closeMyTeamLabel: string;
  statTeam: string;
  statLocked: string;
  statInWallet: string;
  noInvitedYet: string;
  noInvitedHint: (bonus: number, unit: string) => string;
  receivedGiftListTitle: (count: number) => string;
  ordersLeftToUnlock: (remaining: number) => string;
  verifiedMember: string;
  defaultMemberName: string;

  // Share / copy text templates
  shareWebsite: {
    intro: string;
    linkLabel: (url: string) => string;
    stepsHeader: string;
    steps: string[];
    codeLabel: string;
  };
  shareApk: {
    intro: string;
    stepsHeader: string;
    steps: string[];
    codeLabel: string;
  };
  shareReturnGift: {
    intro: (inviterName: string) => string;
    stepsHeader: string;
    steps: string[];
    codeLabel: string;
  };
}

const EN_PACK: InviteTranslationPack = {
  menuTitle: 'Invitation',
  menuLockedSub: (amount) => `${amount} locked · Finish orders to unlock`,
  centerTitle: 'Invitation & Gift Bonus Center',
  centerSubtitle: (bonus, unit) => `Earn ${bonus} ${unit} per friend · Unlocked after completing all orders`,

  gateShortcutTitle: 'Open Website in Chrome',
  gateApkTitle: 'Download Android APK Required',
  gateShortcutBody:
    'You are opening GOM from an installed browser shortcut. You cannot download the APK from a shortcut. Please remove this shortcut and open the website in Chrome to download GOM.apk for full invitation access.',
  gateApkBody:
    'Please download the Android APK from the website to get the full system working for invitations, APK sharing, and gift bonus rewards.',
  gateStartingDownload: 'Starting Download...',
  gateDownloadBtn: 'Download GOM.apk',

  rulesTitle: 'Invitation & Gift Bonus Rules',
  rulesBodyPrefix: 'Earn',
  rulesBodySuffix:
    'for each invited friend (strictly 1 time per invited user). Share your code, have them send back their generated Gift Bonus Code, and redeem it below.',
  lockedNotice: (n) =>
    `Invitation earnings stay locked and cannot be added to your wallet or withdrawn until you complete all ${n} assigned orders. Once completed, they are added to your wallet automatically with a notification.`,
  statPerFriend: 'Per Friend',
  statLockedPending: 'Locked Pending',
  statOrdersDone: 'Orders Done',
  myTeam: 'My Team',
  myTeamBtnSubHasFriends: (count) =>
    `${count} invited friend${count === 1 ? '' : 's'} & gift list`,
  myTeamBtnSubEmpty: 'View invited friends & received gifts',

  inviteFriendsTitle: 'Invite Friends & Share APK',
  inviteFriendsSub: 'Share your personal code or the GOM app directly.',
  copiesBadge: (count) => `${count} copies`,
  registerToUnlockInvite:
    'Register or sign in with your phone number to unlock your personal Inviter Code and APK sharing options.',
  yourInviterCodeLabel: 'Your Personal Inviter Code',
  copied: 'Copied',
  copyCode: 'Copy Code',
  shareApkAndCode: 'Share APK & Code',
  preparingLink: 'Preparing Link...',
  shareWebsiteLinkAndCode: 'Share Website Link & Code',
  inviterCodeCopied: 'Inviter code copied to clipboard.',
  shareLinkReady: 'Invitation link ready to share!',
  shareLinkCopied: 'Invitation message copied to clipboard.',
  shareOpenError: 'Could not open share dialog. Please try copying the code.',
  shareApkFallback: 'APK file unavailable on this device. Shared invite link message instead.',
  shareApkReady: 'GOM.apk and your invitation code are ready to share!',
  shareApkError: 'Could not prepare APK file for sharing.',
  shareTitleLink: 'Share GOM Invitation Link',
  shareTitleApk: 'Share GOM APK',

  invitedBySomeoneTitle: 'Invited by Someone?',
  invitedBySomeoneSub: 'Generate a 1-time Gift Bonus Code for your inviter.',
  lockedBadge: 'Locked',
  lockedOneTimeHeader: 'Locked · 1 Time Only',
  lockedOneTimeBody:
    'This device or account has already used its one-time invitation code generation.',
  inviterLabel: 'Inviter',
  phoneLabel: 'Phone',
  nameLabel: 'Name',
  generatedGiftCodeLabel: 'Your Generated Gift Bonus Code',
  sendToInviter: 'Send to Inviter',
  giftCodeCopiedNote: 'Gift bonus code copied. Send it back to your inviter.',
  giftShareOpenedNote: 'Share sheet opened with your Gift Bonus Code.',
  giftShareCopiedNote: 'Message copied! Paste it to your inviter on Telegram or WhatsApp.',
  shareTitleReturnGift: 'Send Gift Bonus Code to Inviter',
  signInToVerify: 'Sign in with your registered phone number to verify an inviter code.',
  pasteInviterPlaceholder: `Paste ${INVITER_PREFIX}... code or full invitation message`,
  verifyInviterBtn: 'Verify Inviter Code',
  inviterVerified: 'Inviter Verified',
  generateOneTimeGiftBtn: 'Generate 1-Time Gift Code for Inviter',
  errSignInFirst: 'Please register or sign in with a phone number first.',
  errPasteInviterFirst: 'Paste an inviter code or shared invitation message first.',
  errSelfInvite: 'Self-invitation is not allowed. Please use a friend’s inviter code.',
  errInvalidInviter: `Invalid or incomplete ${INVITER_PREFIX}... invitation code. Please double-check and try again.`,
  errGenAlreadyLocked: 'One-time code generation is already locked.',

  giftBoxTitle: 'Gift / Bonus Box',
  giftBoxSub: `Redeem received ${GIFT_PREFIX}... or promo codes`,
  claimedBadge: (count) => `${count} Claimed`,
  redeemPlaceholder: `Paste ${GIFT_PREFIX}... code (or full message) or admin gift code`,
  verifying: 'Verifying...',
  redeemBonusBtn: 'Redeem Bonus Code',
  invitationRewardsHeader: 'Invitation Rewards',
  finishMoreOrders: (r) => `Finish ${r} more order${r === 1 ? '' : 's'}`,
  statusInWallet: 'In Wallet',
  statusLocked: 'Locked',
  errInvalidGift: `Invalid or incomplete ${GIFT_PREFIX}... bonus code. Please double-check the code.`,
  errSelfGift: 'You cannot redeem your own generated invitation gift code.',
  errGiftNotForAccount: 'This gift bonus code was issued for a different inviter phone number.',
  errGiftAlreadyRedeemed: (name) => `Gift code from ${name} has already been redeemed.`,
  msgGiftLockedPending: (amount, name, r) =>
    `+${amount} ${REWARD_UNIT} invitation bonus locked from ${name}! Complete your remaining ${r} order${r === 1 ? '' : 's'} to add it to your wallet and unlock withdrawal.`,
  msgGiftCreditedNow: (amount, name) =>
    `+${amount} ${REWARD_UNIT} invitation bonus from ${name} has been added to your wallet!`,
  errUnableRedeem: 'Unable to redeem code. Please try again.',

  shareDialogTitle: 'Share APK & Code',
  shareDialogSub: 'Choose how you want to invite your friend.',
  closeLabel: 'Close',
  option1Title: 'Option 1: Share Website Link',
  option2Title: 'Option 2: Share Installed APK File',
  preparingApk: 'Preparing GOM.apk...',
  option2Sub: 'Sends GOM.apk directly with your invite code',

  myTeamModalSub: 'Successfully invited friends & received gifts',
  closeMyTeamLabel: 'Close My Team',
  statTeam: 'Team',
  statLocked: 'Locked',
  statInWallet: 'In Wallet',
  noInvitedYet: 'No invited friends yet',
  noInvitedHint: (bonus, unit) =>
    `Share your inviter code, then redeem your friend's Gift Bonus Code in the Gift / Bonus Box to add them to your team and receive ${bonus} ${unit}.`,
  receivedGiftListTitle: (count) => `Received Gift List (${count})`,
  ordersLeftToUnlock: (r) => `${r} order${r === 1 ? '' : 's'} left to unlock`,
  verifiedMember: 'Verified Member',
  defaultMemberName: 'GOM Member',

  shareWebsite: {
    intro: `Join me on ${APP_NAME} and get a 1,500 ${REWARD_UNIT} registration bonus!`,
    linkLabel: (url) => `App link: ${url}`,
    stepsHeader: 'How to claim your bonus & send the gift code:',
    steps: [
      `Step 1: Register to get the bonus — Open the link above, install ${APP_NAME}, and register to get your 1,500 ${REWARD_UNIT} registration bonus.`,
      'Step 2: Send gift code to your inviter on the Gift page — Go to My page and tap Gift Box & Promo Rewards (Gift page).',
      'How to generate the code:',
      '1. Under Invited by Someone?, paste my inviter code below.',
      '2. Tap Verify Inviter Code.',
      '3. Tap Generate 1-Time Gift Code for Inviter.',
      '4. Tap Send to Inviter (or copy the generated code and send it back to me).',
    ],
    codeLabel: 'My Inviter Code (tap to copy):',
  },
  shareApk: {
    intro: `Install the attached ${APK_FILE_NAME} file to join me on ${APP_NAME} and get a 1,500 ${REWARD_UNIT} registration bonus!`,
    stepsHeader: 'How to claim your bonus & send the gift code:',
    steps: [
      `Step 1: Register to get the bonus — Install and open the attached ${APK_FILE_NAME} app, then register with your phone number to get your 1,500 ${REWARD_UNIT} bonus.`,
      'Step 2: Send gift code to your inviter on the Gift page — Go to My page and tap Gift Box & Promo Rewards (Gift page).',
      'How to generate the code:',
      '1. Under Invited by Someone?, paste my inviter code below.',
      '2. Tap Verify Inviter Code.',
      '3. Tap Generate 1-Time Gift Code for Inviter.',
      '4. Tap Send to Inviter (or copy the generated code and send it back to me).',
    ],
    codeLabel: 'My Inviter Code (tap to copy):',
  },
  shareReturnGift: {
    intro: (name) => `Hi ${name}, I installed ${APP_NAME} using your invitation!`,
    stepsHeader: `How to claim your ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT} bonus:`,
    steps: [
      '1. Copy the Gift Bonus Code below.',
      `2. Open ${APP_NAME}, go to My page, and tap Gift Box & Promo Rewards.`,
      '3. Paste the code into Gift / Bonus Box and tap Redeem Bonus Code.',
      '4. Complete your assigned orders to add the bonus to your wallet.',
    ],
    codeLabel: 'My Gift Bonus Code (tap to copy):',
  },
};

export const INVITE_TRANSLATIONS: Record<Language, InviteTranslationPack> = {
  en: EN_PACK,
  am: {
    menuTitle: 'ግብዣ',
    menuLockedSub: (amount) => `${amount} ተቆልፏል · ለመክፈት ትዕዛዞችን ያጠናቅቁ`,
    centerTitle: 'የግብዣ እና የስጦታ ቦነስ ማዕከል',
    centerSubtitle: (bonus, unit) => `በእያንዳንዱ ጓደኛ ${bonus} ${unit} ያግኙ · ሁሉም ትዕዛዞች ሲጠናቀቁ ይከፈታል`,

    gateShortcutTitle: 'ድረ-ገጹን በChrome ይክፈቱ',
    gateApkTitle: 'የAndroid APK ማውረድ ያስፈልጋል',
    gateShortcutBody:
      'GOMን የከፈቱት ከተጫነ የአሳሽ አቋራጭ (shortcut) ነው። ከአቋራጭ ላይ APK ማውረድ አይቻልም። እባክዎ ይህን አቋራጭ ያስወግዱና ድረ-ገጹን በChrome በመክፈት GOM.apk ያውርዱ።',
    gateApkBody:
      'ግብዣዎችን፣ የAPK ማጋራትን እና የስጦታ ቦነስ ሽልማቶችን ሙሉ በሙሉ ለመጠቀም እባክዎ የAndroid APK ከድረ-ገጹ ያውርዱ።',
    gateStartingDownload: 'ማውረድ እየጀመረ ነው...',
    gateDownloadBtn: 'GOM.apk አውርድ',

    rulesTitle: 'የግብዣ እና የስጦታ ቦነስ ህጎች',
    rulesBodyPrefix: 'ያግኙ',
    rulesBodySuffix:
      'በእያንዳንዱ ለጋበዙት ጓደኛ (ለአንድ ተጋባዥ 1 ጊዜ ብቻ)። ኮድዎን ያጋሩ፣ የፈጠሩትን የስጦታ ቦነስ ኮድ መልሰው እንዲልኩልዎ ያድርጉ እና ከታች ያስገቡ።',
    lockedNotice: (n) =>
      `የግብዣ ገቢዎች ሁሉንም ${n} የተመደቡ ትዕዛዞች እስኪያጠናቅቁ ድረስ ተቆልፈው ይቆያሉ፤ ወደ ቦርሳዎ ሊጨመሩ ወይም ሊወጡ አይችሉም። ሲጠናቀቁ በማሳወቂያ ወደ ቦርሳዎ በራስ-ሰር ይጨመራሉ።`,
    statPerFriend: 'በአንድ ጓደኛ',
    statLockedPending: 'የተቆለፈ ገቢ',
    statOrdersDone: 'የተጠናቀቁ ትዕዛዞች',
    myTeam: 'ቡድኔ',
    myTeamBtnSubHasFriends: (count) => `${count} የተጋበዙ ጓደኞች እና የስጦታ ዝርዝር`,
    myTeamBtnSubEmpty: 'የተጋበዙ ጓደኞችን እና የተቀበሉትን ስጦታ ይመልከቱ',

    inviteFriendsTitle: 'ጓደኞችን ይጋብዙ እና APK ያጋሩ',
    inviteFriendsSub: 'የግል ኮድዎን ወይም የGOM መተግበሪያን በቀጥታ ያጋሩ።',
    copiesBadge: (count) => `${count} ቅጂዎች`,
    registerToUnlockInvite:
      'የግል የግብዣ ኮድዎን እና የAPK ማጋሪያ አማራጮችን ለመክፈት በስልክ ቁጥርዎ ይመዝገቡ ወይም ይግቡ።',
    yourInviterCodeLabel: 'የእርስዎ የግል የግብዣ ኮድ',
    copied: 'ተቀድቷል',
    copyCode: 'ኮድ ቅዳ',
    shareApkAndCode: 'APK እና ኮድ አጋራ',
    preparingLink: 'ሊንክ እየተዘጋጀ ነው...',
    shareWebsiteLinkAndCode: 'የድረ-ገጽ ሊንክ እና ኮድ አጋራ',
    inviterCodeCopied: 'የግብዣ ኮድ ወደ ቅንጥብ ሰሌዳ ተቀድቷል።',
    shareLinkReady: 'የግብዣ ሊንክ ለማጋራት ዝግጁ ነው!',
    shareLinkCopied: 'የግብዣ መልእክት ወደ ቅንጥብ ሰሌዳ ተቀድቷል።',
    shareOpenError: 'የማጋሪያ መስኮቱን መክፈት አልተቻለም። እባክዎ ኮዱን በመቅዳት ይሞክሩ።',
    shareApkFallback: 'በዚህ መሣሪያ ላይ APK ፋይል አልተገኘም። በምትኩ የግብዣ ሊንክ መልእክት ተጋርቷል።',
    shareApkReady: 'GOM.apk እና የግብዣ ኮድዎ ለማጋራት ዝግጁ ናቸው!',
    shareApkError: 'APK ፋይሉን ለማጋራት ማዘጋጀት አልተቻለም።',
    shareTitleLink: 'የGOM ግብዣ ሊንክ አጋራ',
    shareTitleApk: 'GOM APK አጋራ',

    invitedBySomeoneTitle: 'በሌላ ሰው ተጋብዘዋል?',
    invitedBySomeoneSub: 'ለጋባዥዎ የ1 ጊዜ የስጦታ ቦነስ ኮድ ይፍጠሩ።',
    lockedBadge: 'ተቆልፏል',
    lockedOneTimeHeader: 'ተቆልፏል · 1 ጊዜ ብቻ',
    lockedOneTimeBody: 'ይህ መሣሪያ ወይም መለያ የአንድ ጊዜ የግብዣ ኮድ መፍጠር መብቱን አስቀድሞ ተጠቅሟል።',
    inviterLabel: 'ጋባዥ',
    phoneLabel: 'ስልክ',
    nameLabel: 'ስም',
    generatedGiftCodeLabel: 'የፈጠሩት የስጦታ ቦነስ ኮድ',
    sendToInviter: 'ለጋባዥ ላክ',
    giftCodeCopiedNote: 'የስጦታ ቦነስ ኮድ ተቀድቷል። ለጋባዥዎ መልሰው ይላኩት።',
    giftShareOpenedNote: 'የስጦታ ቦነስ ኮድዎ ያለበት የማጋሪያ መስኮት ተከፍቷል።',
    giftShareCopiedNote: 'መልእክቱ ተቀድቷል! በTelegram ወይም WhatsApp ለጋባዥዎ ይላኩት።',
    shareTitleReturnGift: 'የስጦታ ቦነስ ኮድ ለጋባዥ ላክ',
    signInToVerify: 'የጋባዥ ኮድ ለማረጋገጥ በተመዘገቡበት ስልክ ቁጥር ይግቡ።',
    pasteInviterPlaceholder: `${INVITER_PREFIX}... ኮድ ወይም ሙሉ የግብዣ መልእክት እዚህ ይለጥፉ`,
    verifyInviterBtn: 'የጋባዥ ኮድ አረጋግጥ',
    inviterVerified: 'ጋባዥ ተረጋግጧል',
    generateOneTimeGiftBtn: 'ለጋባዥ የ1 ጊዜ የስጦታ ኮድ ፍጠር',
    errSignInFirst: 'እባክዎ መጀመሪያ በስልክ ቁጥር ይመዝገቡ ወይም ይግቡ።',
    errPasteInviterFirst: 'እባክዎ መጀመሪያ የጋባዥ ኮድ ወይም የተጋራ የግብዣ መልእክት ይለጥፉ።',
    errSelfInvite: 'ራስን መጋበዝ አይፈቀድም። እባክዎ የጓደኛዎን የግብዣ ኮድ ይጠቀሙ።',
    errInvalidInviter: `ትክክለኛ ያልሆነ ወይም ያልተሟላ ${INVITER_PREFIX}... የግብዣ ኮድ። እባክዎ እንደገና ያረጋግጡ።`,
    errGenAlreadyLocked: 'የአንድ ጊዜ ኮድ መፍጠር አስቀድሞ ተቆልፏል።',

    giftBoxTitle: 'የስጦታ / ቦነስ ሳጥን',
    giftBoxSub: `የተቀበሉትን ${GIFT_PREFIX}... ወይም የማስተዋወቂያ ኮዶች ይመልሱ`,
    claimedBadge: (count) => `${count} የተወሰዱ`,
    redeemPlaceholder: `${GIFT_PREFIX}... ኮድ (ወይም ሙሉ መልእክት) ወይም የአድሚን ኮድ ይለጥፉ`,
    verifying: 'በማረጋገጥ ላይ...',
    redeemBonusBtn: 'የቦነስ ኮድ ተጠቀም',
    invitationRewardsHeader: 'የግብዣ ሽልማቶች',
    finishMoreOrders: (r) => `ተጨማሪ ${r} ትዕዛዞችን ያጠናቅቁ`,
    statusInWallet: 'በቦርሳ ውስጥ',
    statusLocked: 'ተቆልፏል',
    errInvalidGift: `ትክክለኛ ያልሆነ ወይም ያልተሟላ ${GIFT_PREFIX}... የስጦታ ቦነስ ኮድ። እባክዎ ኮዱን ያረጋግጡ።`,
    errSelfGift: 'ራስዎ የፈጠሩትን የግብዣ ስጦታ ኮድ መጠቀም አይችሉም።',
    errGiftNotForAccount: 'ይህ የስጦታ ቦነስ ኮድ የተዘጋጀው ለሌላ የጋባዥ ስልክ ቁጥር ነው።',
    errGiftAlreadyRedeemed: (name) => `ከ${name} የተገኘው የስጦታ ኮድ አስቀድሞ ተወስዷል።`,
    msgGiftLockedPending: (amount, name, r) =>
      `ከ${name} +${amount} ${REWARD_UNIT} የግብዣ ቦነስ ተቆልፏል! ወደ ቦርሳዎ ለመጨመር እና ለማውጣት የቀሩትን ${r} ትዕዛዞች ያጠናቅቁ።`,
    msgGiftCreditedNow: (amount, name) =>
      `ከ${name} +${amount} ${REWARD_UNIT} የግብዣ ቦነስ ወደ ቦርሳዎ ተጨምሯል!`,
    errUnableRedeem: 'ኮዱን መጠቀም አልተቻለም። እባክዎ እንደገና ይሞክሩ።',

    shareDialogTitle: 'APK እና ኮድ አጋራ',
    shareDialogSub: 'ጓደኛዎን እንዴት መጋበዝ እንደሚፈልጉ ይምረጡ።',
    closeLabel: 'ዝጋ',
    option1Title: 'አማራጭ 1፦ የድረ-ገጽ ሊንክ አጋራ',
    option2Title: 'አማራጭ 2፦ የተጫነውን APK ፋይል አጋራ',
    preparingApk: 'GOM.apk እየተዘጋጀ ነው...',
    option2Sub: 'GOM.apk ን ከግብዣ ኮድዎ ጋር በቀጥታ ይልካል',

    myTeamModalSub: 'በተሳካ ሁኔታ የተጋበዙ ጓደኞች እና የተቀበሉት ስጦታዎች',
    closeMyTeamLabel: 'ቡድኔን ዝጋ',
    statTeam: 'ቡድን',
    statLocked: 'ተቆልፏል',
    statInWallet: 'በቦርሳ ውስጥ',
    noInvitedYet: 'እስካሁን የተጋበዙ ጓደኞች የሉም',
    noInvitedHint: (bonus, unit) =>
      `የግብዣ ኮድዎን ያጋሩ፣ ከዚያ የጓደኛዎን የስጦታ ቦነስ ኮድ በስጦታ / ቦነስ ሳጥን ውስጥ በማስገባት ወደ ቡድንዎ ያክሉ እና ${bonus} ${unit} ይቀበሉ።`,
    receivedGiftListTitle: (count) => `የተቀበሉ የስጦታ ዝርዝር (${count})`,
    ordersLeftToUnlock: (r) => `ለመክፈት ${r} ትዕዛዞች ቀርተዋል`,
    verifiedMember: 'የተረጋገጠ አባል',
    defaultMemberName: 'የGOM አባል',

    shareWebsite: {
      intro: `በ${APP_NAME} ላይ ይቀላቀሉኝ እና የ1,500 ${REWARD_UNIT} የምዝገባ ቦነስ ያግኙ!`,
      linkLabel: (url) => `የመተግበሪያ ሊንክ፦ ${url}`,
      stepsHeader: 'ቦነስዎን ለማግኘት እና የስጦታ ኮድ ለመላክ፦',
      steps: [
        `ደረጃ 1፦ ቦነስ ለማግኘት ይመዝገቡ — ከላይ ያለውን ሊንክ ይክፈቱ፣ ${APP_NAME}ን ይጫኑ እና የ1,500 ${REWARD_UNIT} የምዝገባ ቦነስ ለማግኘት ይመዝገቡ።`,
        'ደረጃ 2፦ በስጦታ ገጽ ላይ ለጋባዥዎ የስጦታ ኮድ ይላኩ — ወደ "My" ገጽ ይሂዱ እና የስጦታ ሳጥን እና የማስተዋወቂያ ሽልማቶች (Gift Box & Promo Rewards) የሚለውን ይጫኑ።',
        'ኮዱን እንዴት እንደሚፈጥሩ፦',
        '1. "በሌላ ሰው ተጋብዘዋል?" ስር ከታች ያለውን የግብዣ ኮዴን ይለጥፉ።',
        '2. "የጋባዥ ኮድ አረጋግጥ" የሚለውን ይጫኑ።',
        '3. "ለጋባዥ የ1 ጊዜ የስጦታ ኮድ ፍጠር" የሚለውን ይጫኑ።',
        '4. "ለጋባዥ ላክ" የሚለውን ይጫኑ (ወይም የፈጠሩትን ኮድ ቀድተው መልሰው ይላኩልኝ)።',
      ],
      codeLabel: 'የእኔ የግብዣ ኮድ (ለመቅዳት ይጫኑ)፦',
    },
    shareApk: {
      intro: `የተያያዘውን ${APK_FILE_NAME} ፋይል በመጫን በ${APP_NAME} ላይ ይቀላቀሉኝ እና የ1,500 ${REWARD_UNIT} የምዝገባ ቦነስ ያግኙ!`,
      stepsHeader: 'ቦነስዎን ለማግኘት እና የስጦታ ኮድ ለመላክ፦',
      steps: [
        `ደረጃ 1፦ ቦነስ ለማግኘት ይመዝገቡ — የተያያዘውን ${APK_FILE_NAME} ይጫኑና ይክፈቱ፣ ከዚያ የ1,500 ${REWARD_UNIT} ቦነስ ለማግኘት በስልክ ቁጥርዎ ይመዝገቡ።`,
        'ደረጃ 2፦ በስጦታ ገጽ ላይ ለጋባዥዎ የስጦታ ኮድ ይላኩ — ወደ "My" ገጽ ይሂዱ እና የስጦታ ሳጥን እና የማስተዋወቂያ ሽልማቶች (Gift Box & Promo Rewards) የሚለውን ይጫኑ።',
        'ኮዱን እንዴት እንደሚፈጥሩ፦',
        '1. "በሌላ ሰው ተጋብዘዋል?" ስር ከታች ያለውን የግብዣ ኮዴን ይለጥፉ።',
        '2. "የጋባዥ ኮድ አረጋግጥ" የሚለውን ይጫኑ።',
        '3. "ለጋባዥ የ1 ጊዜ የስጦታ ኮድ ፍጠር" የሚለውን ይጫኑ።',
        '4. "ለጋባዥ ላክ" የሚለውን ይጫኑ (ወይም የፈጠሩትን ኮድ ቀድተው መልሰው ይላኩልኝ)።',
      ],
      codeLabel: 'የእኔ የግብዣ ኮድ (ለመቅዳት ይጫኑ)፦',
    },
    shareReturnGift: {
      intro: (name) => `ሰላም ${name}፣ የእርስዎን ግብዣ ተጠቅሜ ${APP_NAME}ን ጭኛለሁ!`,
      stepsHeader: `የ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT} ቦነስዎን እንዴት እንደሚወስዱ፦`,
      steps: [
        '1. ከታች ያለውን የስጦታ ቦነስ ኮድ ይቅዱ።',
        `2. ${APP_NAME}ን ይክፈቱ፣ ወደ "My" ገጽ ይሂዱ እና የስጦታ ሳጥን እና የማስተዋወቂያ ሽልማቶች (Gift Box & Promo Rewards) የሚለውን ይጫኑ።`,
        '3. ኮዱን በስጦታ / ቦነስ ሳጥን ውስጥ ይለጥፉ እና "የቦነስ ኮድ ተጠቀም" የሚለውን ይጫኑ።',
        '4. ቦነሱ ወደ ቦርሳዎ እንዲጨመር የተመደቡ ትዕዛዞችዎን ያጠናቅቁ።',
      ],
      codeLabel: 'የእኔ የስጦታ ቦነስ ኮድ (ለመቅዳት ይጫኑ)፦',
    },
  },
  ar: {
    menuTitle: 'الدعوة',
    menuLockedSub: (amount) => `${amount} مقفل · أكمل الطلبات للفتح`,
    centerTitle: 'مركز الدعوة ومكافآت الهدايا',
    centerSubtitle: (bonus, unit) => `اربح ${bonus} ${unit} لكل صديق · تُفتح بعد إكمال جميع الطلبات`,

    gateShortcutTitle: 'افتح الموقع في Chrome',
    gateApkTitle: 'يلزم تحميل تطبيق Android APK',
    gateShortcutBody:
      'أنت تفتح GOM من اختصار متصفح مثبت. لا يمكنك تحميل APK من الاختصار. يرجى إزالة هذا الاختصار وفتح الموقع في Chrome لتحميل GOM.apk للوصول الكامل للدعوات.',
    gateApkBody:
      'يرجى تحميل تطبيق Android APK من الموقع ليعمل النظام بالكامل للدعوات ومشاركة APK ومكافآت الهدايا.',
    gateStartingDownload: 'جارٍ بدء التحميل...',
    gateDownloadBtn: 'تحميل GOM.apk',

    rulesTitle: 'قواعد الدعوة ومكافآت الهدايا',
    rulesBodyPrefix: 'اربح',
    rulesBodySuffix:
      'لكل صديق تتم دعوته (مرة واحدة فقط لكل مستخدم مدعو). شارك رمزك، واطلب منهم إرسال رمز الهدية الخاص بهم واستردده أدناه.',
    lockedNotice: (n) =>
      `تظل أرباح الدعوات مقفلة ولا يمكن إضافتها إلى محفظتك أو سحبها حتى تكمل جميع الطلبات المخصصة (${n}). بعد الإكمال، تُضاف تلقائيًا إلى محفظتك مع إشعار.`,
    statPerFriend: 'لكل صديق',
    statLockedPending: 'قيد الانتظار',
    statOrdersDone: 'الطلبات المنجزة',
    myTeam: 'فريقي',
    myTeamBtnSubHasFriends: (count) => `${count} صديق مدعو وقائمة الهدايا`,
    myTeamBtnSubEmpty: 'عرض الأصدقاء المدعوين والهدايا المستلمة',

    inviteFriendsTitle: 'ادعُ الأصدقاء وشارك APK',
    inviteFriendsSub: 'شارك رمزك الشخصي أو تطبيق GOM مباشرة.',
    copiesBadge: (count) => `${count} نسخ`,
    registerToUnlockInvite:
      'سجّل أو سجّل الدخول برقم هاتفك لفتح رمز الدعوة الشخصي وخيارات مشاركة APK.',
    yourInviterCodeLabel: 'رمز الدعوة الشخصي الخاص بك',
    copied: 'تم النسخ',
    copyCode: 'نسخ الرمز',
    shareApkAndCode: 'مشاركة APK والرمز',
    preparingLink: 'جارٍ تجهيز الرابط...',
    shareWebsiteLinkAndCode: 'مشاركة رابط الموقع والرمز',
    inviterCodeCopied: 'تم نسخ رمز الدعوة إلى الحافظة.',
    shareLinkReady: 'رابط الدعوة جاهز للمشاركة!',
    shareLinkCopied: 'تم نسخ رسالة الدعوة إلى الحافظة.',
    shareOpenError: 'تعذر فتح نافذة المشاركة. يرجى نسخ الرمز بدلاً من ذلك.',
    shareApkFallback: 'ملف APK غير متاح على هذا الجهاز. تمت مشاركة رسالة رابط الدعوة بدلاً منه.',
    shareApkReady: 'GOM.apk ورمز الدعوة جاهزان للمشاركة!',
    shareApkError: 'تعذر تجهيز ملف APK للمشاركة.',
    shareTitleLink: 'مشاركة رابط دعوة GOM',
    shareTitleApk: 'مشاركة GOM APK',

    invitedBySomeoneTitle: 'هل تمت دعوتك من قبل شخص ما؟',
    invitedBySomeoneSub: 'أنشئ رمز هدية لمرة واحدة للشخص الذي دعاك.',
    lockedBadge: 'مقفل',
    lockedOneTimeHeader: 'مقفل · مرة واحدة فقط',
    lockedOneTimeBody: 'لقد استخدم هذا الجهاز أو الحساب بالفعل ميزة إنشاء رمز الدعوة لمرة واحدة.',
    inviterLabel: 'الداعي',
    phoneLabel: 'الهاتف',
    nameLabel: 'الاسم',
    generatedGiftCodeLabel: 'رمز الهدية الذي تم إنشاؤه',
    sendToInviter: 'إرسال إلى الداعي',
    giftCodeCopiedNote: 'تم نسخ رمز الهدية. أرسله مرة أخرى إلى الداعي.',
    giftShareOpenedNote: 'تم فتح نافذة المشاركة مع رمز الهدية.',
    giftShareCopiedNote: 'تم نسخ الرسالة! الصقها وأرسلها إلى الداعي عبر Telegram أو WhatsApp.',
    shareTitleReturnGift: 'إرسال رمز الهدية إلى الداعي',
    signInToVerify: 'سجّل الدخول برقم هاتفك المسجل للتحقق من رمز الداعي.',
    pasteInviterPlaceholder: `الصق رمز ${INVITER_PREFIX}... أو رسالة الدعوة الكاملة`,
    verifyInviterBtn: 'التحقق من رمز الداعي',
    inviterVerified: 'تم التحقق من الداعي',
    generateOneTimeGiftBtn: 'إنشاء رمز هدية لمرة واحدة للداعي',
    errSignInFirst: 'يرجى التسجيل أو تسجيل الدخول برقم هاتف أولاً.',
    errPasteInviterFirst: 'الصق رمز الداعي أو رسالة الدعوة المشتركة أولاً.',
    errSelfInvite: 'لا يُسمح بدعوة النفس. يرجى استخدام رمز دعوة صديق.',
    errInvalidInviter: `رمز دعوة ${INVITER_PREFIX}... غير صالح أو غير مكتمل. يرجى التحقق والمحاولة مرة أخرى.`,
    errGenAlreadyLocked: 'تم قفل إنشاء الرمز لمرة واحدة بالفعل.',

    giftBoxTitle: 'صندوق الهدايا / المكافآت',
    giftBoxSub: `استرد رموز ${GIFT_PREFIX}... المستلمة أو رموز العروض`,
    claimedBadge: (count) => `تم استلام ${count}`,
    redeemPlaceholder: `الصق رمز ${GIFT_PREFIX}... (أو الرسالة الكاملة) أو رمز الإدارة`,
    verifying: 'جارٍ التحقق...',
    redeemBonusBtn: 'استرداد رمز المكافأة',
    invitationRewardsHeader: 'مكافآت الدعوات',
    finishMoreOrders: (r) => `أكمل ${r} طلبات متبقية`,
    statusInWallet: 'في المحفظة',
    statusLocked: 'مقفل',
    errInvalidGift: `رمز هدية ${GIFT_PREFIX}... غير صالح أو غير مكتمل. يرجى مراجعة الرمز.`,
    errSelfGift: 'لا يمكنك استرداد رمز الهدية الذي أنشأته بنفسك.',
    errGiftNotForAccount: 'تم إصدار رمز الهدية هذا لرقم هاتف داعٍ مختلف.',
    errGiftAlreadyRedeemed: (name) => `تم استرداد رمز الهدية من ${name} مسبقًا.`,
    msgGiftLockedPending: (amount, name, r) =>
      `تم قفل مكافأة دعوة +${amount} ${REWARD_UNIT} من ${name}! أكمل طلباتك المتبقية (${r}) لإضافتها إلى محفظتك وفتح السحب.`,
    msgGiftCreditedNow: (amount, name) =>
      `تمت إضافة مكافأة دعوة +${amount} ${REWARD_UNIT} من ${name} إلى محفظتك!`,
    errUnableRedeem: 'تعذر استرداد الرمز. يرجى المحاولة مرة أخرى.',

    shareDialogTitle: 'مشاركة APK والرمز',
    shareDialogSub: 'اختر طريقة دعوة صديقك.',
    closeLabel: 'إغلاق',
    option1Title: 'الخيار 1: مشاركة رابط الموقع',
    option2Title: 'الخيار 2: مشاركة ملف APK المثبت',
    preparingApk: 'جارٍ تجهيز GOM.apk...',
    option2Sub: 'يرسل GOM.apk مباشرة مع رمز الدعوة الخاص بك',

    myTeamModalSub: 'الأصدقاء المدعوون بنجاح والهدايا المستلمة',
    closeMyTeamLabel: 'إغلاق فريقي',
    statTeam: 'الفريق',
    statLocked: 'مقفل',
    statInWallet: 'في المحفظة',
    noInvitedYet: 'لا يوجد أصدقاء مدعوون بعد',
    noInvitedHint: (bonus, unit) =>
      `شارك رمز الدعوة الخاص بك، ثم استرد رمز هدية صديقك في صندوق الهدايا / المكافآت لإضافته إلى فريقك والحصول على ${bonus} ${unit}.`,
    receivedGiftListTitle: (count) => `قائمة الهدايا المستلمة (${count})`,
    ordersLeftToUnlock: (r) => `تبقّى ${r} طلبات للفتح`,
    verifiedMember: 'عضو موثّق',
    defaultMemberName: 'عضو GOM',

    shareWebsite: {
      intro: `انضم إليّ على ${APP_NAME} واحصل على مكافأة تسجيل 1,500 ${REWARD_UNIT}!`,
      linkLabel: (url) => `رابط التطبيق: ${url}`,
      stepsHeader: 'كيفية الحصول على مكافأتك وإرسال رمز الهدية:',
      steps: [
        `الخطوة 1: سجّل للحصول على المكافأة — افتح الرابط أعلاه، وثبّت ${APP_NAME}، وسجّل للحصول على مكافأة التسجيل 1,500 ${REWARD_UNIT}.`,
        'الخطوة 2: أرسل رمز الهدية إلى الداعي من صفحة الهدايا — انتقل إلى صفحة "My" واضغط على صندوق الهدايا ومكافآت العروض.',
        'كيفية إنشاء الرمز:',
        '1. أسفل "هل تمت دعوتك من قبل شخص ما؟"، الصق رمز الدعوة أدناه.',
        '2. اضغط على "التحقق من رمز الداعي".',
        '3. اضغط على "إنشاء رمز هدية لمرة واحدة للداعي".',
        '4. اضغط على "إرسال إلى الداعي" (أو انسخ الرمز وأرسله إليّ).',
      ],
      codeLabel: 'رمز الدعوة الخاص بي (اضغط للنسخ):',
    },
    shareApk: {
      intro: `ثبّت ملف ${APK_FILE_NAME} المرفق للانضمام إليّ على ${APP_NAME} والحصول على مكافأة تسجيل 1,500 ${REWARD_UNIT}!`,
      stepsHeader: 'كيفية الحصول على مكافأتك وإرسال رمز الهدية:',
      steps: [
        `الخطوة 1: سجّل للحصول على المكافأة — ثبّت تطبيق ${APK_FILE_NAME} وافتحه، ثم سجّل برقم هاتفك للحصول على 1,500 ${REWARD_UNIT}.`,
        'الخطوة 2: أرسل رمز الهدية إلى الداعي من صفحة الهدايا — انتقل إلى صفحة "My" واضغط على صندوق الهدايا ومكافآت العروض.',
        'كيفية إنشاء الرمز:',
        '1. أسفل "هل تمت دعوتك من قبل شخص ما؟"، الصق رمز الدعوة أدناه.',
        '2. اضغط على "التحقق من رمز الداعي".',
        '3. اضغط على "إنشاء رمز هدية لمرة واحدة للداعي".',
        '4. اضغط على "إرسال إلى الداعي" (أو انسخ الرمز وأرسله إليّ).',
      ],
      codeLabel: 'رمز الدعوة الخاص بي (اضغط للنسخ):',
    },
    shareReturnGift: {
      intro: (name) => `مرحبًا ${name}، لقد ثبّتُ ${APP_NAME} باستخدام دعوتك!`,
      stepsHeader: `كيفية الحصول على مكافأة ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT}:`,
      steps: [
        '1. انسخ رمز الهدية أدناه.',
        `2. افتح ${APP_NAME}، وانتقل إلى صفحة "My"، واضغط على صندوق الهدايا ومكافآت العروض.`,
        '3. الصق الرمز في صندوق الهدايا / المكافآت واضغط على "استرداد رمز المكافأة".',
        '4. أكمل طلباتك المخصصة لإضافة المكافأة إلى محفظتك.',
      ],
      codeLabel: 'رمز الهدية الخاص بي (اضغط للنسخ):',
    },
  },
  zh: {
    menuTitle: '邀请好友',
    menuLockedSub: (amount) => `${amount} 待解锁 · 完成订单即可解锁`,
    centerTitle: '邀请与礼金奖励中心',
    centerSubtitle: (bonus, unit) => `每邀请一位好友赚取 ${bonus} ${unit} · 完成全部订单后解锁`,

    gateShortcutTitle: '请在 Chrome 中打开网站',
    gateApkTitle: '需要下载 Android APK',
    gateShortcutBody:
      '您当前是从已安装的浏览器快捷方式打开 GOM 的。快捷方式内无法下载 APK。请先移除该快捷方式，然后在 Chrome 中打开网站下载 GOM.apk 以使用完整邀请功能。',
    gateApkBody: '请从网站下载 Android APK，以完整使用邀请、APK 分享和礼金奖励功能。',
    gateStartingDownload: '正在开始下载...',
    gateDownloadBtn: '下载 GOM.apk',

    rulesTitle: '邀请与礼金奖励规则',
    rulesBodyPrefix: '赚取',
    rulesBodySuffix:
      '每成功邀请一位好友（每位被邀请用户严格限领 1 次）。分享您的邀请码，让对方发回生成的礼金码并在下方兑换。',
    lockedNotice: (n) =>
      `邀请奖励将保持锁定状态，在您完成全部 ${n} 笔指定订单前无法计入钱包或提现。完成后将自动发放至您的钱包并发送通知。`,
    statPerFriend: '每位好友',
    statLockedPending: '待解锁金额',
    statOrdersDone: '已完成订单',
    myTeam: '我的团队',
    myTeamBtnSubHasFriends: (count) => `已邀请 ${count} 位好友及礼金记录`,
    myTeamBtnSubEmpty: '查看已邀请好友及收到的礼金',

    inviteFriendsTitle: '邀请好友与分享 APK',
    inviteFriendsSub: '直接分享您的专属邀请码或 GOM 安装包。',
    copiesBadge: (count) => `已复制 ${count} 次`,
    registerToUnlockInvite: '使用手机号注册或登录后即可解锁专属邀请码和 APK 分享功能。',
    yourInviterCodeLabel: '您的专属邀请码',
    copied: '已复制',
    copyCode: '复制邀请码',
    shareApkAndCode: '分享 APK 与邀请码',
    preparingLink: '正在准备链接...',
    shareWebsiteLinkAndCode: '分享网站链接与邀请码',
    inviterCodeCopied: '邀请码已复制到剪贴板。',
    shareLinkReady: '邀请链接已准备好分享！',
    shareLinkCopied: '邀请消息已复制到剪贴板。',
    shareOpenError: '无法打开分享窗口，请尝试复制邀请码。',
    shareApkFallback: '此设备暂无法获取 APK 文件，已改为分享邀请链接消息。',
    shareApkReady: 'GOM.apk 和您的邀请码已准备好分享！',
    shareApkError: '无法准备 APK 文件进行分享。',
    shareTitleLink: '分享 GOM 邀请链接',
    shareTitleApk: '分享 GOM APK',

    invitedBySomeoneTitle: '有人邀请了您？',
    invitedBySomeoneSub: '为您的邀请人生成一次性礼金奖励码。',
    lockedBadge: '已锁定',
    lockedOneTimeHeader: '已锁定 · 仅限 1 次',
    lockedOneTimeBody: '此设备或账户已使用过一次性邀请码生成机会。',
    inviterLabel: '邀请人',
    phoneLabel: '手机号',
    nameLabel: '姓名',
    generatedGiftCodeLabel: '您生成的礼金奖励码',
    sendToInviter: '发送给邀请人',
    giftCodeCopiedNote: '礼金奖励码已复制，请发回给您的邀请人。',
    giftShareOpenedNote: '已打开包含礼金奖励码的分享窗口。',
    giftShareCopiedNote: '消息已复制！请通过 Telegram 或 WhatsApp 发送给邀请人。',
    shareTitleReturnGift: '将礼金奖励码发送给邀请人',
    signInToVerify: '请使用已注册的手机号登录后验证邀请码。',
    pasteInviterPlaceholder: `粘贴 ${INVITER_PREFIX}... 邀请码或完整邀请消息`,
    verifyInviterBtn: '验证邀请码',
    inviterVerified: '邀请人已验证',
    generateOneTimeGiftBtn: '为邀请人生成一次性礼金码',
    errSignInFirst: '请先使用手机号注册或登录。',
    errPasteInviterFirst: '请先粘贴邀请码或好友分享的邀请消息。',
    errSelfInvite: '不能邀请自己，请使用好友的邀请码。',
    errInvalidInviter: `${INVITER_PREFIX}... 邀请码无效或不完整，请核对后重试。`,
    errGenAlreadyLocked: '一次性礼金码生成已被锁定。',

    giftBoxTitle: '礼金 / 奖励箱',
    giftBoxSub: `兑换收到的 ${GIFT_PREFIX}... 礼金码或优惠码`,
    claimedBadge: (count) => `已领取 ${count}`,
    redeemPlaceholder: `粘贴 ${GIFT_PREFIX}... 码（或完整消息）或管理员礼金码`,
    verifying: '正在验证...',
    redeemBonusBtn: '兑换奖励码',
    invitationRewardsHeader: '邀请奖励记录',
    finishMoreOrders: (r) => `还需完成 ${r} 笔订单`,
    statusInWallet: '已入账',
    statusLocked: '已锁定',
    errInvalidGift: `${GIFT_PREFIX}... 礼金码无效或不完整，请核对后再试。`,
    errSelfGift: '不能兑换您自己生成的邀请礼金码。',
    errGiftNotForAccount: '该礼金码是为其他邀请人手机号签发的。',
    errGiftAlreadyRedeemed: (name) => `来自 ${name} 的礼金码已被兑换。`,
    msgGiftLockedPending: (amount, name, r) =>
      `来自 ${name} 的 +${amount} ${REWARD_UNIT} 邀请奖励已锁定！再完成 ${r} 笔订单即可加入钱包并解锁提现。`,
    msgGiftCreditedNow: (amount, name) =>
      `来自 ${name} 的 +${amount} ${REWARD_UNIT} 邀请奖励已加入您的钱包！`,
    errUnableRedeem: '无法兑换该代码，请重试。',

    shareDialogTitle: '分享 APK 与邀请码',
    shareDialogSub: '选择您想邀请好友的方式。',
    closeLabel: '关闭',
    option1Title: '方式 1：分享网站链接',
    option2Title: '方式 2：分享已安装的 APK 文件',
    preparingApk: '正在准备 GOM.apk...',
    option2Sub: '直接发送 GOM.apk 和您的邀请码',

    myTeamModalSub: '成功邀请的好友与收到的礼金',
    closeMyTeamLabel: '关闭我的团队',
    statTeam: '团队人数',
    statLocked: '待解锁',
    statInWallet: '已入账',
    noInvitedYet: '暂无已邀请好友',
    noInvitedHint: (bonus, unit) =>
      `分享您的邀请码，然后在礼金/奖励箱中兑换好友的礼金奖励码，即可将其加入团队并获得 ${bonus} ${unit}。`,
    receivedGiftListTitle: (count) => `已收到礼金列表 (${count})`,
    ordersLeftToUnlock: (r) => `还差 ${r} 笔订单解锁`,
    verifiedMember: '已验证会员',
    defaultMemberName: 'GOM 会员',

    shareWebsite: {
      intro: `加入我在 ${APP_NAME} 的团队，立得 1,500 ${REWARD_UNIT} 注册奖励！`,
      linkLabel: (url) => `应用链接：${url}`,
      stepsHeader: '如何领取奖励并发送礼金码：',
      steps: [
        `步骤 1：注册领取奖励 — 打开上方链接，安装 ${APP_NAME} 并注册即可获得 1,500 ${REWARD_UNIT} 注册奖励。`,
        '步骤 2：在礼金页面将礼金码发送给邀请人 — 进入“我的”页面，点击“礼金盒与优惠奖励”。',
        '如何生成礼金码：',
        '1. 在“有人邀请了您？”下方粘贴下方的邀请码。',
        '2. 点击“验证邀请码”。',
        '3. 点击“为邀请人生成一次性礼金码”。',
        '4. 点击“发送给邀请人”（或复制生成的礼金码发回给我）。',
      ],
      codeLabel: '我的邀请码（点击复制）：',
    },
    shareApk: {
      intro: `安装附件中的 ${APK_FILE_NAME} 加入我在 ${APP_NAME} 的团队，立得 1,500 ${REWARD_UNIT} 注册奖励！`,
      stepsHeader: '如何领取奖励并发送礼金码：',
      steps: [
        `步骤 1：注册领取奖励 — 安装并打开 ${APK_FILE_NAME}，使用手机号注册即可获得 1,500 ${REWARD_UNIT} 奖励。`,
        '步骤 2：在礼金页面将礼金码发送给邀请人 — 进入“我的”页面，点击“礼金盒与优惠奖励”。',
        '如何生成礼金码：',
        '1. 在“有人邀请了您？”下方粘贴下方的邀请码。',
        '2. 点击“验证邀请码”。',
        '3. 点击“为邀请人生成一次性礼金码”。',
        '4. 点击“发送给邀请人”（或复制生成的礼金码发回给我）。',
      ],
      codeLabel: '我的邀请码（点击复制）：',
    },
    shareReturnGift: {
      intro: (name) => `你好 ${name}，我已经通过你的邀请安装了 ${APP_NAME}！`,
      stepsHeader: `如何领取你的 ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT} 奖励：`,
      steps: [
        '1. 复制下方的礼金奖励码。',
        `2. 打开 ${APP_NAME}，进入“我的”页面并点击“礼金盒与优惠奖励”。`,
        '3. 将代码粘贴到“礼金 / 奖励箱”，点击“兑换奖励码”。',
        '4. 完成指定订单后奖励将自动进入你的钱包。',
      ],
      codeLabel: '我的礼金奖励码（点击复制）：',
    },
  },
  es: {
    menuTitle: 'Invitación',
    menuLockedSub: (amount) => `${amount} bloqueado · Completa pedidos para desbloquear`,
    centerTitle: 'Centro de Invitación y Bonos',
    centerSubtitle: (bonus, unit) => `Gana ${bonus} ${unit} por amigo · Se desbloquea al completar todos los pedidos`,

    gateShortcutTitle: 'Abrir el sitio web en Chrome',
    gateApkTitle: 'Se requiere descargar el APK de Android',
    gateShortcutBody:
      'Estás abriendo GOM desde un acceso directo del navegador. No puedes descargar el APK desde un acceso directo. Elimínalo y abre el sitio en Chrome para descargar GOM.apk.',
    gateApkBody:
      'Descarga el APK de Android desde el sitio web para usar completamente las invitaciones, el envío de APK y los bonos de regalo.',
    gateStartingDownload: 'Iniciando descarga...',
    gateDownloadBtn: 'Descargar GOM.apk',

    rulesTitle: 'Reglas de Invitación y Bonos',
    rulesBodyPrefix: 'Gana',
    rulesBodySuffix:
      'por cada amigo invitado (estrictamente 1 vez por usuario). Comparte tu código, pídele que te envíe su Código de Regalo y canjéalo abajo.',
    lockedNotice: (n) =>
      `Las ganancias por invitación permanecen bloqueadas y no se añaden a tu billetera ni se pueden retirar hasta completar los ${n} pedidos asignados. Al completarlos, se acreditan automáticamente con notificación.`,
    statPerFriend: 'Por Amigo',
    statLockedPending: 'Bloqueado',
    statOrdersDone: 'Pedidos Listos',
    myTeam: 'Mi Equipo',
    myTeamBtnSubHasFriends: (count) => `${count} amigo${count === 1 ? '' : 's'} invitado${count === 1 ? '' : 's'} y regalos`,
    myTeamBtnSubEmpty: 'Ver amigos invitados y regalos recibidos',

    inviteFriendsTitle: 'Invitar Amigos y Compartir APK',
    inviteFriendsSub: 'Comparte tu código personal o la app GOM directamente.',
    copiesBadge: (count) => `${count} copias`,
    registerToUnlockInvite:
      'Regístrate o inicia sesión con tu teléfono para desbloquear tu código de invitación y compartir el APK.',
    yourInviterCodeLabel: 'Tu Código Personal de Invitación',
    copied: 'Copiado',
    copyCode: 'Copiar Código',
    shareApkAndCode: 'Compartir APK y Código',
    preparingLink: 'Preparando enlace...',
    shareWebsiteLinkAndCode: 'Compartir Enlace Web y Código',
    inviterCodeCopied: 'Código de invitación copiado al portapapeles.',
    shareLinkReady: '¡Enlace de invitación listo para compartir!',
    shareLinkCopied: 'Mensaje de invitación copiado al portapapeles.',
    shareOpenError: 'No se pudo abrir el menú de compartir. Intenta copiar el código.',
    shareApkFallback: 'Archivo APK no disponible en este dispositivo. Se compartió el enlace web.',
    shareApkReady: '¡GOM.apk y tu código están listos para compartir!',
    shareApkError: 'No se pudo preparar el archivo APK para compartir.',
    shareTitleLink: 'Compartir enlace de invitación de GOM',
    shareTitleApk: 'Compartir GOM APK',

    invitedBySomeoneTitle: '¿Te invitó alguien?',
    invitedBySomeoneSub: 'Genera un código de regalo único para quien te invitó.',
    lockedBadge: 'Bloqueado',
    lockedOneTimeHeader: 'Bloqueado · Solo 1 Vez',
    lockedOneTimeBody: 'Este dispositivo o cuenta ya utilizó su generación única de código.',
    inviterLabel: 'Invitador',
    phoneLabel: 'Teléfono',
    nameLabel: 'Nombre',
    generatedGiftCodeLabel: 'Tu Código de Regalo Generado',
    sendToInviter: 'Enviar al Invitador',
    giftCodeCopiedNote: 'Código de regalo copiado. Envíalo a quien te invitó.',
    giftShareOpenedNote: 'Se abrió el menú para compartir tu Código de Regalo.',
    giftShareCopiedNote: '¡Mensaje copiado! Pégalo a tu invitador en Telegram o WhatsApp.',
    shareTitleReturnGift: 'Enviar código de regalo al invitador',
    signInToVerify: 'Inicia sesión con tu teléfono registrado para verificar un código.',
    pasteInviterPlaceholder: `Pega el código ${INVITER_PREFIX}... o el mensaje completo`,
    verifyInviterBtn: 'Verificar Código',
    inviterVerified: 'Invitador Verificado',
    generateOneTimeGiftBtn: 'Generar Código Único de Regalo',
    errSignInFirst: 'Primero regístrate o inicia sesión con tu número de teléfono.',
    errPasteInviterFirst: 'Pega primero un código de invitación o mensaje compartido.',
    errSelfInvite: 'No se permite autoinvitarse. Usa el código de un amigo.',
    errInvalidInviter: `Código ${INVITER_PREFIX}... inválido o incompleto. Revisa e intenta de nuevo.`,
    errGenAlreadyLocked: 'La generación única de código ya está bloqueada.',

    giftBoxTitle: 'Caja de Regalos / Bonos',
    giftBoxSub: `Canjea códigos ${GIFT_PREFIX}... o códigos promocionales`,
    claimedBadge: (count) => `${count} Canjeados`,
    redeemPlaceholder: `Pega el código ${GIFT_PREFIX}... (o mensaje completo) o código admin`,
    verifying: 'Verificando...',
    redeemBonusBtn: 'Canjear Código de Bono',
    invitationRewardsHeader: 'Recompensas de Invitación',
    finishMoreOrders: (r) => `Completa ${r} pedido${r === 1 ? '' : 's'} más`,
    statusInWallet: 'En Billetera',
    statusLocked: 'Bloqueado',
    errInvalidGift: `Código ${GIFT_PREFIX}... inválido o incompleto. Revisa el código.`,
    errSelfGift: 'No puedes canjear tu propio código de regalo generado.',
    errGiftNotForAccount: 'Este código de regalo fue emitido para otro número de teléfono.',
    errGiftAlreadyRedeemed: (name) => `El código de regalo de ${name} ya fue canjeado.`,
    msgGiftLockedPending: (amount, name, r) =>
      `¡Bono de invitación de +${amount} ${REWARD_UNIT} bloqueado de ${name}! Completa ${r} pedido${r === 1 ? '' : 's'} más para añadirlo a tu billetera.`,
    msgGiftCreditedNow: (amount, name) =>
      `¡Bono de invitación de +${amount} ${REWARD_UNIT} de ${name} añadido a tu billetera!`,
    errUnableRedeem: 'No se pudo canjear el código. Intenta de nuevo.',

    shareDialogTitle: 'Compartir APK y Código',
    shareDialogSub: 'Elige cómo deseas invitar a tu amigo.',
    closeLabel: 'Cerrar',
    option1Title: 'Opción 1: Compartir Enlace Web',
    option2Title: 'Opción 2: Compartir Archivo APK Instalado',
    preparingApk: 'Preparando GOM.apk...',
    option2Sub: 'Envía GOM.apk directamente con tu código de invitación',

    myTeamModalSub: 'Amigos invitados con éxito y regalos recibidos',
    closeMyTeamLabel: 'Cerrar Mi Equipo',
    statTeam: 'Equipo',
    statLocked: 'Bloqueado',
    statInWallet: 'En Billetera',
    noInvitedYet: 'Aún no hay amigos invitados',
    noInvitedHint: (bonus, unit) =>
      `Comparte tu código de invitación y luego canjea el Código de Regalo de tu amigo en la Caja de Regalos / Bonos para recibir ${bonus} ${unit}.`,
    receivedGiftListTitle: (count) => `Lista de Regalos Recibidos (${count})`,
    ordersLeftToUnlock: (r) => `Faltan ${r} pedido${r === 1 ? '' : 's'} para desbloquear`,
    verifiedMember: 'Miembro Verificado',
    defaultMemberName: 'Miembro GOM',

    shareWebsite: {
      intro: `¡Únete a mí en ${APP_NAME} y obtén un bono de registro de 1,500 ${REWARD_UNIT}!`,
      linkLabel: (url) => `Enlace de la app: ${url}`,
      stepsHeader: 'Cómo reclamar tu bono y enviar el código de regalo:',
      steps: [
        `Paso 1: Regístrate para obtener el bono — Abre el enlace de arriba, instala ${APP_NAME} y regístrate para recibir tu bono de 1,500 ${REWARD_UNIT}.`,
        'Paso 2: Envía el código de regalo al invitador en la página de Regalos — Ve a la página "My" y toca Caja de Regalos y Recompensas.',
        'Cómo generar el código:',
        '1. En "¿Te invitó alguien?", pega mi código de invitación de abajo.',
        '2. Toca "Verificar Código".',
        '3. Toca "Generar Código Único de Regalo".',
        '4. Toca "Enviar al Invitador" (o copia el código generado y envíamelo).',
      ],
      codeLabel: 'Mi Código de Invitación (toca para copiar):',
    },
    shareApk: {
      intro: `¡Instala el archivo ${APK_FILE_NAME} adjunto para unirte a mí en ${APP_NAME} y recibir un bono de registro de 1,500 ${REWARD_UNIT}!`,
      stepsHeader: 'Cómo reclamar tu bono y enviar el código de regalo:',
      steps: [
        `Paso 1: Regístrate para obtener el bono — Instala y abre ${APK_FILE_NAME}, luego regístrate con tu teléfono para recibir 1,500 ${REWARD_UNIT}.`,
        'Paso 2: Envía el código de regalo al invitador en la página de Regalos — Ve a la página "My" y toca Caja de Regalos y Recompensas.',
        'Cómo generar el código:',
        '1. En "¿Te invitó alguien?", pega mi código de invitación de abajo.',
        '2. Toca "Verificar Código".',
        '3. Toca "Generar Código Único de Regalo".',
        '4. Toca "Enviar al Invitador" (o copia el código generado y envíamelo).',
      ],
      codeLabel: 'Mi Código de Invitación (toca para copiar):',
    },
    shareReturnGift: {
      intro: (name) => `¡Hola ${name}, instalé ${APP_NAME} usando tu invitación!`,
      stepsHeader: `Cómo reclamar tu bono de ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT}:`,
      steps: [
        '1. Copia el Código de Regalo de abajo.',
        `2. Abre ${APP_NAME}, ve a la página "My" y toca Caja de Regalos y Recompensas.`,
        '3. Pega el código en la Caja de Regalos / Bonos y toca "Canjear Código de Bono".',
        '4. Completa tus pedidos asignados para añadir el bono a tu billetera.',
      ],
      codeLabel: 'Mi Código de Regalo (toca para copiar):',
    },
  },
  fr: {
    menuTitle: 'Invitation',
    menuLockedSub: (amount) => `${amount} bloqué · Terminez les commandes pour débloquer`,
    centerTitle: 'Centre d’Invitation & Bonus',
    centerSubtitle: (bonus, unit) => `Gagnez ${bonus} ${unit} par ami · Débloqué après toutes les commandes`,

    gateShortcutTitle: 'Ouvrir le site dans Chrome',
    gateApkTitle: 'Téléchargement de l’APK Android requis',
    gateShortcutBody:
      'Vous ouvrez GOM depuis un raccourci du navigateur. Impossible de télécharger l’APK depuis un raccourci. Supprimez-le et ouvrez le site dans Chrome pour télécharger GOM.apk.',
    gateApkBody:
      'Téléchargez l’APK Android depuis le site pour accéder pleinement aux invitations, au partage d’APK et aux bonus cadeaux.',
    gateStartingDownload: 'Démarrage du téléchargement...',
    gateDownloadBtn: 'Télécharger GOM.apk',

    rulesTitle: 'Règles d’Invitation & Bonus',
    rulesBodyPrefix: 'Gagnez',
    rulesBodySuffix:
      'pour chaque ami invité (strictement 1 fois par utilisateur). Partagez votre code, demandez-lui de renvoyer son Code Cadeau et échangez-le ci-dessous.',
    lockedNotice: (n) =>
      `Les gains d’invitation restent bloqués et ne peuvent pas être ajoutés au portefeuille ni retirés avant d’avoir terminé les ${n} commandes assignées. Ensuite, ils sont ajoutés automatiquement avec une notification.`,
    statPerFriend: 'Par Ami',
    statLockedPending: 'En Attente',
    statOrdersDone: 'Commandes',
    myTeam: 'Mon Équipe',
    myTeamBtnSubHasFriends: (count) => `${count} ami${count === 1 ? '' : 's'} invité${count === 1 ? '' : 's'} et cadeaux`,
    myTeamBtnSubEmpty: 'Voir les amis invités et cadeaux reçus',

    inviteFriendsTitle: 'Inviter des Amis & Partager APK',
    inviteFriendsSub: 'Partagez votre code personnel ou l’application GOM.',
    copiesBadge: (count) => `${count} copies`,
    registerToUnlockInvite:
      'Inscrivez-vous ou connectez-vous avec votre numéro pour débloquer votre code d’invitation et le partage APK.',
    yourInviterCodeLabel: 'Votre Code d’Invitation Personnel',
    copied: 'Copié',
    copyCode: 'Copier le Code',
    shareApkAndCode: 'Partager APK & Code',
    preparingLink: 'Préparation du lien...',
    shareWebsiteLinkAndCode: 'Partager le Lien Web & Code',
    inviterCodeCopied: 'Code d’invitation copié dans le presse-papiers.',
    shareLinkReady: 'Lien d’invitation prêt à être partagé !',
    shareLinkCopied: 'Message d’invitation copié dans le presse-papiers.',
    shareOpenError: 'Impossible d’ouvrir le partage. Essayez de copier le code.',
    shareApkFallback: 'Fichier APK indisponible sur cet appareil. Le lien d’invitation a été partagé.',
    shareApkReady: 'GOM.apk et votre code sont prêts à être partagés !',
    shareApkError: 'Impossible de préparer le fichier APK.',
    shareTitleLink: 'Partager le lien d’invitation GOM',
    shareTitleApk: 'Partager GOM APK',

    invitedBySomeoneTitle: 'Invité par quelqu’un ?',
    invitedBySomeoneSub: 'Générez un code cadeau unique pour votre parrain.',
    lockedBadge: 'Bloqué',
    lockedOneTimeHeader: 'Bloqué · 1 Fois Seulement',
    lockedOneTimeBody: 'Cet appareil ou compte a déjà utilisé sa génération unique de code.',
    inviterLabel: 'Parrain',
    phoneLabel: 'Téléphone',
    nameLabel: 'Nom',
    generatedGiftCodeLabel: 'Votre Code Cadeau Généré',
    sendToInviter: 'Envoyer au Parrain',
    giftCodeCopiedNote: 'Code cadeau copié. Envoyez-le à votre parrain.',
    giftShareOpenedNote: 'Fenêtre de partage ouverte avec votre Code Cadeau.',
    giftShareCopiedNote: 'Message copié ! Envoyez-le à votre parrain sur Telegram ou WhatsApp.',
    shareTitleReturnGift: 'Envoyer le code cadeau au parrain',
    signInToVerify: 'Connectez-vous avec votre numéro pour vérifier un code d’invitation.',
    pasteInviterPlaceholder: `Collez le code ${INVITER_PREFIX}... ou le message complet`,
    verifyInviterBtn: 'Vérifier le Code',
    inviterVerified: 'Parrain Vérifié',
    generateOneTimeGiftBtn: 'Générer un Code Cadeau Unique',
    errSignInFirst: 'Veuillez d’abord vous inscrire ou vous connecter avec un numéro.',
    errPasteInviterFirst: 'Collez d’abord un code d’invitation ou un message partagé.',
    errSelfInvite: 'L’auto-invitation est interdite. Utilisez le code d’un ami.',
    errInvalidInviter: `Code ${INVITER_PREFIX}... invalide ou incomplet. Vérifiez et réessayez.`,
    errGenAlreadyLocked: 'La génération unique de code est déjà bloquée.',

    giftBoxTitle: 'Boîte Cadeaux / Bonus',
    giftBoxSub: `Échangez les codes ${GIFT_PREFIX}... reçus ou codes promo`,
    claimedBadge: (count) => `${count} Réclamés`,
    redeemPlaceholder: `Collez le code ${GIFT_PREFIX}... (ou message complet) ou code admin`,
    verifying: 'Vérification...',
    redeemBonusBtn: 'Échanger le Code Bonus',
    invitationRewardsHeader: 'Récompenses d’Invitation',
    finishMoreOrders: (r) => `Encore ${r} commande${r === 1 ? '' : 's'}`,
    statusInWallet: 'Au Portefeuille',
    statusLocked: 'Bloqué',
    errInvalidGift: `Code ${GIFT_PREFIX}... invalide ou incomplet. Vérifiez le code.`,
    errSelfGift: 'Vous ne pouvez pas échanger votre propre code cadeau.',
    errGiftNotForAccount: 'Ce code cadeau a été émis pour un autre numéro de parrain.',
    errGiftAlreadyRedeemed: (name) => `Le code cadeau de ${name} a déjà été utilisé.`,
    msgGiftLockedPending: (amount, name, r) =>
      `Bonus de +${amount} ${REWARD_UNIT} de ${name} bloqué ! Terminez encore ${r} commande${r === 1 ? '' : 's'} pour l’ajouter au portefeuille.`,
    msgGiftCreditedNow: (amount, name) =>
      `Bonus de +${amount} ${REWARD_UNIT} de ${name} ajouté à votre portefeuille !`,
    errUnableRedeem: 'Impossible d’échanger le code. Veuillez réessayer.',

    shareDialogTitle: 'Partager APK & Code',
    shareDialogSub: 'Choisissez comment inviter votre ami.',
    closeLabel: 'Fermer',
    option1Title: 'Option 1 : Partager le Lien Web',
    option2Title: 'Option 2 : Partager le Fichier APK Installé',
    preparingApk: 'Préparation de GOM.apk...',
    option2Sub: 'Envoie GOM.apk directement avec votre code',

    myTeamModalSub: 'Amis invités avec succès et cadeaux reçus',
    closeMyTeamLabel: 'Fermer Mon Équipe',
    statTeam: 'Équipe',
    statLocked: 'Bloqué',
    statInWallet: 'Portefeuille',
    noInvitedYet: 'Aucun ami invité pour le moment',
    noInvitedHint: (bonus, unit) =>
      `Partagez votre code puis échangez le Code Cadeau de votre ami dans la Boîte Cadeaux / Bonus pour recevoir ${bonus} ${unit}.`,
    receivedGiftListTitle: (count) => `Cadeaux Reçus (${count})`,
    ordersLeftToUnlock: (r) => `${r} commande${r === 1 ? '' : 's'} restante${r === 1 ? '' : 's'}`,
    verifiedMember: 'Membre Vérifié',
    defaultMemberName: 'Membre GOM',

    shareWebsite: {
      intro: `Rejoins-moi sur ${APP_NAME} et reçois un bonus d’inscription de 1,500 ${REWARD_UNIT} !`,
      linkLabel: (url) => `Lien de l’app : ${url}`,
      stepsHeader: 'Comment récupérer ton bonus et envoyer le code cadeau :',
      steps: [
        `Étape 1 : Inscris-toi pour recevoir le bonus — Ouvre le lien ci-dessus, installe ${APP_NAME} et inscris-toi pour recevoir 1,500 ${REWARD_UNIT}.`,
        'Étape 2 : Envoie le code cadeau à ton parrain sur la page Cadeaux — Va dans "My" et appuie sur Boîte Cadeaux & Récompenses.',
        'Comment générer le code :',
        '1. Sous "Invité par quelqu’un ?", colle mon code ci-dessous.',
        '2. Appuie sur "Vérifier le Code".',
        '3. Appuie sur "Générer un Code Cadeau Unique".',
        '4. Appuie sur "Envoyer au Parrain" (ou copie le code et renvoie-le-moi).',
      ],
      codeLabel: 'Mon Code d’Invitation (appuie pour copier) :',
    },
    shareApk: {
      intro: `Installe le fichier ${APK_FILE_NAME} joint pour me rejoindre sur ${APP_NAME} et recevoir un bonus d’inscription de 1,500 ${REWARD_UNIT} !`,
      stepsHeader: 'Comment récupérer ton bonus et envoyer le code cadeau :',
      steps: [
        `Étape 1 : Inscris-toi pour recevoir le bonus — Installe et ouvre ${APK_FILE_NAME}, puis inscris-toi avec ton numéro pour recevoir 1,500 ${REWARD_UNIT}.`,
        'Étape 2 : Envoie le code cadeau à ton parrain sur la page Cadeaux — Va dans "My" et appuie sur Boîte Cadeaux & Récompenses.',
        'Comment générer le code :',
        '1. Sous "Invité par quelqu’un ?", colle mon code ci-dessous.',
        '2. Appuie sur "Vérifier le Code".',
        '3. Appuie sur "Générer un Code Cadeau Unique".',
        '4. Appuie sur "Envoyer au Parrain" (ou copie le code et renvoie-le-moi).',
      ],
      codeLabel: 'Mon Code d’Invitation (appuie pour copier) :',
    },
    shareReturnGift: {
      intro: (name) => `Salut ${name}, j’ai installé ${APP_NAME} avec ton invitation !`,
      stepsHeader: `Comment récupérer ton bonus de ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT} :`,
      steps: [
        '1. Copie le Code Cadeau ci-dessous.',
        `2. Ouvre ${APP_NAME}, va dans "My" et appuie sur Boîte Cadeaux & Récompenses.`,
        '3. Colle le code dans la Boîte Cadeaux / Bonus et appuie sur "Échanger le Code Bonus".',
        '4. Termine tes commandes assignées pour ajouter le bonus à ton portefeuille.',
      ],
      codeLabel: 'Mon Code Cadeau (appuie pour copier) :',
    },
  },
  sw: {
    menuTitle: 'Mwaliko',
    menuLockedSub: (amount) => `${amount} imefungwa · Kamilisha oda kufungua`,
    centerTitle: 'Kituo cha Mialiko na Zawadi',
    centerSubtitle: (bonus, unit) => `Pata ${bonus} ${unit} kwa kila rafiki · Inafunguliwa baada ya kukamilisha oda zote`,

    gateShortcutTitle: 'Fungua Tovuti kwenye Chrome',
    gateApkTitle: 'Unahitaji Kupakua Android APK',
    gateShortcutBody:
      'Unatumia njia ya mkato ya kivinjari. Huwezi kupakua APK kutoka kwenye njia ya mkato. Tafadhali iondoe kisha ufungue tovuti kwenye Chrome kupakua GOM.apk.',
    gateApkBody:
      'Tafadhali pakua Android APK kutoka kwenye tovuti ili kupata mfumo kamili wa mialiko, kushiriki APK, na zawadi.',
    gateStartingDownload: 'Inaanza kupakua...',
    gateDownloadBtn: 'Pakua GOM.apk',

    rulesTitle: 'Sheria za Mialiko na Bonasi',
    rulesBodyPrefix: 'Pata',
    rulesBodySuffix:
      'kwa kila rafiki uliyemwalika (mara 1 tu kwa kila mtumiaji). Shiriki msimbo wako, akutumie Msimbo wa Zawadi, kisha uukomboe hapa chini.',
    lockedNotice: (n) =>
      `Mapato ya mialiko hubaki yamefungwa na hayaongezwi kwenye pochi wala kutolewa hadi ukamilishe oda zote ${n}. Ukikamilisha, yanaongezwa kiotomatiki na arifa.`,
    statPerFriend: 'Kwa Rafiki',
    statLockedPending: 'Imefungwa',
    statOrdersDone: 'Oda Zilizokamilika',
    myTeam: 'Timu Yangu',
    myTeamBtnSubHasFriends: (count) => `Marafiki ${count} walioalikwa na orodha ya zawadi`,
    myTeamBtnSubEmpty: 'Tazama marafiki walioalikwa na zawadi',

    inviteFriendsTitle: 'Alika Marafiki & Shiriki APK',
    inviteFriendsSub: 'Shiriki msimbo wako binafsi au programu ya GOM moja kwa moja.',
    copiesBadge: (count) => `Nakala ${count}`,
    registerToUnlockInvite:
      'Jisajili au ingia kwa namba ya simu kufungua msimbo wako wa mwaliko na chaguo za kushiriki APK.',
    yourInviterCodeLabel: 'Msimbo Wako wa Mwaliko',
    copied: 'Imenakiliwa',
    copyCode: 'Nakili Msimbo',
    shareApkAndCode: 'Shiriki APK na Msimbo',
    preparingLink: 'Inatayarisha kiungo...',
    shareWebsiteLinkAndCode: 'Shiriki Kiungo cha Tovuti na Msimbo',
    inviterCodeCopied: 'Msimbo wa mwaliko umenakiliwa.',
    shareLinkReady: 'Kiungo cha mwaliko kiko tayari kushirikiwa!',
    shareLinkCopied: 'Ujumbe wa mwaliko umenakiliwa.',
    shareOpenError: 'Imeshindwa kufungua dirisha la kushiriki. Jaribu kunakili msimbo.',
    shareApkFallback: 'Faili la APK halipatikani kwenye kifaa hiki. Kiungo cha mwaliko kimeshirikiwa.',
    shareApkReady: 'GOM.apk na msimbo wako viko tayari kushirikiwa!',
    shareApkError: 'Imeshindwa kutayarisha faili la APK.',
    shareTitleLink: 'Shiriki Kiungo cha Mwaliko cha GOM',
    shareTitleApk: 'Shiriki GOM APK',

    invitedBySomeoneTitle: 'Umealikwa na Mtu?',
    invitedBySomeoneSub: 'Tengeneza Msimbo wa Zawadi wa mara 1 kwa aliyekualika.',
    lockedBadge: 'Imefungwa',
    lockedOneTimeHeader: 'Imefungwa · Mara 1 Tu',
    lockedOneTimeBody: 'Kifaa au akaunti hii tayari imetumia nafasi ya kutengeneza msimbo wa mara moja.',
    inviterLabel: 'Mwalikaji',
    phoneLabel: 'Simu',
    nameLabel: 'Jina',
    generatedGiftCodeLabel: 'Msimbo Wako wa Zawadi',
    sendToInviter: 'Tuma kwa Mwalikaji',
    giftCodeCopiedNote: 'Msimbo wa zawadi umenakiliwa. Mtumie mwalikaji wako.',
    giftShareOpenedNote: 'Dirisha la kushiriki limefunguliwa na Msimbo wako wa Zawadi.',
    giftShareCopiedNote: 'Ujumbe umenakiliwa! Mtumie mwalikaji kupitia Telegram au WhatsApp.',
    shareTitleReturnGift: 'Tuma Msimbo wa Zawadi kwa Mwalikaji',
    signInToVerify: 'Ingia kwa namba yako ya simu kuthibitisha msimbo wa mwalikaji.',
    pasteInviterPlaceholder: `Bandika msimbo ${INVITER_PREFIX}... au ujumbe kamili`,
    verifyInviterBtn: 'Thibitisha Msimbo',
    inviterVerified: 'Mwalikaji Amethibitishwa',
    generateOneTimeGiftBtn: 'Tengeneza Msimbo wa Zawadi wa Mara 1',
    errSignInFirst: 'Tafadhali jisajili au ingia kwa namba ya simu kwanza.',
    errPasteInviterFirst: 'Bandika msimbo wa mwalikaji au ujumbe ulioshirikiwa kwanza.',
    errSelfInvite: 'Huruhusiwi kujialika mwenyewe. Tumia msimbo wa rafiki.',
    errInvalidInviter: `Msimbo wa ${INVITER_PREFIX}... si sahihi au haujakamilika.`,
    errGenAlreadyLocked: 'Utengenezaji wa msimbo wa mara moja tayari umefungwa.',

    giftBoxTitle: 'Sanduku la Zawadi / Bonasi',
    giftBoxSub: `Komboa misimbo ya ${GIFT_PREFIX}... au misimbo ya ofa`,
    claimedBadge: (count) => `${count} Zimechukuliwa`,
    redeemPlaceholder: `Bandika msimbo ${GIFT_PREFIX}... (au ujumbe kamili) au msimbo wa admin`,
    verifying: 'Inathibitisha...',
    redeemBonusBtn: 'Komboa Msimbo wa Bonasi',
    invitationRewardsHeader: 'Zawadi za Mialiko',
    finishMoreOrders: (r) => `Kamilisha oda ${r} zaidi`,
    statusInWallet: 'Kwenye Pochi',
    statusLocked: 'Imefungwa',
    errInvalidGift: `Msimbo wa ${GIFT_PREFIX}... si sahihi au haujakamilika.`,
    errSelfGift: 'Huwezi kukomboa msimbo wa zawadi ulioutengeneza mwenyewe.',
    errGiftNotForAccount: 'Msimbo huu ulitolewa kwa namba nyingine ya mwalikaji.',
    errGiftAlreadyRedeemed: (name) => `Msimbo wa zawadi kutoka kwa ${name} tayari umetumika.`,
    msgGiftLockedPending: (amount, name, r) =>
      `Bonasi ya +${amount} ${REWARD_UNIT} kutoka kwa ${name} imefungwa! Kamilisha oda ${r} zilizobaki kuiongeza kwenye pochi.`,
    msgGiftCreditedNow: (amount, name) =>
      `Bonasi ya +${amount} ${REWARD_UNIT} kutoka kwa ${name} imeongezwa kwenye pochi yako!`,
    errUnableRedeem: 'Imeshindwa kukomboa msimbo. Tafadhali jaribu tena.',

    shareDialogTitle: 'Shiriki APK na Msimbo',
    shareDialogSub: 'Chagua jinsi unavyotaka kumwalika rafiki yako.',
    closeLabel: 'Funga',
    option1Title: 'Chaguo 1: Shiriki Kiungo cha Tovuti',
    option2Title: 'Chaguo 2: Shiriki Faili la APK',
    preparingApk: 'Inatayarisha GOM.apk...',
    option2Sub: 'Inatuma GOM.apk moja kwa moja na msimbo wako',

    myTeamModalSub: 'Marafiki walioalikwa na zawadi zilizopokelewa',
    closeMyTeamLabel: 'Funga Timu Yangu',
    statTeam: 'Timu',
    statLocked: 'Imefungwa',
    statInWallet: 'Kwenye Pochi',
    noInvitedYet: 'Bado hakuna marafiki walioalikwa',
    noInvitedHint: (bonus, unit) =>
      `Shiriki msimbo wako kisha ukomboe Msimbo wa Zawadi wa rafiki yako kwenye Sanduku la Zawadi / Bonasi kupokea ${bonus} ${unit}.`,
    receivedGiftListTitle: (count) => `Orodha ya Zawadi (${count})`,
    ordersLeftToUnlock: (r) => `Oda ${r} zimebaki kufungua`,
    verifiedMember: 'Mwanachama Aliyeidhinishwa',
    defaultMemberName: 'Mwanachama wa GOM',

    shareWebsite: {
      intro: `Jiunge nami kwenye ${APP_NAME} upate bonasi ya usajili ya 1,500 ${REWARD_UNIT}!`,
      linkLabel: (url) => `Kiungo cha programu: ${url}`,
      stepsHeader: 'Jinsi ya kupata bonasi na kutuma msimbo wa zawadi:',
      steps: [
        `Hatua ya 1: Jisajili kupata bonasi — Fungua kiungo hapo juu, sakinisha ${APP_NAME}, na jisajili kupata bonasi ya 1,500 ${REWARD_UNIT}.`,
        'Hatua ya 2: Tuma msimbo wa zawadi kwa mwalikaji kwenye ukurasa wa Zawadi — Nenda "My" kisha gusa Sanduku la Zawadi na Ofa.',
        'Jinsi ya kutengeneza msimbo:',
        '1. Chini ya "Umealikwa na Mtu?", bandika msimbo wangu hapa chini.',
        '2. Gusa "Thibitisha Msimbo".',
        '3. Gusa "Tengeneza Msimbo wa Zawadi wa Mara 1".',
        '4. Gusa "Tuma kwa Mwalikaji" (au nakili msimbo unitumie).',
      ],
      codeLabel: 'Msimbo Wangu wa Mwaliko (gusa kunakili):',
    },
    shareApk: {
      intro: `Sakinisha faili la ${APK_FILE_NAME} lililoambatishwa ujiunge nami kwenye ${APP_NAME} upate bonasi ya 1,500 ${REWARD_UNIT}!`,
      stepsHeader: 'Jinsi ya kupata bonasi na kutuma msimbo wa zawadi:',
      steps: [
        `Hatua ya 1: Jisajili kupata bonasi — Sakinisha na ufungue ${APK_FILE_NAME}, kisha jisajili kwa namba yako ya simu kupata 1,500 ${REWARD_UNIT}.`,
        'Hatua ya 2: Tuma msimbo wa zawadi kwa mwalikaji kwenye ukurasa wa Zawadi — Nenda "My" kisha gusa Sanduku la Zawadi na Ofa.',
        'Jinsi ya kutengeneza msimbo:',
        '1. Chini ya "Umealikwa na Mtu?", bandika msimbo wangu hapa chini.',
        '2. Gusa "Thibitisha Msimbo".',
        '3. Gusa "Tengeneza Msimbo wa Zawadi wa Mara 1".',
        '4. Gusa "Tuma kwa Mwalikaji" (au nakili msimbo unitumie).',
      ],
      codeLabel: 'Msimbo Wangu wa Mwaliko (gusa kunakili):',
    },
    shareReturnGift: {
      intro: (name) => `Habari ${name}, nimesakinisha ${APP_NAME} kwa kutumia mwaliko wako!`,
      stepsHeader: `Jinsi ya kudai bonasi yako ya ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT}:`,
      steps: [
        '1. Nakili Msimbo wa Zawadi hapa chini.',
        `2. Fungua ${APP_NAME}, nenda "My", na gusa Sanduku la Zawadi na Ofa.`,
        '3. Bandika msimbo kwenye Sanduku la Zawadi / Bonasi na gusa "Komboa Msimbo wa Bonasi".',
        '4. Kamilisha oda ulizopewa ili bonasi iongezwe kwenye pochi yako.',
      ],
      codeLabel: 'Msimbo Wangu wa Zawadi (gusa kunakili):',
    },
  },
  so: {
    menuTitle: 'Martiqaad',
    menuLockedSub: (amount) => `${amount} xiran · Dhammee dalabyada si loo furo`,
    centerTitle: 'Xarunta Martiqaadka & Abaalmarinta',
    centerSubtitle: (bonus, unit) => `Hel ${bonus} ${unit} saaxiib kasta · Waxay furmaa marka dalabyada la dhammeeyo`,

    gateShortcutTitle: 'Ka fur shabakadda Chrome',
    gateApkTitle: 'Waxaa loo baahan yahay Android APK',
    gateShortcutBody:
      'Waxaad GOM ka fureysaa shortcut browser ah. Lagama soo dejin karo APK shortcut-ka. Fadlan tirtir shortcut-ka oo shabakadda ka fur Chrome si aad u soo dejiso GOM.apk.',
    gateApkBody:
      'Fadlan ka soo deji Android APK shabakadda si aad si buuxda u isticmaasho martiqaadka, wadaagista APK iyo abaalmarinta.',
    gateStartingDownload: 'Waxaa bilaabanaya soo dejinta...',
    gateDownloadBtn: 'Soo Deji GOM.apk',

    rulesTitle: 'Xeerarka Martiqaadka & Abaalmarinta',
    rulesBodyPrefix: 'Hel',
    rulesBodySuffix:
      'saaxiib kasta oo aad martiqaado (1 jeer oo keliya qofkii). La wadaag koodhkaaga, ha kuu soo diro Koodhka Hadiyadda oo hoos ku fur.',
    lockedNotice: (n) =>
      `Dakhliga martiqaadku wuxuu ahaadaa mid xiran ilaa aad dhammeyso dhammaan ${n} dalab ee laguu xilsaaray. Marka la dhammeeyo, si otomaatig ah ayaa loogu daraa boorsadaada.`,
    statPerFriend: 'Saaxiib Kasta',
    statLockedPending: 'Xiran',
    statOrdersDone: 'Dalabyada La Dhammeeyay',
    myTeam: 'Kooxdayda',
    myTeamBtnSubHasFriends: (count) => `${count} saaxiib oo la martiqaaday & hadiyado`,
    myTeamBtnSubEmpty: 'Eeg saaxiibada la martiqaaday & hadiyadaha',

    inviteFriendsTitle: 'Martiqaad Saaxiibada & La Wadaag APK',
    inviteFriendsSub: 'La wadaag koodhkaaga ama app-ka GOM si toos ah.',
    copiesBadge: (count) => `${count} koobi`,
    registerToUnlockInvite:
      'Isdiiwaangeli ama gal lambarkaaga si aad u furto koodhkaaga martiqaadka iyo wadaagista APK.',
    yourInviterCodeLabel: 'Koodhkaaga Martiqaadka',
    copied: 'La koobiyeeyay',
    copyCode: 'Koobi Koodhka',
    shareApkAndCode: 'La Wadaag APK & Koodh',
    preparingLink: 'Waxaa la diyaarinayaa link-ka...',
    shareWebsiteLinkAndCode: 'La Wadaag Link-ka & Koodhka',
    inviterCodeCopied: 'Koodhka martiqaadka waa la koobiyeeyay.',
    shareLinkReady: 'Link-ka martiqaadku waa diyaar!',
    shareLinkCopied: 'Fariinta martiqaadka waa la koobiyeeyay.',
    shareOpenError: 'Lama furi karin wadaagista. Fadlan koobi koodhka.',
    shareApkFallback: 'Faylka APK lagama helin qalabkan. Link-ka martiqaadka ayaa la wadaagay.',
    shareApkReady: 'GOM.apk iyo koodhkaagu waa diyaar!',
    shareApkError: 'Lama diyaarin karin faylka APK.',
    shareTitleLink: 'La wadaag link-ka martiqaadka GOM',
    shareTitleApk: 'La wadaag GOM APK',

    invitedBySomeoneTitle: 'Qof baa ku martiqaaday?',
    invitedBySomeoneSub: 'U samee koodh hadiyadeed oo 1 jeer ah qofka ku martiqaaday.',
    lockedBadge: 'Xiran',
    lockedOneTimeHeader: 'Xiran · 1 Jeer Keliya',
    lockedOneTimeBody: 'Qalabkan ama akoonkan wuxuu hore u isticmaalay samaynta koodhka hal mar ah.',
    inviterLabel: 'Martiqaade',
    phoneLabel: 'Telefoon',
    nameLabel: 'Magac',
    generatedGiftCodeLabel: 'Koodhka Hadiyadda ee La Sameeyay',
    sendToInviter: 'U Dir Martiqaadaha',
    giftCodeCopiedNote: 'Koodhka hadiyadda waa la koobiyeeyay. U dir martiqaadahaaga.',
    giftShareOpenedNote: 'Wadaagista koodhka hadiyadda waa la furay.',
    giftShareCopiedNote: 'Fariinta waa la koobiyeeyay! Ku dheji Telegram ama WhatsApp.',
    shareTitleReturnGift: 'U dir koodhka hadiyadda martiqaadaha',
    signInToVerify: 'Ku gal lambarkaaga diiwaangashan si aad u xaqiijiso koodhka.',
    pasteInviterPlaceholder: `Ku dheji koodhka ${INVITER_PREFIX}... ama fariinta oo dhan`,
    verifyInviterBtn: 'Xaqiiji Koodhka',
    inviterVerified: 'Martiqaadaha Waa La Xaqiijiyay',
    generateOneTimeGiftBtn: 'Samee Koodh Hadiyadeed oo 1 Jeer ah',
    errSignInFirst: 'Fadlan marka hore isdiiwaangeli ama ku gal lambarka taleefanka.',
    errPasteInviterFirst: 'Ku dheji koodhka martiqaadka ama fariinta marka hore.',
    errSelfInvite: 'Isku martiqaad lama oggola. Isticmaal koodhka saaxiib.',
    errInvalidInviter: `Koodhka ${INVITER_PREFIX}... ma saxna ama ma dhammaystirna.`,
    errGenAlreadyLocked: 'Samaynta koodhka hal mar ah hore ayuu u xirnaa.',

    giftBoxTitle: 'Sanduuqa Hadiyadda / Abaalmarinta',
    giftBoxSub: `Ku fur koodhadhka ${GIFT_PREFIX}... ama koodhadhka promo`,
    claimedBadge: (count) => `${count} La Qaatay`,
    redeemPlaceholder: `Ku dheji koodhka ${GIFT_PREFIX}... ama koodhka admin`,
    verifying: 'Waa la xaqiijinayaa...',
    redeemBonusBtn: 'Fur Koodhka Abaalmarinta',
    invitationRewardsHeader: 'Abaalmarinta Martiqaadka',
    finishMoreOrders: (r) => `Dhammee ${r} dalab oo kale`,
    statusInWallet: 'Boorsada',
    statusLocked: 'Xiran',
    errInvalidGift: `Koodhka ${GIFT_PREFIX}... ma saxna ama ma dhammaystirna.`,
    errSelfGift: 'Ma furi kartid koodhka hadiyadda ee aad adigu samaysay.',
    errGiftNotForAccount: 'Koodhkan waxaa loo soo saaray lambar martiqaade oo kale.',
    errGiftAlreadyRedeemed: (name) => `Koodhka hadiyadda ee ${name} hore ayaa loo isticmaalay.`,
    msgGiftLockedPending: (amount, name, r) =>
      `Abaalmarin +${amount} ${REWARD_UNIT} oo ka timid ${name} waa xiran tahay! Dhammee ${r} dalab oo kale si loogu daro boorsadaada.`,
    msgGiftCreditedNow: (amount, name) =>
      `Abaalmarin +${amount} ${REWARD_UNIT} oo ka timid ${name} ayaa lagu daray boorsadaada!`,
    errUnableRedeem: 'Lama furi karin koodhka. Fadlan isku day mar kale.',

    shareDialogTitle: 'La Wadaag APK & Koodh',
    shareDialogSub: 'Dooro sida aad u rabto inaad saaxiibkaa u martiqaado.',
    closeLabel: 'Xir',
    option1Title: 'Doorasho 1: La Wadaag Link-ka Shabakadda',
    option2Title: 'Doorasho 2: La Wadaag Faylka APK',
    preparingApk: 'Waxaa la diyaarinayaa GOM.apk...',
    option2Sub: 'Waxay dirtaa GOM.apk si toos ah iyo koodhkaaga',

    myTeamModalSub: 'Saaxiibada guuleystay & hadiyadaha la helay',
    closeMyTeamLabel: 'Xir Kooxdayda',
    statTeam: 'Kooxda',
    statLocked: 'Xiran',
    statInWallet: 'Boorsada',
    noInvitedYet: 'Weli ma jiraan saaxiibo la martiqaaday',
    noInvitedHint: (bonus, unit) =>
      `La wadaag koodhkaaga kadibna ku fur Koodhka Hadiyadda ee saaxiibkaa Sanduuqa Hadiyadda / Abaalmarinta si aad u hesho ${bonus} ${unit}.`,
    receivedGiftListTitle: (count) => `Liiska Hadiyadaha La Helay (${count})`,
    ordersLeftToUnlock: (r) => `${r} dalab ayaa harsan`,
    verifiedMember: 'Xubin La Xaqiijiyay',
    defaultMemberName: 'Xubin GOM',

    shareWebsite: {
      intro: `Ku soo biir ${APP_NAME} oo hel abaalmarin diiwaangelin oo dhan 1,500 ${REWARD_UNIT}!`,
      linkLabel: (url) => `Link-ka app-ka: ${url}`,
      stepsHeader: 'Sida loo helo abaalmarintaada loona diro koodhka hadiyadda:',
      steps: [
        `Tallaabada 1: Isdiiwaangeli si aad u hesho abaalmarinta — Fur link-ka kore, ku rakib ${APP_NAME}, oo isdiiwaangeli si aad u hesho 1,500 ${REWARD_UNIT}.`,
        'Tallaabada 2: U dir koodhka hadiyadda martiqaadaha bogga Hadiyadda — Tag bogga "My" kadibna taabo Sanduuqa Hadiyadda & Abaalmarinta.',
        'Sida loo sameeyo koodhka:',
        '1. Hoos "Qof baa ku martiqaaday?", ku dheji koodhkayga hoose.',
        '2. Taabo "Xaqiiji Koodhka".',
        '3. Taabo "Samee Koodh Hadiyadeed oo 1 Jeer ah".',
        '4. Taabo "U Dir Martiqaadaha" (ama koobi koodhka oo ii soo dir).',
      ],
      codeLabel: 'Koodhkayga Martiqaadka (taabo si aad u koobiyayso):',
    },
    shareApk: {
      intro: `Ku rakib faylka ${APK_FILE_NAME} ee ku lifaaqan si aad iigu biirto ${APP_NAME} oo aad u hesho 1,500 ${REWARD_UNIT}!`,
      stepsHeader: 'Sida loo helo abaalmarintaada loona diro koodhka hadiyadda:',
      steps: [
        `Tallaabada 1: Isdiiwaangeli si aad u hesho abaalmarinta — Ku rakib oo fur ${APK_FILE_NAME}, kadib ku isdiiwaangeli lambarkaaga si aad u hesho 1,500 ${REWARD_UNIT}.`,
        'Tallaabada 2: U dir koodhka hadiyadda martiqaadaha bogga Hadiyadda — Tag bogga "My" kadibna taabo Sanduuqa Hadiyadda & Abaalmarinta.',
        'Sida loo sameeyo koodhka:',
        '1. Hoos "Qof baa ku martiqaaday?", ku dheji koodhkayga hoose.',
        '2. Taabo "Xaqiiji Koodhka".',
        '3. Taabo "Samee Koodh Hadiyadeed oo 1 Jeer ah".',
        '4. Taabo "U Dir Martiqaadaha" (ama koobi koodhka oo ii soo dir).',
      ],
      codeLabel: 'Koodhkayga Martiqaadka (taabo si aad u koobiyayso):',
    },
    shareReturnGift: {
      intro: (name) => `Salaan ${name}, waxaan ku rakibay ${APP_NAME} anigoo isticmaalaya martiqaadkaaga!`,
      stepsHeader: `Sida loo qaato abaalmarintaada ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT}:`,
      steps: [
        '1. Koobi Koodhka Hadiyadda ee hoose.',
        `2. Fur ${APP_NAME}, tag "My", oo taabo Sanduuqa Hadiyadda & Abaalmarinta.`,
        '3. Ku dheji koodhka Sanduuqa Hadiyadda / Abaalmarinta oo taabo "Fur Koodhka Abaalmarinta".',
        '4. Dhammee dalabyadaada si abaalmarinta loogu daro boorsadaada.',
      ],
      codeLabel: 'Koodhkayga Hadiyadda (taabo si aad u koobiyayso):',
    },
  },
  pt: {
    menuTitle: 'Convite',
    menuLockedSub: (amount) => `${amount} bloqueado · Conclua pedidos para liberar`,
    centerTitle: 'Central de Convites e Bônus',
    centerSubtitle: (bonus, unit) => `Ganhe ${bonus} ${unit} por amigo · Liberado após concluir todos os pedidos`,

    gateShortcutTitle: 'Abrir Site no Chrome',
    gateApkTitle: 'Necessário baixar o APK Android',
    gateShortcutBody:
      'Você abriu o GOM por um atalho do navegador. Não é possível baixar o APK pelo atalho. Remova o atalho e abra o site no Chrome para baixar o GOM.apk.',
    gateApkBody:
      'Baixe o APK Android no site para ter acesso completo a convites, compartilhamento de APK e bônus de presente.',
    gateStartingDownload: 'Iniciando download...',
    gateDownloadBtn: 'Baixar GOM.apk',

    rulesTitle: 'Regras de Convite e Bônus',
    rulesBodyPrefix: 'Ganhe',
    rulesBodySuffix:
      'por cada amigo convidado (1 vez por usuário). Compartilhe seu código, peça para enviarem o Código de Presente gerado e resgate abaixo.',
    lockedNotice: (n) =>
      `Os ganhos de convite ficam bloqueados e não vão para sua carteira nem podem ser sacados até você concluir os ${n} pedidos atribuídos. Depois, são creditados automaticamente com notificação.`,
    statPerFriend: 'Por Amigo',
    statLockedPending: 'Bloqueado',
    statOrdersDone: 'Pedidos Feitos',
    myTeam: 'Minha Equipe',
    myTeamBtnSubHasFriends: (count) => `${count} amigo${count === 1 ? '' : 's'} convidado${count === 1 ? '' : 's'} e presentes`,
    myTeamBtnSubEmpty: 'Ver amigos convidados e presentes recebidos',

    inviteFriendsTitle: 'Convidar Amigos e Compartilhar APK',
    inviteFriendsSub: 'Compartilhe seu código pessoal ou o app GOM diretamente.',
    copiesBadge: (count) => `${count} cópias`,
    registerToUnlockInvite:
      'Cadastre-se ou entre com seu telefone para liberar seu código de convite e compartilhamento do APK.',
    yourInviterCodeLabel: 'Seu Código Pessoal de Convite',
    copied: 'Copiado',
    copyCode: 'Copiar Código',
    shareApkAndCode: 'Compartilhar APK e Código',
    preparingLink: 'Preparando link...',
    shareWebsiteLinkAndCode: 'Compartilhar Link e Código',
    inviterCodeCopied: 'Código de convite copiado para a área de transferência.',
    shareLinkReady: 'Link de convite pronto para compartilhar!',
    shareLinkCopied: 'Mensagem de convite copiada para a área de transferência.',
    shareOpenError: 'Não foi possível abrir o compartilhamento. Tente copiar o código.',
    shareApkFallback: 'Arquivo APK indisponível neste dispositivo. O link de convite foi compartilhado.',
    shareApkReady: 'GOM.apk e seu código estão prontos para compartilhar!',
    shareApkError: 'Não foi possível preparar o arquivo APK.',
    shareTitleLink: 'Compartilhar link de convite do GOM',
    shareTitleApk: 'Compartilhar GOM APK',

    invitedBySomeoneTitle: 'Convidado por alguém?',
    invitedBySomeoneSub: 'Gere um Código de Presente único para quem convidou você.',
    lockedBadge: 'Bloqueado',
    lockedOneTimeHeader: 'Bloqueado · Apenas 1 Vez',
    lockedOneTimeBody: 'Este dispositivo ou conta já usou sua geração única de código.',
    inviterLabel: 'Indicador',
    phoneLabel: 'Telefone',
    nameLabel: 'Nome',
    generatedGiftCodeLabel: 'Seu Código de Presente Gerado',
    sendToInviter: 'Enviar ao Indicador',
    giftCodeCopiedNote: 'Código de presente copiado. Envie para quem convidou você.',
    giftShareOpenedNote: 'Janela de compartilhamento aberta com seu Código de Presente.',
    giftShareCopiedNote: 'Mensagem copiada! Envie pelo Telegram ou WhatsApp.',
    shareTitleReturnGift: 'Enviar Código de Presente ao Indicador',
    signInToVerify: 'Entre com seu telefone cadastrado para verificar um código.',
    pasteInviterPlaceholder: `Cole o código ${INVITER_PREFIX}... ou a mensagem completa`,
    verifyInviterBtn: 'Verificar Código',
    inviterVerified: 'Indicador Verificado',
    generateOneTimeGiftBtn: 'Gerar Código Único de Presente',
    errSignInFirst: 'Primeiro cadastre-se ou entre com seu número de telefone.',
    errPasteInviterFirst: 'Cole primeiro um código de convite ou mensagem compartilhada.',
    errSelfInvite: 'Não é permitido convidar a si mesmo. Use o código de um amigo.',
    errInvalidInviter: `Código ${INVITER_PREFIX}... inválido ou incompleto. Confira e tente novamente.`,
    errGenAlreadyLocked: 'A geração única de código já está bloqueada.',

    giftBoxTitle: 'Caixa de Presentes / Bônus',
    giftBoxSub: `Resgate códigos ${GIFT_PREFIX}... ou códigos promocionais`,
    claimedBadge: (count) => `${count} Resgatados`,
    redeemPlaceholder: `Cole o código ${GIFT_PREFIX}... (ou mensagem completa) ou código admin`,
    verifying: 'Verificando...',
    redeemBonusBtn: 'Resgatar Código de Bônus',
    invitationRewardsHeader: 'Recompensas de Convite',
    finishMoreOrders: (r) => `Conclua mais ${r} pedido${r === 1 ? '' : 's'}`,
    statusInWallet: 'Na Carteira',
    statusLocked: 'Bloqueado',
    errInvalidGift: `Código ${GIFT_PREFIX}... inválido ou incompleto. Confira o código.`,
    errSelfGift: 'Você não pode resgatar seu próprio código de presente.',
    errGiftNotForAccount: 'Este código de presente foi emitido para outro número.',
    errGiftAlreadyRedeemed: (name) => `O código de presente de ${name} já foi resgatado.`,
    msgGiftLockedPending: (amount, name, r) =>
      `Bônus de +${amount} ${REWARD_UNIT} de ${name} bloqueado! Conclua mais ${r} pedido${r === 1 ? '' : 's'} para liberar na carteira.`,
    msgGiftCreditedNow: (amount, name) =>
      `Bônus de +${amount} ${REWARD_UNIT} de ${name} adicionado à sua carteira!`,
    errUnableRedeem: 'Não foi possível resgatar o código. Tente novamente.',

    shareDialogTitle: 'Compartilhar APK e Código',
    shareDialogSub: 'Escolha como deseja convidar seu amigo.',
    closeLabel: 'Fechar',
    option1Title: 'Opção 1: Compartilhar Link do Site',
    option2Title: 'Opção 2: Compartilhar Arquivo APK',
    preparingApk: 'Preparando GOM.apk...',
    option2Sub: 'Envia GOM.apk diretamente com seu código de convite',

    myTeamModalSub: 'Amigos convidados com sucesso e presentes recebidos',
    closeMyTeamLabel: 'Fechar Minha Equipe',
    statTeam: 'Equipe',
    statLocked: 'Bloqueado',
    statInWallet: 'Na Carteira',
    noInvitedYet: 'Nenhum amigo convidado ainda',
    noInvitedHint: (bonus, unit) =>
      `Compartilhe seu código e resgate o Código de Presente do seu amigo na Caixa de Presentes / Bônus para receber ${bonus} ${unit}.`,
    receivedGiftListTitle: (count) => `Lista de Presentes Recebidos (${count})`,
    ordersLeftToUnlock: (r) => `Faltam ${r} pedido${r === 1 ? '' : 's'} para liberar`,
    verifiedMember: 'Membro Verificado',
    defaultMemberName: 'Membro GOM',

    shareWebsite: {
      intro: `Junte-se a mim no ${APP_NAME} e ganhe um bônus de cadastro de 1,500 ${REWARD_UNIT}!`,
      linkLabel: (url) => `Link do app: ${url}`,
      stepsHeader: 'Como resgatar seu bônus e enviar o código de presente:',
      steps: [
        `Passo 1: Cadastre-se para ganhar o bônus — Abra o link acima, instale o ${APP_NAME} e cadastre-se para ganhar 1,500 ${REWARD_UNIT}.`,
        'Passo 2: Envie o código de presente para quem convidou você na página de Presentes — Vá até "My" e toque em Caixa de Presentes e Promoções.',
        'Como gerar o código:',
        '1. Em "Convidado por alguém?", cole meu código abaixo.',
        '2. Toque em "Verificar Código".',
        '3. Toque em "Gerar Código Único de Presente".',
        '4. Toque em "Enviar ao Indicador" (ou copie o código e envie para mim).',
      ],
      codeLabel: 'Meu Código de Convite (toque para copiar):',
    },
    shareApk: {
      intro: `Instale o arquivo ${APK_FILE_NAME} anexo para entrar no ${APP_NAME} comigo e ganhar um bônus de cadastro de 1,500 ${REWARD_UNIT}!`,
      stepsHeader: 'Como resgatar seu bônus e enviar o código de presente:',
      steps: [
        `Passo 1: Cadastre-se para ganhar o bônus — Instale e abra o ${APK_FILE_NAME}, depois cadastre-se com seu telefone para ganhar 1,500 ${REWARD_UNIT}.`,
        'Passo 2: Envie o código de presente para quem convidou você na página de Presentes — Vá até "My" e toque em Caixa de Presentes e Promoções.',
        'Como gerar o código:',
        '1. Em "Convidado por alguém?", cole meu código abaixo.',
        '2. Toque em "Verificar Código".',
        '3. Toque em "Gerar Código Único de Presente".',
        '4. Toque em "Enviar ao Indicador" (ou copie o código e envie para mim).',
      ],
      codeLabel: 'Meu Código de Convite (toque para copiar):',
    },
    shareReturnGift: {
      intro: (name) => `Olá ${name}, instalei o ${APP_NAME} usando o seu convite!`,
      stepsHeader: `Como resgatar seu bônus de ${INVITE_BONUS_AMOUNT} ${REWARD_UNIT}:`,
      steps: [
        '1. Copie o Código de Presente abaixo.',
        `2. Abra o ${APP_NAME}, vá até "My" e toque em Caixa de Presentes e Promoções.`,
        '3. Cole o código na Caixa de Presentes / Bônus e toque em "Resgatar Código de Bônus".',
        '4. Conclua seus pedidos atribuídos para adicionar o bônus à sua carteira.',
      ],
      codeLabel: 'Meu Código de Presente (toque para copiar):',
    },
  },
};

export function getInviteTranslations(language: Language | undefined): InviteTranslationPack {
  return (language && INVITE_TRANSLATIONS[language]) || INVITE_TRANSLATIONS.en;
}
