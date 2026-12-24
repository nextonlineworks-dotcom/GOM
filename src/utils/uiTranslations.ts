/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Language } from './translations';

export interface UiTranslationPack {
  offlineBanner: string;
  homeGiftHint: string;

  recharge: {
    title: string;
    ethLocalHeader: string;
    regionalHeader: string;
    localHeader: string;
    internationalHeader: string;
    badgeLocal: string;
    badgeUnavailableNow: string;
    badgeUnavailableEth: string;
    badgeRestricted: string;
    bankNameLabel: string;
    bankAccountNumberLabel: string;
    contactCsForAccount: string;
    customerServiceBtn: string;
    copyBankNameTitle: string;
    bankNameCopied: (bank: string) => string;
    telebirrUnavailableTitle: string;
    telebirrUnavailableBody: string;
    ethRestrictedAlert: string;
    countryRestrictedAlert: (country: string) => string;
    intUnavailableEthAlert: string;
    intUnavailableBody: (bank: string) => string;
    regionalUnavailableEthBody: string;
    regionalRestrictedBody: (country: string) => string;
    gatewayTitle: (bank: string) => string;
    localAgentLabel: (bank: string) => string;
    binanceDesc: string;
    merchantDesc: string;
    usdtAddressLabel: string;
    usdtCopied: string;
    copyBtn: string;
    amountUsdLabel: string;
    minUsdPlaceholder: string;
    minUsdNote: string;
    suggestionLabel: string;
    uploadProofLabel: string;
    clickToUpload: string;
    uploadProofTypes: string;
    proofUploadedName: string;
    readyToSubmit: string;
    adminVerifyCodeLabel: string;
    verifyBtn: string;
    adminVerifyHint: string;
    closeVerifyLater: string;
  };

  withdraw: {
    selectBankPlaceholder: string;
    localHeader: string;
    intCryptoHeader: string;
    badgeComingSoon: string;
    badgeUnavailable: string;
    badgeUnavailableEth: string;
    badgeLocal: string;
    intUnavailableEthMsg: string;
    intProcessingMsg: (bank: string) => string;
    localUnavailableEthMsg: string;
    countryRestrictedMsg: (country: string) => string;
    localProcessingMsg: (bank: string) => string;
    ethOnlyMsg: string;
    minAmountError: (bank: string, amount: string) => string;
    maxAmountError: (bank: string, amount: string) => string;
    minShort: (amount: string) => string;
    singleLimitShort: (amount: string) => string;
  };

  platform: {
    bannerShortcutMsg: string;
    bannerAndroidMsg: string;
    startingShort: string;
    getApkBtn: string;
    modalTitleShortcut: string;
    modalTitleAndroid: string;
    modalTitleIos: string;
    officialAndroidApp: string;
    shortcutBody1: string;
    shortcutBody2: string;
    gateRecharge: string;
    gateWithdraw: string;
    gateOrders: string;
    gateGift: string;
    gateGeneral: string;
    startingDownload: string;
    downloadGomApk: string;
    closeBtn: string;
    shortcutCardTitle: string;
    shortcutCardBody: string;
    iosCardTitle: string;
    iosCardSub: string;
    iosStep1: string;
    iosStep2: string;
    iosStep3: string;
    bannerIosMsg: string;
    iosInstallBtn: string;
    iosGateRecharge: string;
    iosGateWithdraw: string;
    iosGateOrders: string;
    iosGateInvite: string;
    iosGateGift: string;
    iosGateGeneral: string;
    androidCardTitle: string;
    androidCardSubFallback: string;
    androidCardSubDirect: string;
    checkUpdatesTitle: string;
    checkingUpdatesTitle: string;
    currentVersion: (ver: string) => string;
    chooseOneAndroidTitle: string;
    chooseOneAndroidBody: string;
    installShortcutBtn: string;
    shortcutManualHint: string;
    lockedToApkTitle: string;
    lockedToApkBody: string;
    lockedToShortcutTitle: string;
    lockedToShortcutBody: string;
    logoutBtn: string;
    androidShortcutBadge: string;
    androidShortcutActiveBody: string;
    bannerAndroidBothMsg: string;
    androidGateBothGeneral: string;
    downloadStartedMsg: string;
    downloadFailedMsg: string;
  };

  account: {
    pushNotifications: string;
    pushUnavailable: string;
    allowPushNotifications: string;
    devicePasskey: string;
    devicePasskeyRecovery: string;
    verifyingDevice: string;
    passkeyActiveSub: string;
    passkeyInactiveSub: string;
    passkeyVerifyRequired: string;
    passkeyVerifyDesc: string;
    verifyAgainResend: string;
    verifyingPasskey: string;
    verifyWithPasskey: string;
    unableUpdatePasskey: string;
  };
}

const EN_UI: UiTranslationPack = {
  offlineBanner: 'Offline Mode — Cached Data Active',
  homeGiftHint: "Redeem a gift code or open today's Mystery Gift Box above!",

  recharge: {
    title: 'RECHARGE CENTER',
    ethLocalHeader: 'Ethiopia Local Payment Methods',
    regionalHeader: 'Regional / Other Country Methods',
    localHeader: 'Local Payment Methods',
    internationalHeader: 'International Payment Methods',
    badgeLocal: 'Local',
    badgeUnavailableNow: 'Unavailable for now',
    badgeUnavailableEth: 'Unavailable for Ethiopia',
    badgeRestricted: 'Restricted',
    bankNameLabel: 'Bank name :-',
    bankAccountNumberLabel: 'Bank account number:-',
    contactCsForAccount: 'Please contact customer service to get the account number',
    customerServiceBtn: 'Customer Service',
    copyBankNameTitle: 'Copy bank name',
    bankNameCopied: (bank) => `Bank name copied: ${bank}`,
    telebirrUnavailableTitle: 'Payment Method Unavailable',
    telebirrUnavailableBody:
      'Telebirr payment method is currently unavailable for recharge. Please select Commercial Bank of Ethiopia (CBE) from the payment options above.',
    ethRestrictedAlert:
      'Unavailable for Ethiopia. Ethiopia has its own local payment methods (CBE / Telebirr).',
    countryRestrictedAlert: (country) => `This method is restricted to users in ${country}.`,
    intUnavailableEthAlert:
      'International payment methods are unavailable for users in Ethiopia. Ethiopia has its own local payment options (CBE/Telebirr).',
    intUnavailableBody: (bank) =>
      `${bank} is unavailable for users in Ethiopia. Please select local payment options like Commercial Bank of Ethiopia (CBE) or Telebirr.`,
    regionalUnavailableEthBody: 'Unavailable for Ethiopia. Ethiopia has its own local method.',
    regionalRestrictedBody: (country) =>
      `This local method is restricted to users in ${country}. Please select your own country's local method or an international payment option.`,
    gatewayTitle: (bank) => `${bank} Gateway`,
    localAgentLabel: (bank) => `${bank} (Local Agent)`,
    binanceDesc: 'Transfer USDT directly to USDT-TRC20 Wallet Address. Verification is automated.',
    merchantDesc: 'Process via international merchant invoice. Enter your desired deposit amount below.',
    usdtAddressLabel: 'USDT Address',
    usdtCopied: 'USDT-TRC20 address copied!',
    copyBtn: 'Copy',
    amountUsdLabel: 'Amount (USD)',
    minUsdPlaceholder: 'Min $1.28',
    minUsdNote: 'Min: $1.28 USD (250 ETB)',
    suggestionLabel: 'Suggestion',
    uploadProofLabel: 'Upload Payment Proof / Screenshot (Optional)',
    clickToUpload: 'Click to upload or drag & drop',
    uploadProofTypes: 'PNG, JPG, JPEG (Receipt image / screenshot - Optional)',
    proofUploadedName: 'Proof_Uploaded.png',
    readyToSubmit: 'Ready to submit',
    adminVerifyCodeLabel: 'Admin Verification Code',
    verifyBtn: 'Verify',
    adminVerifyHint:
      'Enter the code obtained from the administrator to approve your payment and credit your wallet instantly.',
    closeVerifyLater: 'Close & Verify Later',
  },

  withdraw: {
    selectBankPlaceholder: 'Select Bank / Method',
    localHeader: 'Local Payment Methods',
    intCryptoHeader: 'International / Crypto Methods',
    badgeComingSoon: 'Coming Soon',
    badgeUnavailable: 'Unavailable',
    badgeUnavailableEth: 'Unavailable for Ethiopia',
    badgeLocal: 'Local',
    intUnavailableEthMsg:
      'This withdrawal method is unavailable for users in Ethiopia. Please select local options like Commercial Bank of Ethiopia (CBE) or Telebirr.',
    intProcessingMsg: (bank) =>
      `Processing international payout via ${bank}. Processing timeframe is 24 hours.`,
    localUnavailableEthMsg:
      'This local payout method is unavailable for users in Ethiopia. Ethiopia has its own local methods (CBE/Telebirr). Please select an Ethiopian Bank option.',
    countryRestrictedMsg: (country) =>
      `This method is restricted to users in ${country}. Please select local methods for your region or international options.`,
    localProcessingMsg: (bank) =>
      `Processing local payout to your ${bank} account. Processing timeframe is 24 hours.`,
    ethOnlyMsg:
      "Ethiopian Bank payouts are only available for users registered in Ethiopia. Please select your own country's local method or international options.",
    minAmountError: (bank, amount) => `Minimum withdrawal amount for ${bank} is ${amount}.`,
    maxAmountError: (bank, amount) =>
      `Maximum withdrawal in one transaction for ${bank} is ${amount}.`,
    minShort: (amount) => `Minimum is ${amount}`,
    singleLimitShort: (amount) => `Single Order Limit is ${amount}`,
  },

  platform: {
    bannerShortcutMsg:
      'Browser shortcut detected — open the website in Chrome to download the official GOM APK.',
    bannerAndroidMsg: 'Please download the Android APK to get the full system working.',
    startingShort: 'Starting...',
    getApkBtn: 'Get APK',
    modalTitleShortcut: 'Open Website in Chrome',
    modalTitleAndroid: 'Download Android APK',
    modalTitleIos: 'Install GOM Shortcut',
    officialAndroidApp: 'Official Android App',
    shortcutBody1:
      'You are opening GOM from an installed browser shortcut. You cannot download the Android APK from inside a shortcut.',
    shortcutBody2:
      'Please remove this browser shortcut and open the website directly in Chrome to download the official GOM.apk for full system access.',
    gateRecharge:
      'Please download the Android APK to get full system access for recharge and payments.',
    gateWithdraw:
      'Please download the Android APK to get full system access for withdrawals and account security.',
    gateOrders:
      'Please download the Android APK to get full system access to complete orders and earn rewards.',
    gateGift: 'Please download the Android APK to get full system access for gift bonuses.',
    gateGeneral:
      'Please download the Android APK from the website to get the full system working. Android users only need the APK (not a browser shortcut).',
    startingDownload: 'Starting Download...',
    downloadGomApk: 'Download GOM.apk',
    closeBtn: 'Close',
    shortcutCardTitle: 'Browser Shortcut Detected',
    shortcutCardBody:
      'You cannot download GOM.apk from an installed browser shortcut. Please remove this shortcut and open the website directly in Chrome to download the official Android APK.',
    iosCardTitle: 'Add GOM Shortcut (iPhone)',
    iosCardSub: 'Install website shortcut to your Home Screen',
    iosStep1: '1. Tap the Share button in Safari.',
    iosStep2: '2. Scroll down and tap Add to Home Screen.',
    iosStep3: '3. Tap Add to install GOM on your iPhone.',
    bannerIosMsg: 'Install the GOM shortcut from Safari to your Home Screen to get full access.',
    iosInstallBtn: 'Install',
    iosGateRecharge:
      'Please install the GOM shortcut from Safari to your Home Screen to get full access for recharge and payments.',
    iosGateWithdraw:
      'Please install the GOM shortcut from Safari to your Home Screen to get full access for withdrawals and account security.',
    iosGateOrders:
      'Please install the GOM shortcut from Safari to your Home Screen to get full access to complete orders and earn rewards.',
    iosGateInvite:
      'Please install the GOM shortcut from Safari to your Home Screen to get full access for invitations and gift bonus rewards.',
    iosGateGift:
      'Please install the GOM shortcut from Safari to your Home Screen to get full access for gift bonuses.',
    iosGateGeneral:
      'iPhone users must install the GOM shortcut from Safari (Add to Home Screen) and open the app from the Home Screen to get full access.',
    androidCardTitle: 'Download Android APK',
    androidCardSubFallback: 'Direct install from website · GOM.apk',
    androidCardSubDirect: 'Direct install',
    checkUpdatesTitle: 'Check for Updates',
    checkingUpdatesTitle: 'Checking for Updates...',
    currentVersion: (ver) => `Current version v${ver}`,
    chooseOneAndroidTitle: 'Choose One Android App',
    chooseOneAndroidBody:
      'Choose either the official Android APK OR the browser shortcut. Once your account is linked to one, it cannot be used on the other.',
    installShortcutBtn: 'Install Browser Shortcut',
    shortcutManualHint: 'Or tap your browser menu (⋮) → Add to Home screen',
    lockedToApkTitle: 'Account Locked to Android APK',
    lockedToApkBody:
      'This account is linked to the official Android APK and cannot be used inside the browser shortcut app. Please open the GOM Android APK to continue.',
    lockedToShortcutTitle: 'Account Locked to Browser Shortcut',
    lockedToShortcutBody:
      'This account is linked to the browser shortcut app and cannot be used inside the official Android APK. Please open your GOM browser shortcut to continue.',
    logoutBtn: 'Log Out',
    androidShortcutBadge: 'Browser Shortcut App',
    androidShortcutActiveBody:
      'Your account uses the browser shortcut app. You cannot download or use the Android APK with this account.',
    bannerAndroidBothMsg:
      'Install the Android APK or browser shortcut to unlock full access.',
    androidGateBothGeneral:
      'To use this service, download the official GOM Android APK or install the browser shortcut from your browser menu.',
    downloadStartedMsg:
      'Download started! Tap "Open" on your browser bar when it finishes to install right away.',
    downloadFailedMsg:
      'Download failed. Please check your connection and try again.',
  },

  account: {
    pushNotifications: 'Push Notifications',
    pushUnavailable: 'Unavailable',
    allowPushNotifications: 'Allow Push Notifications',
    devicePasskey: 'Device Passkey',
    devicePasskeyRecovery: 'Device Passkey (Recovery)',
    verifyingDevice: 'Verifying device...',
    passkeyActiveSub: 'Active for password recovery',
    passkeyInactiveSub: 'Activate for password recovery',
    passkeyVerifyRequired: 'Device Passkey Verification Required',
    passkeyVerifyDesc:
      "Verify using your phone's Fingerprint, Face ID, Pattern, or PIN. Device Passkey must be activated inside the app beforehand to recover your account.",
    verifyAgainResend: 'Verify Again & Resend Notification',
    verifyingPasskey: 'Verifying Passkey...',
    verifyWithPasskey: 'Verify with Device Passkey',
    unableUpdatePasskey: 'Unable to update Device Passkey.',
  },
};

export const UI_TRANSLATIONS: Record<Language, UiTranslationPack> = {
  en: EN_UI,
  am: {
    offlineBanner: 'ከመስመር ውጭ ሁኔታ — የተቀመጠ መረጃ ንቁ ነው',
    homeGiftHint: 'የስጦታ ኮድ ይጠቀሙ ወይም ከላይ ያለውን የዛሬ ምስጢራዊ የስጦታ ሣጥን ይክፈቱ!',

    recharge: {
      title: 'የሪቻርጅ ማዕከል',
      ethLocalHeader: 'የኢትዮጵያ የሀገር ውስጥ የክፍያ ዘዴዎች',
      regionalHeader: 'የሌሎች ሀገራት የክፍያ ዘዴዎች',
      localHeader: 'የሀገር ውስጥ የክፍያ ዘዴዎች',
      internationalHeader: 'ዓለም አቀፍ የክፍያ ዘዴዎች',
      badgeLocal: 'የሀገር ውስጥ',
      badgeUnavailableNow: 'ለጊዜው አይገኝም',
      badgeUnavailableEth: 'ለኢትዮጵያ አይገኝም',
      badgeRestricted: 'የተገደበ',
      bankNameLabel: 'የባንክ ስም ፦',
      bankAccountNumberLabel: 'የባንክ ሂሳብ ቁጥር ፦',
      contactCsForAccount: 'የባንክ ሂሳብ ቁጥሩን ለማግኘት እባክዎ የደንበኞች አገልግሎትን ያነጋግሩ',
      customerServiceBtn: 'የደንበኞች አገልግሎት',
      copyBankNameTitle: 'የባንክ ስም ቅዳ',
      bankNameCopied: (bank) => `የባንክ ስም ተቀድቷል፦ ${bank}`,
      telebirrUnavailableTitle: 'የክፍያ ዘዴ ለጊዜው አይገኝም',
      telebirrUnavailableBody:
        'የቴሌብር ክፍያ ዘዴ ለጊዜው ለሪቻርጅ አይገኝም። እባክዎ ከላይ ካሉት አማራጮች የኢትዮጵያ ንግድ ባንክ (CBE) ይምረጡ።',
      ethRestrictedAlert:
        'ለኢትዮጵያ አይገኝም። ኢትዮጵያ የራሷ የሀገር ውስጥ የክፍያ ዘዴዎች (CBE / Telebirr) አሏት።',
      countryRestrictedAlert: (country) => `ይህ ዘዴ በ${country} ላሉ ተጠቃሚዎች ብቻ የተገደበ ነው።`,
      intUnavailableEthAlert:
        'ዓለም አቀፍ የክፍያ ዘዴዎች በኢትዮጵያ ላሉ ተጠቃሚዎች አይገኙም። እባክዎ የሀገር ውስጥ አማራጮችን (CBE / Telebirr) ይጠቀሙ።',
      intUnavailableBody: (bank) =>
        `${bank} በኢትዮጵያ ላሉ ተጠቃሚዎች አይገኝም። እባክዎ የኢትዮጵያ ንግድ ባንክ (CBE) ወይም ቴሌብርን ይምረጡ።`,
      regionalUnavailableEthBody: 'ለኢትዮጵያ አይገኝም። ኢትዮጵያ የራሷ የሀገር ውስጥ የክፍያ ዘዴ አላት።',
      regionalRestrictedBody: (country) =>
        `ይህ የክፍያ ዘዴ በ${country} ላሉ ተጠቃሚዎች ብቻ ነው። እባክዎ የሀገርዎን ወይም ዓለም አቀፍ አማራጭ ይምረጡ።`,
      gatewayTitle: (bank) => `${bank} መግቢያ`,
      localAgentLabel: (bank) => `${bank} (የሀገር ውስጥ ወኪል)`,
      binanceDesc: 'USDT በቀጥታ ወደ USDT-TRC20 ቦርሳ አድራሻ ይላኩ። ማረጋገጫው በራስ-ሰር ነው።',
      merchantDesc: 'በዓለም አቀፍ የክፍያ ደረሰኝ ያስኬዱ። ከታች የሚፈልጉትን መጠን ያስገቡ።',
      usdtAddressLabel: 'የUSDT አድራሻ',
      usdtCopied: 'የUSDT-TRC20 አድራሻ ተቀድቷል!',
      copyBtn: 'ቅዳ',
      amountUsdLabel: 'መጠን (USD)',
      minUsdPlaceholder: 'ዝቅተኛ $1.28',
      minUsdNote: 'ዝቅተኛ፦ $1.28 USD (250 ETB)',
      suggestionLabel: 'ምክር',
      uploadProofLabel: 'የክፍያ ማስረጃ / ስክሪንሾት ይጫኑ (አማራጭ)',
      clickToUpload: 'ለመጫን ይጫኑ ወይም ይጎትቱ',
      uploadProofTypes: 'PNG, JPG, JPEG (የደረሰኝ ምስል / ስክሪንሾት - አማራጭ)',
      proofUploadedName: 'የክፍያ_ማስረጃ.png',
      readyToSubmit: 'ለመላክ ዝግጁ ነው',
      adminVerifyCodeLabel: 'የአድሚን ማረጋገጫ ኮድ',
      verifyBtn: 'አረጋግጥ',
      adminVerifyHint:
        'ክፍያዎን ለማጽደቅ እና ቦርሳዎ ላይ ወዲያውኑ ለመጨመር ከአድሚን ያገኙትን ኮድ ያስገቡ።',
      closeVerifyLater: 'ዝጋ እና በኋላ አረጋግጥ',
    },

    withdraw: {
      selectBankPlaceholder: 'ባንክ / ዘዴ ይምረጡ',
      localHeader: 'የሀገር ውስጥ የክፍያ ዘዴዎች',
      intCryptoHeader: 'ዓለም አቀፍ / ክሪፕቶ ዘዴዎች',
      badgeComingSoon: 'በቅርቡ ይመጣል',
      badgeUnavailable: 'አይገኝም',
      badgeUnavailableEth: 'ለኢትዮጵያ አይገኝም',
      badgeLocal: 'የሀገር ውስጥ',
      intUnavailableEthMsg:
        'ይህ የማውጫ ዘዴ በኢትዮጵያ ላሉ ተጠቃሚዎች አይገኝም። እባክዎ CBE ወይም Telebirr ይምረጡ።',
      intProcessingMsg: (bank) => `ዓለም አቀፍ ክፍያ በ${bank} እየተሰራ ነው። የማስኬጃ ጊዜ 24 ሰዓት ነው።`,
      localUnavailableEthMsg:
        'ይህ የማውጫ ዘዴ በኢትዮጵያ ላሉ ተጠቃሚዎች አይገኝም። እባክዎ የኢትዮጵያ ባንክ አማራጭ ይምረጡ።',
      countryRestrictedMsg: (country) =>
        `ይህ ዘዴ በ${country} ላሉ ተጠቃሚዎች ብቻ ነው። እባክዎ የክልልዎን ወይም ዓለም አቀፍ አማራጭ ይምረጡ።`,
      localProcessingMsg: (bank) =>
        `የሀገር ውስጥ ክፍያ ወደ ${bank} ሂሳብዎ እየተሰራ ነው። የማስኬጃ ጊዜ 24 ሰዓት ነው።`,
      ethOnlyMsg: 'የኢትዮጵያ ባንክ ክፍያዎች በኢትዮጵያ ለተመዘገቡ ተጠቃሚዎች ብቻ ናቸው።',
      minAmountError: (bank, amount) => `ለ${bank} ዝቅተኛው የማውጫ መጠን ${amount} ነው።`,
      maxAmountError: (bank, amount) => `ለ${bank} በአንድ ግብይት ከፍተኛው የማውጫ መጠን ${amount} ነው።`,
      minShort: (amount) => `ዝቅተኛው ${amount} ነው`,
      singleLimitShort: (amount) => `የአንድ ጊዜ ገደብ ${amount} ነው`,
    },

    platform: {
      bannerShortcutMsg:
        'የአሳሽ አቋራጭ ተገኝቷል — ይፋዊውን GOM APK ለማውረድ ድረ-ገጹን በChrome ይክፈቱ።',
      bannerAndroidMsg: 'ሙሉውን ስርዓት ለመጠቀም እባክዎ የAndroid APK ያውርዱ።',
      startingShort: 'በመጀመር ላይ...',
      getApkBtn: 'APK አውርድ',
      modalTitleShortcut: 'ድረ-ገጹን በChrome ይክፈቱ',
      modalTitleAndroid: 'Android APK አውርድ',
      modalTitleIos: 'የGOM አቋራጭ ይጫኑ',
      officialAndroidApp: 'ይፋዊ የAndroid መተግበሪያ',
      shortcutBody1:
        'GOMን የከፈቱት ከተጫነ የአሳሽ አቋራጭ ነው። ከአቋራጭ ውስጥ Android APK ማውረድ አይቻልም።',
      shortcutBody2:
        'እባክዎ ይህን አቋራጭ ያስወግዱና ድረ-ገጹን በቀጥታ በChrome በመክፈት ይፋዊውን GOM.apk ያውርዱ።',
      gateRecharge: 'ለሪቻርጅ እና ክፍያዎች ሙሉ አገልግሎት ለማግኘት እባክዎ የAndroid APK ያውርዱ።',
      gateWithdraw: 'ለማውጣት እና የመለያ ደህንነት ሙሉ አገልግሎት ለማግኘት እባክዎ የAndroid APK ያውርዱ።',
      gateOrders: 'ትዕዛዞችን ለማጠናቀቅ እና ሽልማቶችን ለማግኘት እባክዎ የAndroid APK ያውርዱ።',
      gateGift: 'ለስጦታ ቦነሶች ሙሉ አገልግሎት ለማግኘት እባክዎ የAndroid APK ያውርዱ።',
      gateGeneral:
        'ሙሉውን ስርዓት ለመጠቀም እባክዎ የAndroid APK ከድረ-ገጹ ያውርዱ። የAndroid ተጠቃሚዎች APK ብቻ ነው የሚያስፈልጋቸው።',
      startingDownload: 'ማውረድ እየጀመረ ነው...',
      downloadGomApk: 'GOM.apk አውርድ',
      closeBtn: 'ዝጋ',
      shortcutCardTitle: 'የአሳሽ አቋራጭ ተገኝቷል',
      shortcutCardBody:
        'ከተጫነ የአሳሽ አቋራጭ GOM.apk ማውረድ አይቻልም። እባክዎ ይህን አቋራጭ ያስወግዱና ድረ-ገጹን በቀጥታ በChrome ይክፈቱ።',
      iosCardTitle: 'የGOM አቋራጭ ያክሉ (iPhone)',
      iosCardSub: 'የድረ-ገጽ አቋራጭ ወደ Home Screen ይጫኑ',
      iosStep1: '1. በSafari ውስጥ Share የሚለውን ይጫኑ።',
      iosStep2: '2. ወደ ታች ይሸብልሉና Add to Home Screen ይጫኑ።',
      iosStep3: '3. GOMን በiPhoneዎ ላይ ለመጫን Add ይጫኑ።',
      bannerIosMsg: 'ሙሉ አገልግሎት ለማግኘት የGOM አቋራጭን ከSafari ወደ Home Screen ይጫኑ።',
      iosInstallBtn: 'ጫን',
      iosGateRecharge: 'ለሪቻርጅ እና ክፍያዎች ሙሉ አገልግሎት ለማግኘት የGOM አቋራጭን ከSafari ወደ Home Screen ይጫኑ።',
      iosGateWithdraw: 'ለማውጣት እና የመለያ ደህንነት ሙሉ አገልግሎት ለማግኘት የGOM አቋራጭን ከSafari ወደ Home Screen ይጫኑ።',
      iosGateOrders: 'ትዕዛዞችን ለማጠናቀቅ እና ሽልማቶችን ለማግኘት የGOM አቋራጭን ከSafari ወደ Home Screen ይጫኑ።',
      iosGateInvite: 'ለግብዣ እና የስጦታ ቦነስ ሙሉ አገልግሎት ለማግኘት የGOM አቋራጭን ከSafari ወደ Home Screen ይጫኑ።',
      iosGateGift: 'ለስጦታ ቦነሶች ሙሉ አገልግሎት ለማግኘት የGOM አቋራጭን ከSafari ወደ Home Screen ይጫኑ።',
      iosGateGeneral:
        'የiPhone ተጠቃሚዎች ሙሉ አገልግሎት ለማግኘት የGOM አቋራጭን ከSafari (Add to Home Screen) መጫን እና ከHome Screen መክፈት አለባቸው።',
      androidCardTitle: 'Android APK አውርድ',
      androidCardSubFallback: 'ከድረ-ገጽ በቀጥታ ይጫኑ · GOM.apk',
      androidCardSubDirect: 'ቀጥታ መጫኛ',
      checkUpdatesTitle: 'ዝመናዎችን ይፈትሹ',
      checkingUpdatesTitle: 'ዝመናዎችን በመፈተሽ ላይ...',
      currentVersion: (ver) => `የአሁኑ ስሪት v${ver}`,
      chooseOneAndroidTitle: 'አንድ የAndroid መተግበሪያ ይምረጡ',
      chooseOneAndroidBody:
        'ይፋዊውን Android APK ወይም የአሳሽ አቋራጭን ይምረጡ። መለያዎ ከአንዱ ጋር ከተገናኘ በሌላኛው ላይ መጠቀም አይቻልም።',
      installShortcutBtn: 'የአሳሽ አቋራጭ ጫን',
      shortcutManualHint: 'ወይም የአሳሽ ምናሌ (⋮) → Add to Home screen ይጫኑ',
      lockedToApkTitle: 'መለያው በAndroid APK ተቆልፏል',
      lockedToApkBody:
        'ይህ መለያ ከይፋዊው Android APK ጋር የተገናኘ ነው እና በአሳሽ አቋራጭ ውስጥ መጠቀም አይቻልም። እባክዎ የGOM Android APK ይክፈቱ።',
      lockedToShortcutTitle: 'መለያው በአሳሽ አቋራጭ ተቆልፏል',
      lockedToShortcutBody:
        'ይህ መለያ ከአሳሽ አቋራጭ መተግበሪያ ጋር የተገናኘ ነው እና በAndroid APK ውስጥ መጠቀም አይቻልም። እባክዎ የGOM አቋራጭን ይክፈቱ።',
      logoutBtn: 'ውጣ',
      androidShortcutBadge: 'የአሳሽ አቋራጭ መተግበሪያ',
      androidShortcutActiveBody:
        'መለያዎ የአሳሽ አቋራጭ መተግበሪያን ይጠቀማል። ከዚህ መለያ ጋር Android APK ማውረድ ወይም መጠቀም አይቻልም።',
      bannerAndroidBothMsg:
        'ሙሉ አገልግሎት ለማግኘት የAndroid APK ያውርዱ ወይም የአሳሽ አቋራጭ ይጫኑ።',
      androidGateBothGeneral:
        'ይህን አገልግሎት ለመጠቀም እባክዎ ይፋዊውን GOM Android APK ያውርዱ ወይም ከአሳሽ ምናሌው የአሳሽ አቋራጭ ይጫኑ።',
      downloadStartedMsg:
        'ማውረድ ተጀምሯል! ሲያልቅ በቀጥታ ለመጫን በአሳሽ አሞሌው ላይ "Open" የሚለውን ይጫኑ።',
      downloadFailedMsg:
        'ማውረድ አልተሳካም። እባክዎ ግንኙነትዎን ያረጋግጡና እንደገና ይሞክሩ።',
    },

    account: {
      pushNotifications: 'የማሳወቂያ መልእክቶች',
      pushUnavailable: 'አይገኝም',
      allowPushNotifications: 'ማሳወቂያዎችን ፍቀድ',
      devicePasskey: 'የመሣሪያ ፓስኪ (Passkey)',
      devicePasskeyRecovery: 'የመሣሪያ ፓስኪ (መልሶ ማግኛ)',
      verifyingDevice: 'መሣሪያው በመረጋገጥ ላይ...',
      passkeyActiveSub: 'ለይለፍ ቃል መልሶ ማግኛ ንቁ ነው',
      passkeyInactiveSub: 'ለይለፍ ቃል መልሶ ማግኛ ያንቁ',
      passkeyVerifyRequired: 'የመሣሪያ ፓስኪ ማረጋገጫ ያስፈልጋል',
      passkeyVerifyDesc:
        'በስልክዎ የጣት አሻራ፣ Face ID፣ ፓተርን ወይም PIN ያረጋግጡ። መለያዎን ለመመለስ ፓስኪው አስቀድሞ በመተግበሪያው ውስጥ መንቃት አለበት።',
      verifyAgainResend: 'እንደገና አረጋግጥ እና ማሳወቂያ ላክ',
      verifyingPasskey: 'ፓስኪ በመረጋገጥ ላይ...',
      verifyWithPasskey: 'በመሣሪያ ፓስኪ አረጋግጥ',
      unableUpdatePasskey: 'የመሣሪያ ፓስኪን ማዘመን አልተቻለም።',
    },
  },
  ar: {
    offlineBanner: 'وضع عدم الاتصال — البيانات المحفوظة نشطة',
    homeGiftHint: 'استرد رمز هدية أو افتح صندوق الهدايا الغامض اليوم أعلاه!',

    recharge: {
      title: 'مركز الشحن',
      ethLocalHeader: 'طرق الدفع المحلية في إثيوبيا',
      regionalHeader: 'طرق الدفع الإقليمية / لدول أخرى',
      localHeader: 'طرق الدفع المحلية',
      internationalHeader: 'طرق الدفع الدولية',
      badgeLocal: 'محلي',
      badgeUnavailableNow: 'غير متاح حاليًا',
      badgeUnavailableEth: 'غير متاح لإثيوبيا',
      badgeRestricted: 'مقيد',
      bankNameLabel: 'اسم البنك :-',
      bankAccountNumberLabel: 'رقم الحساب البنكي :-',
      contactCsForAccount: 'يرجى التواصل مع خدمة العملاء للحصول على رقم الحساب',
      customerServiceBtn: 'خدمة العملاء',
      copyBankNameTitle: 'نسخ اسم البنك',
      bankNameCopied: (bank) => `تم نسخ اسم البنك: ${bank}`,
      telebirrUnavailableTitle: 'طريقة الدفع غير متاحة',
      telebirrUnavailableBody:
        'طريقة الدفع Telebirr غير متاحة حاليًا للشحن. يرجى اختيار البنك التجاري الإثيوبي (CBE) من الخيارات أعلاه.',
      ethRestrictedAlert:
        'غير متاح لإثيوبيا. لدى إثيوبيا طرق دفع محلية خاصة بها (CBE / Telebirr).',
      countryRestrictedAlert: (country) => `هذه الطريقة مخصصة فقط للمستخدمين في ${country}.`,
      intUnavailableEthAlert:
        'طرق الدفع الدولية غير متاحة للمستخدمين في إثيوبيا. يرجى استخدام الطرق المحلية (CBE / Telebirr).',
      intUnavailableBody: (bank) =>
        `${bank} غير متاح للمستخدمين في إثيوبيا. يرجى اختيار CBE أو Telebirr.`,
      regionalUnavailableEthBody: 'غير متاح لإثيوبيا. لدى إثيوبيا طريقة دفع محلية خاصة بها.',
      regionalRestrictedBody: (country) =>
        `هذه الطريقة مخصصة فقط للمستخدمين في ${country}. يرجى اختيار طريقة بلدك أو خيار دولي.`,
      gatewayTitle: (bank) => `بوابة ${bank}`,
      localAgentLabel: (bank) => `${bank} (وكيل محلي)`,
      binanceDesc: 'حوّل USDT مباشرة إلى عنوان محفظة USDT-TRC20. التحقق تلقائي.',
      merchantDesc: 'الدفع عبر فاتورة تاجر دولية. أدخل مبلغ الإيداع المطلوب أدناه.',
      usdtAddressLabel: 'عنوان USDT',
      usdtCopied: 'تم نسخ عنوان USDT-TRC20!',
      copyBtn: 'نسخ',
      amountUsdLabel: 'المبلغ (USD)',
      minUsdPlaceholder: 'الحد الأدنى $1.28',
      minUsdNote: 'الحد الأدنى: $1.28 USD (250 ETB)',
      suggestionLabel: 'اقتراح',
      uploadProofLabel: 'تحميل إثبات الدفع / لقطة شاشة (اختياري)',
      clickToUpload: 'اضغط للتحميل أو اسحب الملف هنا',
      uploadProofTypes: 'PNG, JPG, JPEG (صورة الإيصال - اختياري)',
      proofUploadedName: 'Proof_Uploaded.png',
      readyToSubmit: 'جاهز للإرسال',
      adminVerifyCodeLabel: 'رمز تحقق الإدارة',
      verifyBtn: 'تحقق',
      adminVerifyHint: 'أدخل الرمز الذي حصلت عليه من الإدارة للموافقة على الدفع فورًا.',
      closeVerifyLater: 'إغلاق والتحقق لاحقًا',
    },

    withdraw: {
      selectBankPlaceholder: 'اختر البنك / الطريقة',
      localHeader: 'طرق الدفع المحلية',
      intCryptoHeader: 'طرق دولية / عملات رقمية',
      badgeComingSoon: 'قريبًا',
      badgeUnavailable: 'غير متاح',
      badgeUnavailableEth: 'غير متاح لإثيوبيا',
      badgeLocal: 'محلي',
      intUnavailableEthMsg:
        'طريقة السحب هذه غير متاحة في إثيوبيا. يرجى اختيار CBE أو Telebirr.',
      intProcessingMsg: (bank) => `جارٍ معالجة السحب الدولي عبر ${bank}. المدة 24 ساعة.`,
      localUnavailableEthMsg:
        'طريقة السحب المحلية هذه غير متاحة في إثيوبيا. يرجى اختيار بنك إثيوبي.',
      countryRestrictedMsg: (country) =>
        `هذه الطريقة مخصصة فقط للمستخدمين في ${country}. يرجى اختيار طريقة بلدك أو خيار دولي.`,
      localProcessingMsg: (bank) =>
        `جارٍ معالجة السحب المحلي إلى حسابك في ${bank}. المدة 24 ساعة.`,
      ethOnlyMsg: 'السحب عبر البنوك الإثيوبية متاح فقط للمستخدمين المسجلين في إثيوبيا.',
      minAmountError: (bank, amount) => `الحد الأدنى للسحب عبر ${bank} هو ${amount}.`,
      maxAmountError: (bank, amount) => `الحد الأقصى في المعاملة الواحدة عبر ${bank} هو ${amount}.`,
      minShort: (amount) => `الحد الأدنى ${amount}`,
      singleLimitShort: (amount) => `حد الطلب الواحد ${amount}`,
    },

    platform: {
      bannerShortcutMsg: 'تم اكتشاف اختصار متصفح — افتح الموقع في Chrome لتحميل ملف GOM APK الرسمي.',
      bannerAndroidMsg: 'يرجى تحميل تطبيق Android APK ليعمل النظام بالكامل.',
      startingShort: 'جارٍ البدء...',
      getApkBtn: 'تحميل APK',
      modalTitleShortcut: 'افتح الموقع في Chrome',
      modalTitleAndroid: 'تحميل Android APK',
      modalTitleIos: 'تثبيت اختصار GOM',
      officialAndroidApp: 'تطبيق Android الرسمي',
      shortcutBody1: 'أنت تفتح GOM من اختصار متصفح مثبت. لا يمكنك تحميل APK من داخل الاختصار.',
      shortcutBody2:
        'يرجى إزالة هذا الاختصار وفتح الموقع مباشرة في Chrome لتحميل GOM.apk الرسمي.',
      gateRecharge: 'يرجى تحميل تطبيق Android APK للوصول الكامل للشحن والمدفوعات.',
      gateWithdraw: 'يرجى تحميل تطبيق Android APK للوصول الكامل للسحب وأمان الحساب.',
      gateOrders: 'يرجى تحميل تطبيق Android APK لإكمال الطلبات وكسب المكافآت.',
      gateGift: 'يرجى تحميل تطبيق Android APK للوصول الكامل لمكافآت الهدايا.',
      gateGeneral: 'يرجى تحميل تطبيق Android APK من الموقع ليعمل النظام بالكامل.',
      startingDownload: 'جارٍ بدء التحميل...',
      downloadGomApk: 'تحميل GOM.apk',
      closeBtn: 'إغلاق',
      shortcutCardTitle: 'تم اكتشاف اختصار متصفح',
      shortcutCardBody:
        'لا يمكنك تحميل GOM.apk من اختصار متصفح مثبت. يرجى إزالته وفتح الموقع في Chrome.',
      iosCardTitle: 'إضافة اختصار GOM (iPhone)',
      iosCardSub: 'تثبيت اختصار الموقع على الشاشة الرئيسية',
      iosStep1: '1. اضغط على زر المشاركة (Share) في Safari.',
      iosStep2: '2. مرر للأسفل واضغط على Add to Home Screen.',
      iosStep3: '3. اضغط على Add لتثبيت GOM على جهاز iPhone.',
      bannerIosMsg: 'ثبّت اختصار GOM من Safari إلى الشاشة الرئيسية للحصول على الوصول الكامل.',
      iosInstallBtn: 'تثبيت',
      iosGateRecharge: 'يرجى تثبيت اختصار GOM من Safari إلى الشاشة الرئيسية للوصول الكامل للشحن والمدفوعات.',
      iosGateWithdraw: 'يرجى تثبيت اختصار GOM من Safari إلى الشاشة الرئيسية للوصول الكامل للسحب وأمان الحساب.',
      iosGateOrders: 'يرجى تثبيت اختصار GOM من Safari إلى الشاشة الرئيسية لإكمال الطلبات وكسب المكافآت.',
      iosGateInvite: 'يرجى تثبيت اختصار GOM من Safari إلى الشاشة الرئيسية للوصول الكامل للدعوات ومكافآت الهدايا.',
      iosGateGift: 'يرجى تثبيت اختصار GOM من Safari إلى الشاشة الرئيسية للوصول الكامل لمكافآت الهدايا.',
      iosGateGeneral:
        'يجب على مستخدمي iPhone تثبيت اختصار GOM من Safari (Add to Home Screen) وفتحه من الشاشة الرئيسية للحصول على الوصول الكامل.',
      androidCardTitle: 'تحميل Android APK',
      androidCardSubFallback: 'تثبيت مباشر من الموقع · GOM.apk',
      androidCardSubDirect: 'تثبيت مباشر',
      checkUpdatesTitle: 'التحقق من التحديثات',
      checkingUpdatesTitle: 'جارٍ التحقق من التحديثات...',
      currentVersion: (ver) => `الإصدار الحالي v${ver}`,
      chooseOneAndroidTitle: 'اختر تطبيق Android واحدًا',
      chooseOneAndroidBody:
        'اختر إما تطبيق Android APK الرسمي أو اختصار المتصفح. بمجرد ربط حسابك بأحدهما، لن يمكنك استخدامه في الآخر.',
      installShortcutBtn: 'تثبيت اختصار المتصفح',
      shortcutManualHint: 'أو اضغط قائمة المتصفح (⋮) ← إضافة إلى الشاشة الرئيسية',
      lockedToApkTitle: 'الحساب مرتبط بـ Android APK',
      lockedToApkBody:
        'هذا الحساب مرتبط بتطبيق Android APK الرسمي ولا يمكن استخدامه داخل اختصار المتصفح. يرجى فتح تطبيق GOM APK.',
      lockedToShortcutTitle: 'الحساب مرتبط باختصار المتصفح',
      lockedToShortcutBody:
        'هذا الحساب مرتبط باختصار المتصفح ولا يمكن استخدامه داخل تطبيق Android APK. يرجى فتح اختصار GOM.',
      logoutBtn: 'تسجيل الخروج',
      androidShortcutBadge: 'تطبيق اختصار المتصفح',
      androidShortcutActiveBody:
        'حسابك يستخدم اختصار المتصفح. لا يمكنك تحميل أو استخدام Android APK بهذا الحساب.',
      bannerAndroidBothMsg:
        'قم بتثبيت تطبيق Android APK أو اختصار المتصفح لفتح الوصول الكامل.',
      androidGateBothGeneral:
        'لاستخدام هذه الخدمة، يرجى تنزيل تطبيق GOM Android APK الرسمي أو تثبيت اختصار المتصفح من قائمة المتصفح.',
      downloadStartedMsg:
        'بدأ التنزيل! اضغط على "Open" في شريط المتصفح عند الانتهاء للتثبيت فوراً.',
      downloadFailedMsg:
        'فشل التنزيل. يرجى التحقق من الاتصال والمحاولة مرة أخرى.',
    },

    account: {
      pushNotifications: 'الإشعارات الفورية',
      pushUnavailable: 'غير متاح',
      allowPushNotifications: 'السماح بالإشعارات',
      devicePasskey: 'مفتاح مرور الجهاز (Passkey)',
      devicePasskeyRecovery: 'مفتاح مرور الجهاز (استرداد)',
      verifyingDevice: 'جارٍ التحقق من الجهاز...',
      passkeyActiveSub: 'نشط لاسترداد كلمة المرور',
      passkeyInactiveSub: 'تفعيل لاسترداد كلمة المرور',
      passkeyVerifyRequired: 'يلزم التحقق بمفتاح مرور الجهاز',
      passkeyVerifyDesc:
        'تحقق باستخدام بصمة الإصبع أو Face ID أو النمط أو PIN. يجب تفعيل مفتاح المرور مسبقًا داخل التطبيق.',
      verifyAgainResend: 'تحقق مجددًا وأعد إرسال الإشعار',
      verifyingPasskey: 'جارٍ التحقق...',
      verifyWithPasskey: 'التحقق بمفتاح مرور الجهاز',
      unableUpdatePasskey: 'تعذر تحديث مفتاح مرور الجهاز.',
    },
  },
  zh: {
    offlineBanner: '离线模式 — 当前显示缓存数据',
    homeGiftHint: '兑换礼金码或打开上方的今日神秘礼盒！',

    recharge: {
      title: '充值中心',
      ethLocalHeader: '埃塞俄比亚本地支付方式',
      regionalHeader: '区域 / 其他国家支付方式',
      localHeader: '本地支付方式',
      internationalHeader: '国际支付方式',
      badgeLocal: '本地',
      badgeUnavailableNow: '暂不可用',
      badgeUnavailableEth: '埃塞俄比亚暂不可用',
      badgeRestricted: '受限',
      bankNameLabel: '银行名称：',
      bankAccountNumberLabel: '银行账号：',
      contactCsForAccount: '请联系客服获取收款银行账号',
      customerServiceBtn: '联系客服',
      copyBankNameTitle: '复制银行名称',
      bankNameCopied: (bank) => `已复制银行名称：${bank}`,
      telebirrUnavailableTitle: '支付方式暂不可用',
      telebirrUnavailableBody: 'Telebirr 当前暂停充值。请在上方选择埃塞俄比亚商业银行 (CBE)。',
      ethRestrictedAlert: '埃塞俄比亚暂不可用，请使用本地支付方式 (CBE / Telebirr)。',
      countryRestrictedAlert: (country) => `此方式仅限 ${country} 用户使用。`,
      intUnavailableEthAlert: '国际支付方式在埃塞俄比亚暂不可用，请使用本地方式 (CBE / Telebirr)。',
      intUnavailableBody: (bank) => `${bank} 在埃塞俄比亚暂不可用，请选择 CBE 或 Telebirr。`,
      regionalUnavailableEthBody: '埃塞俄比亚暂不可用，请使用本地支付方式。',
      regionalRestrictedBody: (country) => `此方式仅限 ${country} 用户使用，请选择本国或国际支付方式。`,
      gatewayTitle: (bank) => `${bank} 支付通道`,
      localAgentLabel: (bank) => `${bank}（本地代理）`,
      binanceDesc: '请直接将 USDT 转账至 USDT-TRC20 钱包地址，系统自动核验。',
      merchantDesc: '通过国际商户账单处理，请在下方输入充值金额。',
      usdtAddressLabel: 'USDT 地址',
      usdtCopied: '已复制 USDT-TRC20 地址！',
      copyBtn: '复制',
      amountUsdLabel: '金额 (USD)',
      minUsdPlaceholder: '最低 $1.28',
      minUsdNote: '最低：$1.28 USD (250 ETB)',
      suggestionLabel: '提示',
      uploadProofLabel: '上传付款凭证 / 截图（可选）',
      clickToUpload: '点击上传或拖拽文件至此',
      uploadProofTypes: 'PNG, JPG, JPEG（回单图片/截图 - 可选）',
      proofUploadedName: 'Proof_Uploaded.png',
      readyToSubmit: '已准备提交',
      adminVerifyCodeLabel: '管理员验证码',
      verifyBtn: '验证',
      adminVerifyHint: '输入从管理员处获取的验证码即可立即审核并入账。',
      closeVerifyLater: '关闭并稍后验证',
    },

    withdraw: {
      selectBankPlaceholder: '选择银行 / 方式',
      localHeader: '本地支付方式',
      intCryptoHeader: '国际 / 加密货币方式',
      badgeComingSoon: '即将开放',
      badgeUnavailable: '不可用',
      badgeUnavailableEth: '埃塞俄比亚不可用',
      badgeLocal: '本地',
      intUnavailableEthMsg: '此提现方式在埃塞俄比亚不可用，请选择 CBE 或 Telebirr。',
      intProcessingMsg: (bank) => `正在通过 ${bank} 处理国际提现，预计 24 小时内到账。`,
      localUnavailableEthMsg: '此本地提现方式在埃塞俄比亚不可用，请选择埃塞俄比亚银行。',
      countryRestrictedMsg: (country) => `此方式仅限 ${country} 用户使用，请选择本国或国际方式。`,
      localProcessingMsg: (bank) => `正在向您的 ${bank} 账户处理本地提现，预计 24 小时内到账。`,
      ethOnlyMsg: '埃塞俄比亚银行提现仅限埃塞俄比亚注册用户使用。',
      minAmountError: (bank, amount) => `${bank} 最低提现金额为 ${amount}。`,
      maxAmountError: (bank, amount) => `${bank} 单笔最高提现金额为 ${amount}。`,
      minShort: (amount) => `最低 ${amount}`,
      singleLimitShort: (amount) => `单笔限额 ${amount}`,
    },

    platform: {
      bannerShortcutMsg: '检测到浏览器快捷方式 — 请在 Chrome 中打开网站以下载官方 GOM APK。',
      bannerAndroidMsg: '请下载 Android APK 以使用完整系统功能。',
      startingShort: '正在开始...',
      getApkBtn: '获取 APK',
      modalTitleShortcut: '请在 Chrome 中打开网站',
      modalTitleAndroid: '下载 Android APK',
      modalTitleIos: '安装 GOM 快捷方式',
      officialAndroidApp: '官方 Android 应用',
      shortcutBody1: '您正从浏览器快捷方式打开 GOM，快捷方式内无法下载 APK。',
      shortcutBody2: '请移除该快捷方式并在 Chrome 中直接打开网站下载官方 GOM.apk。',
      gateRecharge: '请下载 Android APK 以完整使用充值和支付功能。',
      gateWithdraw: '请下载 Android APK 以完整使用提现与账户安全功能。',
      gateOrders: '请下载 Android APK 以完成订单并获得奖励。',
      gateGift: '请下载 Android APK 以完整使用礼金奖励功能。',
      gateGeneral: '请从网站下载 Android APK 以使用完整系统功能。',
      startingDownload: '正在开始下载...',
      downloadGomApk: '下载 GOM.apk',
      closeBtn: '关闭',
      shortcutCardTitle: '检测到浏览器快捷方式',
      shortcutCardBody: '无法从浏览器快捷方式下载 GOM.apk，请移除后在 Chrome 中直接打开网站。',
      iosCardTitle: '添加 GOM 快捷方式 (iPhone)',
      iosCardSub: '将网站快捷方式添加到主屏幕',
      iosStep1: '1. 点击 Safari 底部的“共享”按钮。',
      iosStep2: '2. 向下滚动并点击“添加到主屏幕”。',
      iosStep3: '3. 点击“添加”即可将 GOM 安装到 iPhone。',
      bannerIosMsg: '请通过 Safari 将 GOM 快捷方式添加到主屏幕以获取完整功能权限。',
      iosInstallBtn: '安装',
      iosGateRecharge: '请先通过 Safari 将 GOM 快捷方式添加到主屏幕以完整使用充值和支付功能。',
      iosGateWithdraw: '请先通过 Safari 将 GOM 快捷方式添加到主屏幕以完整使用提现与账户安全功能。',
      iosGateOrders: '请先通过 Safari 将 GOM 快捷方式添加到主屏幕以完成订单并获得奖励。',
      iosGateInvite: '请先通过 Safari 将 GOM 快捷方式添加到主屏幕以完整使用邀请与礼金奖励功能。',
      iosGateGift: '请先通过 Safari 将 GOM 快捷方式添加到主屏幕以完整使用礼金奖励功能。',
      iosGateGeneral: 'iPhone 用户需在 Safari 中将 GOM 添加到主屏幕并从主屏幕打开，以获取完整系统访问权限。',
      androidCardTitle: '下载 Android APK',
      androidCardSubFallback: '从网站直接安装 · GOM.apk',
      androidCardSubDirect: '直接安装',
      checkUpdatesTitle: '检查更新',
      checkingUpdatesTitle: '正在检查更新...',
      currentVersion: (ver) => `当前版本 v${ver}`,
      chooseOneAndroidTitle: '选择一个 Android 应用',
      chooseOneAndroidBody: '请选择官方 Android APK 或浏览器快捷方式之一。账号绑定其中一种后，将无法在另一种上使用。',
      installShortcutBtn: '安装浏览器快捷方式',
      shortcutManualHint: '或点击浏览器菜单 (⋮) → 添加到主屏幕',
      lockedToApkTitle: '账号已绑定 Android APK',
      lockedToApkBody: '此账号已绑定官方 Android APK，无法在浏览器快捷方式中使用。请打开 GOM APK 继续。',
      lockedToShortcutTitle: '账号已绑定浏览器快捷方式',
      lockedToShortcutBody: '此账号已绑定浏览器快捷方式，无法在官方 Android APK 中使用。请打开 GOM 快捷方式继续。',
      logoutBtn: '退出登录',
      androidShortcutBadge: '浏览器快捷方式应用',
      androidShortcutActiveBody: '您的账号正在使用浏览器快捷方式，无法在此账号下下载或使用 Android APK。',
      bannerAndroidBothMsg: '请安装 Android APK 或浏览器快捷方式以解锁完整功能。',
      androidGateBothGeneral: '如需使用此服务，请下载官方 GOM Android APK 或从浏览器菜单安装快捷方式。',
      downloadStartedMsg: '已开始下载！完成后点击浏览器栏上的“打开”即可立即安装。',
      downloadFailedMsg: '下载失败，请检查网络连接后重试。',
    },

    account: {
      pushNotifications: '推送通知',
      pushUnavailable: '不可用',
      allowPushNotifications: '允许推送通知',
      devicePasskey: '设备通行密钥',
      devicePasskeyRecovery: '设备通行密钥（找回密码）',
      verifyingDevice: '正在验证设备...',
      passkeyActiveSub: '已启用密码找回',
      passkeyInactiveSub: '启用后可用于找回密码',
      passkeyVerifyRequired: '需要验证设备通行密钥',
      passkeyVerifyDesc: '请使用指纹、面容 ID、图案或 PIN 验证。需先在应用内启用通行密钥。',
      verifyAgainResend: '重新验证并重发通知',
      verifyingPasskey: '正在验证通行密钥...',
      verifyWithPasskey: '使用设备通行密钥验证',
      unableUpdatePasskey: '无法更新设备通行密钥。',
    },
  },
  es: {
    offlineBanner: 'Modo sin conexión — Datos en caché activos',
    homeGiftHint: '¡Canjea un código de regalo o abre la Caja Misteriosa de hoy arriba!',

    recharge: {
      title: 'CENTRO DE RECARGA',
      ethLocalHeader: 'Métodos Locales de Etiopía',
      regionalHeader: 'Métodos Regionales / Otros Países',
      localHeader: 'Métodos de Pago Locales',
      internationalHeader: 'Métodos de Pago Internacionales',
      badgeLocal: 'Local',
      badgeUnavailableNow: 'No disponible por ahora',
      badgeUnavailableEth: 'No disponible para Etiopía',
      badgeRestricted: 'Restringido',
      bankNameLabel: 'Nombre del banco :-',
      bankAccountNumberLabel: 'Número de cuenta bancaria :-',
      contactCsForAccount: 'Comuníquese con atención al cliente para obtener el número de cuenta',
      customerServiceBtn: 'Atención al Cliente',
      copyBankNameTitle: 'Copiar nombre del banco',
      bankNameCopied: (bank) => `Nombre del banco copiado: ${bank}`,
      telebirrUnavailableTitle: 'Método no disponible',
      telebirrUnavailableBody:
        'Telebirr no está disponible por ahora para recargar. Seleccione Commercial Bank of Ethiopia (CBE).',
      ethRestrictedAlert: 'No disponible para Etiopía. Etiopía tiene sus métodos locales (CBE / Telebirr).',
      countryRestrictedAlert: (country) => `Este método está restringido a usuarios en ${country}.`,
      intUnavailableEthAlert:
        'Los métodos internacionales no están disponibles para Etiopía. Use opciones locales (CBE/Telebirr).',
      intUnavailableBody: (bank) => `${bank} no está disponible en Etiopía. Seleccione CBE o Telebirr.`,
      regionalUnavailableEthBody: 'No disponible para Etiopía. Etiopía tiene su propio método local.',
      regionalRestrictedBody: (country) =>
        `Este método local es solo para usuarios en ${country}. Seleccione el de su país o uno internacional.`,
      gatewayTitle: (bank) => `Pasarela ${bank}`,
      localAgentLabel: (bank) => `${bank} (Agente Local)`,
      binanceDesc: 'Transfiere USDT directamente a la billetera USDT-TRC20. Verificación automática.',
      merchantDesc: 'Procesa mediante factura internacional. Ingresa el monto deseado abajo.',
      usdtAddressLabel: 'Dirección USDT',
      usdtCopied: '¡Dirección USDT-TRC20 copiada!',
      copyBtn: 'Copiar',
      amountUsdLabel: 'Monto (USD)',
      minUsdPlaceholder: 'Mín $1.28',
      minUsdNote: 'Mín: $1.28 USD (250 ETB)',
      suggestionLabel: 'Sugerencia',
      uploadProofLabel: 'Subir Comprobante / Captura (Opcional)',
      clickToUpload: 'Haz clic para subir o arrastra y suelta',
      uploadProofTypes: 'PNG, JPG, JPEG (Imagen del recibo - Opcional)',
      proofUploadedName: 'Proof_Uploaded.png',
      readyToSubmit: 'Listo para enviar',
      adminVerifyCodeLabel: 'Código de Verificación del Admin',
      verifyBtn: 'Verificar',
      adminVerifyHint: 'Ingresa el código del administrador para aprobar tu pago y acreditar tu saldo al instante.',
      closeVerifyLater: 'Cerrar y Verificar Después',
    },

    withdraw: {
      selectBankPlaceholder: 'Seleccionar Banco / Método',
      localHeader: 'Métodos de Pago Locales',
      intCryptoHeader: 'Métodos Internacionales / Cripto',
      badgeComingSoon: 'Próximamente',
      badgeUnavailable: 'No disponible',
      badgeUnavailableEth: 'No disponible para Etiopía',
      badgeLocal: 'Local',
      intUnavailableEthMsg: 'Este método no está disponible para Etiopía. Seleccione CBE o Telebirr.',
      intProcessingMsg: (bank) => `Procesando retiro internacional vía ${bank}. Tiempo estimado: 24 horas.`,
      localUnavailableEthMsg: 'Este método local no está disponible para Etiopía. Seleccione un banco etíope.',
      countryRestrictedMsg: (country) =>
        `Este método está restringido a usuarios en ${country}. Seleccione un método local o internacional.`,
      localProcessingMsg: (bank) => `Procesando retiro local a su cuenta ${bank}. Tiempo estimado: 24 horas.`,
      ethOnlyMsg: 'Los retiros a bancos etíopes solo están disponibles para usuarios de Etiopía.',
      minAmountError: (bank, amount) => `El monto mínimo de retiro para ${bank} es ${amount}.`,
      maxAmountError: (bank, amount) => `El monto máximo por transacción para ${bank} es ${amount}.`,
      minShort: (amount) => `El mínimo es ${amount}`,
      singleLimitShort: (amount) => `Límite por orden: ${amount}`,
    },

    platform: {
      bannerShortcutMsg: 'Acceso directo detectado — abre el sitio en Chrome para descargar el APK oficial de GOM.',
      bannerAndroidMsg: 'Descarga el APK de Android para que todo el sistema funcione.',
      startingShort: 'Iniciando...',
      getApkBtn: 'Obtener APK',
      modalTitleShortcut: 'Abrir sitio en Chrome',
      modalTitleAndroid: 'Descargar APK Android',
      modalTitleIos: 'Instalar acceso directo GOM',
      officialAndroidApp: 'App oficial de Android',
      shortcutBody1: 'Estás abriendo GOM desde un acceso directo. No puedes descargar el APK desde allí.',
      shortcutBody2: 'Elimina este acceso directo y abre el sitio en Chrome para descargar GOM.apk.',
      gateRecharge: 'Descarga el APK de Android para tener acceso completo a recargas y pagos.',
      gateWithdraw: 'Descarga el APK de Android para tener acceso completo a retiros y seguridad.',
      gateOrders: 'Descarga el APK de Android para completar pedidos y ganar recompensas.',
      gateGift: 'Descarga el APK de Android para acceder completamente a bonos y regalos.',
      gateGeneral: 'Descarga el APK de Android desde el sitio web para usar todo el sistema.',
      startingDownload: 'Iniciando descarga...',
      downloadGomApk: 'Descargar GOM.apk',
      closeBtn: 'Cerrar',
      shortcutCardTitle: 'Acceso directo detectado',
      shortcutCardBody: 'No puedes descargar GOM.apk desde un acceso directo. Elimínalo y abre el sitio en Chrome.',
      iosCardTitle: 'Añadir acceso directo GOM (iPhone)',
      iosCardSub: 'Instala el acceso directo en tu pantalla de inicio',
      iosStep1: '1. Toca el botón Compartir en Safari.',
      iosStep2: '2. Desplázate y toca Añadir a pantalla de inicio.',
      iosStep3: '3. Toca Añadir para instalar GOM en tu iPhone.',
      bannerIosMsg: 'Instala el acceso directo de GOM desde Safari en tu pantalla de inicio para obtener acceso completo.',
      iosInstallBtn: 'Instalar',
      iosGateRecharge: 'Instala el acceso directo de GOM desde Safari en tu pantalla de inicio para acceder a recargas y pagos.',
      iosGateWithdraw: 'Instala el acceso directo de GOM desde Safari en tu pantalla de inicio para acceder a retiros y seguridad.',
      iosGateOrders: 'Instala el acceso directo de GOM desde Safari en tu pantalla de inicio para completar pedidos y ganar recompensas.',
      iosGateInvite: 'Instala el acceso directo de GOM desde Safari en tu pantalla de inicio para acceder a invitaciones y bonos.',
      iosGateGift: 'Instala el acceso directo de GOM desde Safari en tu pantalla de inicio para acceder a los bonos de regalo.',
      iosGateGeneral:
        'Los usuarios de iPhone deben instalar el acceso directo de GOM desde Safari (Añadir a pantalla de inicio) y abrirlo desde allí para tener acceso completo.',
      androidCardTitle: 'Descargar APK Android',
      androidCardSubFallback: 'Instalación directa desde la web · GOM.apk',
      androidCardSubDirect: 'Instalación directa',
      checkUpdatesTitle: 'Buscar actualizaciones',
      checkingUpdatesTitle: 'Buscando actualizaciones...',
      currentVersion: (ver) => `Versión actual v${ver}`,
      chooseOneAndroidTitle: 'Elige una App de Android',
      chooseOneAndroidBody:
        'Elige el APK oficial de Android O el acceso directo del navegador. Una vez vinculada tu cuenta a uno, no podrás usar el otro.',
      installShortcutBtn: 'Instalar Acceso Directo',
      shortcutManualHint: 'O toca el menú del navegador (⋮) → Añadir a pantalla de inicio',
      lockedToApkTitle: 'Cuenta Vinculada al APK Android',
      lockedToApkBody:
        'Esta cuenta está vinculada al APK oficial de Android y no puede usarse en el acceso directo del navegador. Abre GOM APK.',
      lockedToShortcutTitle: 'Cuenta Vinculada al Acceso Directo',
      lockedToShortcutBody:
        'Esta cuenta está vinculada al acceso directo del navegador y no puede usarse en el APK Android. Abre el acceso directo de GOM.',
      logoutBtn: 'Cerrar Sesión',
      androidShortcutBadge: 'App de Acceso Directo',
      androidShortcutActiveBody:
        'Tu cuenta usa el acceso directo del navegador. No puedes descargar ni usar el APK Android con esta cuenta.',
      bannerAndroidBothMsg:
        'Instala el APK Android o el acceso directo del navegador para acceso completo.',
      androidGateBothGeneral:
        'Para usar este servicio, descarga el APK Android oficial de GOM o instala el acceso directo desde el menú del navegador.',
      downloadStartedMsg:
        '¡Descarga iniciada! Pulsa "Abrir" en la barra del navegador cuando termine para instalar.',
      downloadFailedMsg:
        'Error en la descarga. Revisa tu conexión e inténtalo de nuevo.',
    },

    account: {
      pushNotifications: 'Notificaciones Push',
      pushUnavailable: 'No disponible',
      allowPushNotifications: 'Permitir notificaciones',
      devicePasskey: 'Passkey del dispositivo',
      devicePasskeyRecovery: 'Passkey del dispositivo (Recuperación)',
      verifyingDevice: 'Verificando dispositivo...',
      passkeyActiveSub: 'Activo para recuperación de contraseña',
      passkeyInactiveSub: 'Activar para recuperación de contraseña',
      passkeyVerifyRequired: 'Se requiere verificación con Passkey',
      passkeyVerifyDesc:
        'Verifica con huella, Face ID, patrón o PIN. El Passkey debe activarse previamente dentro de la app.',
      verifyAgainResend: 'Verificar de nuevo y reenviar notificación',
      verifyingPasskey: 'Verificando Passkey...',
      verifyWithPasskey: 'Verificar con Passkey del dispositivo',
      unableUpdatePasskey: 'No se pudo actualizar el Passkey.',
    },
  },
  fr: {
    offlineBanner: 'Mode hors ligne — Données en cache actives',
    homeGiftHint: 'Échangez un code cadeau ou ouvrez le coffret mystère du jour ci-dessus !',

    recharge: {
      title: 'CENTRE DE RECHARGE',
      ethLocalHeader: 'Méthodes locales (Éthiopie)',
      regionalHeader: 'Méthodes régionales / autres pays',
      localHeader: 'Méthodes de paiement locales',
      internationalHeader: 'Méthodes de paiement internationales',
      badgeLocal: 'Local',
      badgeUnavailableNow: 'Indisponible pour le moment',
      badgeUnavailableEth: 'Indisponible en Éthiopie',
      badgeRestricted: 'Restreint',
      bankNameLabel: 'Nom de la banque :-',
      bankAccountNumberLabel: 'Numéro de compte bancaire :-',
      contactCsForAccount: 'Veuillez contacter le service client pour obtenir le numéro de compte',
      customerServiceBtn: 'Service Client',
      copyBankNameTitle: 'Copier le nom de la banque',
      bankNameCopied: (bank) => `Nom de la banque copié : ${bank}`,
      telebirrUnavailableTitle: 'Méthode indisponible',
      telebirrUnavailableBody:
        'Telebirr est temporairement indisponible pour la recharge. Veuillez choisir Commercial Bank of Ethiopia (CBE).',
      ethRestrictedAlert: 'Indisponible en Éthiopie. Utilisez les méthodes locales (CBE / Telebirr).',
      countryRestrictedAlert: (country) => `Cette méthode est réservée aux utilisateurs de ${country}.`,
      intUnavailableEthAlert:
        'Les méthodes internationales ne sont pas disponibles en Éthiopie. Utilisez CBE ou Telebirr.',
      intUnavailableBody: (bank) => `${bank} n’est pas disponible en Éthiopie. Choisissez CBE ou Telebirr.`,
      regionalUnavailableEthBody: 'Indisponible en Éthiopie. Utilisez une méthode locale.',
      regionalRestrictedBody: (country) =>
        `Cette méthode est réservée aux utilisateurs de ${country}. Sélectionnez une méthode de votre pays ou internationale.`,
      gatewayTitle: (bank) => `Passerelle ${bank}`,
      localAgentLabel: (bank) => `${bank} (Agent local)`,
      binanceDesc: 'Transférez USDT directement vers l’adresse USDT-TRC20. Vérification automatique.',
      merchantDesc: 'Paiement par facture internationale. Saisissez le montant souhaité ci-dessous.',
      usdtAddressLabel: 'Adresse USDT',
      usdtCopied: 'Adresse USDT-TRC20 copiée !',
      copyBtn: 'Copier',
      amountUsdLabel: 'Montant (USD)',
      minUsdPlaceholder: 'Min $1.28',
      minUsdNote: 'Min : $1.28 USD (250 ETB)',
      suggestionLabel: 'Suggestion',
      uploadProofLabel: 'Importer la preuve de paiement (Optionnel)',
      clickToUpload: 'Cliquez pour importer ou glissez-déposez',
      uploadProofTypes: 'PNG, JPG, JPEG (Image du reçu - Optionnel)',
      proofUploadedName: 'Proof_Uploaded.png',
      readyToSubmit: 'Prêt à envoyer',
      adminVerifyCodeLabel: 'Code de vérification Admin',
      verifyBtn: 'Vérifier',
      adminVerifyHint: 'Saisissez le code fourni par l’administrateur pour créditer votre portefeuille immédiatement.',
      closeVerifyLater: 'Fermer et vérifier plus tard',
    },

    withdraw: {
      selectBankPlaceholder: 'Choisir une banque / méthode',
      localHeader: 'Méthodes de paiement locales',
      intCryptoHeader: 'Méthodes internationales / Crypto',
      badgeComingSoon: 'Bientôt',
      badgeUnavailable: 'Indisponible',
      badgeUnavailableEth: 'Indisponible en Éthiopie',
      badgeLocal: 'Local',
      intUnavailableEthMsg: 'Cette méthode est indisponible en Éthiopie. Choisissez CBE ou Telebirr.',
      intProcessingMsg: (bank) => `Traitement du retrait international via ${bank}. Délai : 24 heures.`,
      localUnavailableEthMsg: 'Cette méthode locale est indisponible en Éthiopie. Choisissez une banque éthiopienne.',
      countryRestrictedMsg: (country) =>
        `Cette méthode est réservée aux utilisateurs de ${country}.`,
      localProcessingMsg: (bank) => `Traitement du retrait local vers votre compte ${bank}. Délai : 24 heures.`,
      ethOnlyMsg: 'Les retraits bancaires éthiopiens sont réservés aux utilisateurs en Éthiopie.',
      minAmountError: (bank, amount) => `Le montant minimum pour ${bank} est ${amount}.`,
      maxAmountError: (bank, amount) => `Le montant maximum par transaction pour ${bank} est ${amount}.`,
      minShort: (amount) => `Minimum : ${amount}`,
      singleLimitShort: (amount) => `Limite par commande : ${amount}`,
    },

    platform: {
      bannerShortcutMsg: 'Raccourci détecté — ouvrez le site dans Chrome pour télécharger l’APK officiel GOM.',
      bannerAndroidMsg: 'Téléchargez l’APK Android pour profiter de tout le système.',
      startingShort: 'Démarrage...',
      getApkBtn: 'Obtenir APK',
      modalTitleShortcut: 'Ouvrir le site dans Chrome',
      modalTitleAndroid: 'Télécharger APK Android',
      modalTitleIos: 'Installer le raccourci GOM',
      officialAndroidApp: 'App Android officielle',
      shortcutBody1: 'Vous ouvrez GOM depuis un raccourci navigateur. Impossible de télécharger l’APK ici.',
      shortcutBody2: 'Supprimez ce raccourci et ouvrez le site directement dans Chrome pour télécharger GOM.apk.',
      gateRecharge: 'Téléchargez l’APK Android pour accéder pleinement aux recharges et paiements.',
      gateWithdraw: 'Téléchargez l’APK Android pour accéder pleinement aux retraits et à la sécurité.',
      gateOrders: 'Téléchargez l’APK Android pour terminer vos commandes et gagner des récompenses.',
      gateGift: 'Téléchargez l’APK Android pour profiter pleinement des bonus cadeaux.',
      gateGeneral: 'Téléchargez l’APK Android depuis le site pour utiliser tout le système.',
      startingDownload: 'Démarrage du téléchargement...',
      downloadGomApk: 'Télécharger GOM.apk',
      closeBtn: 'Fermer',
      shortcutCardTitle: 'Raccourci navigateur détecté',
      shortcutCardBody: 'Impossible de télécharger GOM.apk depuis un raccourci. Ouvrez le site dans Chrome.',
      iosCardTitle: 'Ajouter le raccourci GOM (iPhone)',
      iosCardSub: 'Installer le raccourci sur l’écran d’accueil',
      iosStep1: '1. Touchez le bouton Partager dans Safari.',
      iosStep2: '2. Faites défiler et touchez Sur l’écran d’accueil.',
      iosStep3: '3. Touchez Ajouter pour installer GOM sur votre iPhone.',
      bannerIosMsg: 'Installez le raccourci GOM depuis Safari sur l’écran d’accueil pour un accès complet.',
      iosInstallBtn: 'Installer',
      iosGateRecharge: 'Installez le raccourci GOM depuis Safari sur l’écran d’accueil pour accéder aux recharges et paiements.',
      iosGateWithdraw: 'Installez le raccourci GOM depuis Safari sur l’écran d’accueil pour accéder aux retraits et à la sécurité.',
      iosGateOrders: 'Installez le raccourci GOM depuis Safari sur l’écran d’accueil pour terminer vos commandes.',
      iosGateInvite: 'Installez le raccourci GOM depuis Safari sur l’écran d’accueil pour accéder aux invitations et bonus.',
      iosGateGift: 'Installez le raccourci GOM depuis Safari sur l’écran d’accueil pour profiter des bonus cadeaux.',
      iosGateGeneral:
        'Les utilisateurs iPhone doivent installer le raccourci GOM depuis Safari (Sur l’écran d’accueil) et l’ouvrir depuis l’écran d’accueil pour un accès complet.',
      androidCardTitle: 'Télécharger APK Android',
      androidCardSubFallback: 'Installation directe depuis le site · GOM.apk',
      androidCardSubDirect: 'Installation directe',
      checkUpdatesTitle: 'Vérifier les mises à jour',
      checkingUpdatesTitle: 'Vérification en cours...',
      currentVersion: (ver) => `Version actuelle v${ver}`,
      chooseOneAndroidTitle: 'Choisissez une app Android',
      chooseOneAndroidBody:
        'Choisissez soit l’APK Android officiel, soit le raccourci navigateur. Une fois lié à l’un, le compte ne peut plus utiliser l’autre.',
      installShortcutBtn: 'Installer le raccourci',
      shortcutManualHint: 'Ou ouvrez le menu du navigateur (⋮) → Ajouter à l’écran d’accueil',
      lockedToApkTitle: 'Compte lié à l’APK Android',
      lockedToApkBody:
        'Ce compte est lié à l’APK Android officiel et ne peut pas être utilisé dans le raccourci navigateur. Ouvrez GOM APK.',
      lockedToShortcutTitle: 'Compte lié au raccourci navigateur',
      lockedToShortcutBody:
        'Ce compte est lié au raccourci navigateur et ne peut pas être utilisé dans l’APK Android. Ouvrez le raccourci GOM.',
      logoutBtn: 'Se déconnecter',
      androidShortcutBadge: 'App raccourci navigateur',
      androidShortcutActiveBody:
        'Votre compte utilise le raccourci navigateur. Vous ne pouvez pas télécharger ni utiliser l’APK Android avec ce compte.',
      bannerAndroidBothMsg:
        'Installez l’APK Android ou le raccourci navigateur pour un accès complet.',
      androidGateBothGeneral:
        'Pour utiliser ce service, téléchargez l’APK Android officiel GOM ou installez le raccourci depuis le menu du navigateur.',
      downloadStartedMsg:
        'Téléchargement lancé ! Touchez « Ouvrir » dans la barre du navigateur une fois terminé pour installer.',
      downloadFailedMsg:
        'Échec du téléchargement. Vérifiez votre connexion et réessayez.',
    },

    account: {
      pushNotifications: 'Notifications Push',
      pushUnavailable: 'Indisponible',
      allowPushNotifications: 'Autoriser les notifications',
      devicePasskey: 'Passkey de l’appareil',
      devicePasskeyRecovery: 'Passkey (Récupération)',
      verifyingDevice: 'Vérification de l’appareil...',
      passkeyActiveSub: 'Actif pour la récupération du mot de passe',
      passkeyInactiveSub: 'Activer pour la récupération du mot de passe',
      passkeyVerifyRequired: 'Vérification Passkey requise',
      passkeyVerifyDesc:
        'Vérifiez avec votre empreinte, Face ID, schéma ou PIN. Activez d’abord le Passkey dans l’application.',
      verifyAgainResend: 'Vérifier à nouveau et renvoyer la notification',
      verifyingPasskey: 'Vérification en cours...',
      verifyWithPasskey: 'Vérifier avec le Passkey',
      unableUpdatePasskey: 'Impossible de mettre à jour le Passkey.',
    },
  },
  sw: {
    offlineBanner: 'Hali ya Nje ya Mtandao — Data Iliyohifadhiwa Inatumika',
    homeGiftHint: 'Komboa msimbo wa zawadi au fungua Sanduku la Zawadi la leo hapo juu!',

    recharge: {
      title: 'KITUO CHA KUCHAJI',
      ethLocalHeader: 'Njia za Malipo za Ethiopia',
      regionalHeader: 'Njia za Kikanda / Nchi Nyingine',
      localHeader: 'Njia za Malipo za Humu Nchini',
      internationalHeader: 'Njia za Malipo za Kimataifa',
      badgeLocal: 'Ndani',
      badgeUnavailableNow: 'Haipatikani kwa sasa',
      badgeUnavailableEth: 'Haipatikani Ethiopia',
      badgeRestricted: 'Imedhibitiwa',
      bankNameLabel: 'Jina la benki :-',
      bankAccountNumberLabel: 'Namba ya akaunti ya benki :-',
      contactCsForAccount: 'Tafadhali wasiliana na huduma kwa wateja kupata namba ya akaunti',
      customerServiceBtn: 'Huduma kwa Wateja',
      copyBankNameTitle: 'Nakili jina la benki',
      bankNameCopied: (bank) => `Jina la benki limenakiliwa: ${bank}`,
      telebirrUnavailableTitle: 'Njia ya malipo haipatikani',
      telebirrUnavailableBody:
        'Telebirr haipatikani kwa sasa. Tafadhali chagua Commercial Bank of Ethiopia (CBE).',
      ethRestrictedAlert: 'Haipatikani Ethiopia. Ethiopia ina njia zake za ndani (CBE / Telebirr).',
      countryRestrictedAlert: (country) => `Njia hii ni kwa watumiaji wa ${country} pekee.`,
      intUnavailableEthAlert:
        'Njia za kimataifa hazipatikani Ethiopia. Tumia CBE au Telebirr.',
      intUnavailableBody: (bank) => `${bank} haipatikani Ethiopia. Chagua CBE au Telebirr.`,
      regionalUnavailableEthBody: 'Haipatikani Ethiopia. Ethiopia ina njia yake ya ndani.',
      regionalRestrictedBody: (country) =>
        `Njia hii ni kwa watumiaji wa ${country} pekee. Chagua njia ya nchi yako au kimataifa.`,
      gatewayTitle: (bank) => `Njia ya ${bank}`,
      localAgentLabel: (bank) => `${bank} (Wakala wa Ndani)`,
      binanceDesc: 'Tuma USDT moja kwa moja kwa anwani ya USDT-TRC20. Uthibitishaji ni wa kiotomatiki.',
      merchantDesc: 'Lipa kupitia ankara ya kimataifa. Weka kiasi unachotaka hapa chini.',
      usdtAddressLabel: 'Anwani ya USDT',
      usdtCopied: 'Anwani ya USDT-TRC20 imenakiliwa!',
      copyBtn: 'Nakili',
      amountUsdLabel: 'Kiasi (USD)',
      minUsdPlaceholder: 'Kiwango cha chini $1.28',
      minUsdNote: 'Chini: $1.28 USD (250 ETB)',
      suggestionLabel: 'Pendekezo',
      uploadProofLabel: 'Pakia Uthibitisho wa Malipo (Hiari)',
      clickToUpload: 'Bofya kupakia au buruta na udondoshe',
      uploadProofTypes: 'PNG, JPG, JPEG (Picha ya risiti - Hiari)',
      proofUploadedName: 'Proof_Uploaded.png',
      readyToSubmit: 'Tayari kuwasilisha',
      adminVerifyCodeLabel: 'Msimbo wa Uthibitishaji wa Admin',
      verifyBtn: 'Thibitisha',
      adminVerifyHint: 'Weka msimbo kutoka kwa msimamizi ili kuidhinisha malipo yako mara moja.',
      closeVerifyLater: 'Funga na Thibitisha Baadaye',
    },

    withdraw: {
      selectBankPlaceholder: 'Chagua Benki / Njia',
      localHeader: 'Njia za Malipo za Humu Nchini',
      intCryptoHeader: 'Njia za Kimataifa / Crypto',
      badgeComingSoon: 'Inakuja Hivi Karibuni',
      badgeUnavailable: 'Haipatikani',
      badgeUnavailableEth: 'Haipatikani Ethiopia',
      badgeLocal: 'Ndani',
      intUnavailableEthMsg: 'Njia hii haipatikani Ethiopia. Chagua CBE au Telebirr.',
      intProcessingMsg: (bank) => `Malipo ya kimataifa kupitia ${bank} yanashughulikiwa (saa 24).`,
      localUnavailableEthMsg: 'Njia hii haipatikani Ethiopia. Chagua benki ya Ethiopia.',
      countryRestrictedMsg: (country) => `Njia hii ni kwa watumiaji wa ${country} pekee.`,
      localProcessingMsg: (bank) => `Malipo kwenda akaunti yako ya ${bank} yanashughulikiwa (saa 24).`,
      ethOnlyMsg: 'Malipo ya benki za Ethiopia ni kwa watumiaji wa Ethiopia pekee.',
      minAmountError: (bank, amount) => `Kiwango cha chini cha kutoa kwa ${bank} ni ${amount}.`,
      maxAmountError: (bank, amount) => `Kiwango cha juu kwa muamala mmoja kwa ${bank} ni ${amount}.`,
      minShort: (amount) => `Chini ni ${amount}`,
      singleLimitShort: (amount) => `Kikomo cha oda moja ni ${amount}`,
    },

    platform: {
      bannerShortcutMsg: 'Njia ya mkato imegunduliwa — fungua tovuti kwenye Chrome kupakua GOM APK rasmi.',
      bannerAndroidMsg: 'Tafadhali pakua Android APK ili mfumo mzima ufanye kazi.',
      startingShort: 'Inaanza...',
      getApkBtn: 'Pata APK',
      modalTitleShortcut: 'Fungua Tovuti kwenye Chrome',
      modalTitleAndroid: 'Pakua Android APK',
      modalTitleIos: 'Sakinisha Njia ya Mkato ya GOM',
      officialAndroidApp: 'Programu Rasmi ya Android',
      shortcutBody1: 'Unatumia njia ya mkato ya kivinjari. Huwezi kupakua APK kutoka hapa.',
      shortcutBody2: 'Ondoa njia hii ya mkato kisha ufungue tovuti kwenye Chrome kupakua GOM.apk.',
      gateRecharge: 'Pakua Android APK ili kupata mfumo kamili wa kuchaji na malipo.',
      gateWithdraw: 'Pakua Android APK ili kupata mfumo kamili wa kutoa pesa na usalama.',
      gateOrders: 'Pakua Android APK ili kukamilisha oda na kupata zawadi.',
      gateGift: 'Pakua Android APK ili kupata bonasi na zawadi zote.',
      gateGeneral: 'Pakua Android APK kutoka kwenye tovuti ili mfumo mzima ufanye kazi.',
      startingDownload: 'Inaanza kupakua...',
      downloadGomApk: 'Pakua GOM.apk',
      closeBtn: 'Funga',
      shortcutCardTitle: 'Njia ya Mkato Imegunduliwa',
      shortcutCardBody: 'Huwezi kupakua GOM.apk kutoka njia ya mkato. Iondoe na ufungue kwenye Chrome.',
      iosCardTitle: 'Ongeza Njia ya Mkato GOM (iPhone)',
      iosCardSub: 'Weka njia ya mkato kwenye Skrini ya Nyumbani',
      iosStep1: '1. Gusa kitufe cha Share kwenye Safari.',
      iosStep2: '2. Sogeza chini uguse Add to Home Screen.',
      iosStep3: '3. Gusa Add kusakinisha GOM kwenye iPhone yako.',
      bannerIosMsg: 'Sakinisha njia ya mkato ya GOM kutoka Safari hadi Skrini ya Nyumbani kupata ufikiaji kamili.',
      iosInstallBtn: 'Sakinisha',
      iosGateRecharge: 'Sakinisha njia ya mkato ya GOM kutoka Safari hadi Skrini ya Nyumbani kwa kuchaji na malipo.',
      iosGateWithdraw: 'Sakinisha njia ya mkato ya GOM kutoka Safari hadi Skrini ya Nyumbani kwa kutoa pesa na usalama.',
      iosGateOrders: 'Sakinisha njia ya mkato ya GOM kutoka Safari hadi Skrini ya Nyumbani kukamilisha oda.',
      iosGateInvite: 'Sakinisha njia ya mkato ya GOM kutoka Safari hadi Skrini ya Nyumbani kwa mialiko na zawadi.',
      iosGateGift: 'Sakinisha njia ya mkato ya GOM kutoka Safari hadi Skrini ya Nyumbani kwa bonasi za zawadi.',
      iosGateGeneral:
        'Watumiaji wa iPhone lazima wasakinishe njia ya mkato ya GOM kutoka Safari (Add to Home Screen) na kuifungua kutoka Skrini ya Nyumbani kupata ufikiaji kamili.',
      androidCardTitle: 'Pakua Android APK',
      androidCardSubFallback: 'Sakinisha moja kwa moja · GOM.apk',
      androidCardSubDirect: 'Usakinishaji wa moja kwa moja',
      checkUpdatesTitle: 'Kagua Masasisho',
      checkingUpdatesTitle: 'Inakagua masasisho...',
      currentVersion: (ver) => `Toleo la sasa v${ver}`,
      chooseOneAndroidTitle: 'Chagua Programu Moja ya Android',
      chooseOneAndroidBody:
        'Chagua Android APK rasmi AU njia ya mkato ya kivinjari. Akaunti ikishaunganishwa na moja, haiwezi kutumia nyingine.',
      installShortcutBtn: 'Sakinisha Njia ya Mkato',
      shortcutManualHint: 'Au gusa menyu ya kivinjari (⋮) → Add to Home screen',
      lockedToApkTitle: 'Akaunti Imefungwa kwa Android APK',
      lockedToApkBody:
        'Akaunti hii imeunganishwa na Android APK rasmi na haiwezi kutumika kwenye njia ya mkato. Fungua GOM APK.',
      lockedToShortcutTitle: 'Akaunti Imefungwa kwa Njia ya Mkato',
      lockedToShortcutBody:
        'Akaunti hii imeunganishwa na njia ya mkato ya kivinjari na haiwezi kutumika kwenye Android APK. Fungua njia ya mkato ya GOM.',
      logoutBtn: 'Toka',
      androidShortcutBadge: 'Programu ya Njia ya Mkato',
      androidShortcutActiveBody:
        'Akaunti yako inatumia njia ya mkato. Huwezi kupakua au kutumia Android APK na akaunti hii.',
      bannerAndroidBothMsg:
        'Sakinisha Android APK au njia ya mkato ya kivinjari kupata huduma kamili.',
      androidGateBothGeneral:
        'Ili kutumia huduma hii, pakua GOM Android APK rasmi au sakinisha njia ya mkato kutoka menyu ya kivinjari.',
      downloadStartedMsg:
        'Upakuaji umeanza! Gusa "Fungua" kwenye upau wa kivinjari ikikamilika ili kusakinisha mara moja.',
      downloadFailedMsg:
        'Upakuaji umeshindwa. Tafadhali kagua mtandao wako kisha ujaribu tena.',
    },

    account: {
      pushNotifications: 'Arifa za Push',
      pushUnavailable: 'Haipatikani',
      allowPushNotifications: 'Ruhusu Arifa',
      devicePasskey: 'Passkey ya Kifaa',
      devicePasskeyRecovery: 'Passkey (Urejeshaji)',
      verifyingDevice: 'Inathibitisha kifaa...',
      passkeyActiveSub: 'Inafanya kazi kwa kurejesha nenosiri',
      passkeyInactiveSub: 'Washa kwa kurejesha nenosiri',
      passkeyVerifyRequired: 'Uthibitisho wa Passkey Unahitajika',
      passkeyVerifyDesc: 'Thibitisha kwa alama ya vidole, Face ID, mchoro, au PIN.',
      verifyAgainResend: 'Thibitisha Tena na Tuma Arifa',
      verifyingPasskey: 'Inathibitisha Passkey...',
      verifyWithPasskey: 'Thibitisha kwa Passkey ya Kifaa',
      unableUpdatePasskey: 'Imeshindwa kusasisha Passkey.',
    },
  },
  so: {
    offlineBanner: 'Qaabka Offline — Xogta Kaydsan ayaa Shaqaynaysa',
    homeGiftHint: 'Fur koodh hadiyadeed ama fur Sanduuqa Hadiyadda ee maanta kore!',

    recharge: {
      title: 'XARUNTA LACAG SHUBISTA',
      ethLocalHeader: 'Hababka Lacag Bixinta ee Itoobiya',
      regionalHeader: 'Hababka Gobolka / Waddamada Kale',
      localHeader: 'Hababka Lacag Bixinta ee Deegaanka',
      internationalHeader: 'Hababka Lacag Bixinta ee Caalamiga ah',
      badgeLocal: 'Deegaan',
      badgeUnavailableNow: 'Hadda lama heli karo',
      badgeUnavailableEth: 'Itoobiya kama shaqeeyo',
      badgeRestricted: 'Xaddidan',
      bankNameLabel: 'Magaca bangiga :-',
      bankAccountNumberLabel: 'Lambarka xisaabta bangiga :-',
      contactCsForAccount: 'Fadlan la xiriir adeegga macaamiisha si aad u hesho lambarka koontada',
      customerServiceBtn: 'Adeegga Macaamiisha',
      copyBankNameTitle: 'Koobi magaca bangiga',
      bankNameCopied: (bank) => `Magaca bangiga waa la koobiyeeyay: ${bank}`,
      telebirrUnavailableTitle: 'Habkan hadda lama heli karo',
      telebirrUnavailableBody: 'Telebirr hadda ma shaqaynayo. Fadlan dooro Commercial Bank of Ethiopia (CBE).',
      ethRestrictedAlert: 'Itoobiya kama shaqeeyo. Isticmaal CBE ama Telebirr.',
      countryRestrictedAlert: (country) => `Habkan waxaa loogu talagalay isticmaalayaasha ${country} oo keliya.`,
      intUnavailableEthAlert: 'Hababka caalamiga ah Itoobiya kama shaqeeyaan. Isticmaal CBE ama Telebirr.',
      intUnavailableBody: (bank) => `${bank} Itoobiya kama shaqeeyo. Fadlan dooro CBE ama Telebirr.`,
      regionalUnavailableEthBody: 'Itoobiya kama shaqeeyo. Itoobiya waxay leedahay habkeeda deegaanka.',
      regionalRestrictedBody: (country) => `Habkan waxaa loogu talagalay ${country} oo keliya.`,
      gatewayTitle: (bank) => `Albaabka ${bank}`,
      localAgentLabel: (bank) => `${bank} (Wakiil Deegaan)`,
      binanceDesc: 'U dir USDT toos cinwaanka USDT-TRC20. Xaqiijintu waa otomaatig.',
      merchantDesc: 'Ku bixi qaansheegad caalami ah. Geli qadarka hoose.',
      usdtAddressLabel: 'Cinwaanka USDT',
      usdtCopied: 'Cinwaanka USDT-TRC20 waa la koobiyeeyay!',
      copyBtn: 'Koobi',
      amountUsdLabel: 'Qadarka (USD)',
      minUsdPlaceholder: 'Ugu yaraan $1.28',
      minUsdNote: 'Ugu yaraan: $1.28 USD (250 ETB)',
      suggestionLabel: 'Talo',
      uploadProofLabel: 'Soo Geli Caddaynta Lacag Bixinta (Ikhtiyaari)',
      clickToUpload: 'Taabo si aad u soo geliso ama jiid oo ku rid',
      uploadProofTypes: 'PNG, JPG, JPEG (Sawirka rasiidhka - Ikhtiyaari)',
      proofUploadedName: 'Proof_Uploaded.png',
      readyToSubmit: 'Diyaar u ah gudbinta',
      adminVerifyCodeLabel: 'Koodhka Xaqiijinta Admin',
      verifyBtn: 'Xaqiiji',
      adminVerifyHint: 'Geli koodhka aad ka heshay maamulka si lacagtaada isla markiiba loo ansixiyo.',
      closeVerifyLater: 'Xir oo Hadhow Xaqiiji',
    },

    withdraw: {
      selectBankPlaceholder: 'Dooro Bangi / Hab',
      localHeader: 'Hababka Deegaanka',
      intCryptoHeader: 'Caalami / Crypto',
      badgeComingSoon: 'Dhawaan',
      badgeUnavailable: 'Lama heli karo',
      badgeUnavailableEth: 'Itoobiya kama shaqeeyo',
      badgeLocal: 'Deegaan',
      intUnavailableEthMsg: 'Habkan Itoobiya kama shaqeeyo. Dooro CBE ama Telebirr.',
      intProcessingMsg: (bank) => `Lacag bixinta caalamiga ah ee ${bank} waa socotaa (24 saac).`,
      localUnavailableEthMsg: 'Habkan Itoobiya kama shaqeeyo. Dooro bangi Itoobiya ah.',
      countryRestrictedMsg: (country) => `Habkan waxaa loogu talagalay ${country} oo keliya.`,
      localProcessingMsg: (bank) => `Lacag bixinta koontadaada ${bank} waa socotaa (24 saac).`,
      ethOnlyMsg: 'Bangiyada Itoobiya waxay u shaqeeyaan isticmaalayaasha Itoobiya oo keliya.',
      minAmountError: (bank, amount) => `Ugu yaraan ${bank} waa ${amount}.`,
      maxAmountError: (bank, amount) => `Ugu badnaan hal mar ${bank} waa ${amount}.`,
      minShort: (amount) => `Ugu yaraan ${amount}`,
      singleLimitShort: (amount) => `Xadka hal dalab waa ${amount}`,
    },

    platform: {
      bannerShortcutMsg: 'Shortcut browser ah ayaa la ogaaday — ku fur Chrome si aad u soo dejiso GOM APK.',
      bannerAndroidMsg: 'Fadlan soo deji Android APK si nidaamka oo dhan u shaqeeyo.',
      startingShort: 'Bilaabanaya...',
      getApkBtn: 'Hel APK',
      modalTitleShortcut: 'Ka fur shabakadda Chrome',
      modalTitleAndroid: 'Soo Deji Android APK',
      modalTitleIos: 'Ku rakib shortcut-ka GOM',
      officialAndroidApp: 'App-ka Rasmiga ah ee Android',
      shortcutBody1: 'Waxaad GOM ka fureysaa shortcut browser ah. APK lagama soo dejin karo halkan.',
      shortcutBody2: 'Tirtir shortcut-kan oo shabakadda ka fur Chrome si aad u soo dejiso GOM.apk.',
      gateRecharge: 'Soo deji Android APK si aad si buuxda u isticmaasho lacag shubista.',
      gateWithdraw: 'Soo deji Android APK si aad si buuxda u isticmaasho lacag bixinta iyo amniga.',
      gateOrders: 'Soo deji Android APK si aad u dhammayso dalabyada.',
      gateGift: 'Soo deji Android APK si aad u hesho dhammaan abaalmarinta.',
      gateGeneral: 'Ka soo deji Android APK shabakadda si nidaamku si buuxda u shaqeeyo.',
      startingDownload: 'Waxaa bilaabanaya soo dejinta...',
      downloadGomApk: 'Soo Deji GOM.apk',
      closeBtn: 'Xir',
      shortcutCardTitle: 'Shortcut Browser La Ogaaday',
      shortcutCardBody: 'GOM.apk lagama soo dejin karo shortcut. Tirtir oo ku fur Chrome.',
      iosCardTitle: 'Ku dar Shortcut-ka GOM (iPhone)',
      iosCardSub: 'Ku rakib shaashadda guriga',
      iosStep1: '1. Taabo badhanka Share ee Safari.',
      iosStep2: '2. Hoos u soco oo taabo Add to Home Screen.',
      iosStep3: '3. Taabo Add si aad GOM ugu rakibto iPhone.',
      bannerIosMsg: 'Ku rakib shortcut-ka GOM adigoo ka soo qaadaya Safari si aad u hesho marin buuxa.',
      iosInstallBtn: 'Ku rakib',
      iosGateRecharge: 'Ku rakib shortcut-ka GOM shaashadda guriga si aad u isticmaasho lacag shubista.',
      iosGateWithdraw: 'Ku rakib shortcut-ka GOM shaashadda guriga si aad u isticmaasho lacag bixinta iyo amniga.',
      iosGateOrders: 'Ku rakib shortcut-ka GOM shaashadda guriga si aad u dhammayso dalabyada.',
      iosGateInvite: 'Ku rakib shortcut-ka GOM shaashadda guriga si aad u hesho martiqaadyada iyo abaalmarinta.',
      iosGateGift: 'Ku rakib shortcut-ka GOM shaashadda guriga si aad u hesho bonasyada hadiyadda.',
      iosGateGeneral:
        'Isticmaalayaasha iPhone waa inay ku rakibaan shortcut-ka GOM Safari (Add to Home Screen) oo ka furaan shaashadda guriga si ay u helaan marin buuxa.',
      androidCardTitle: 'Soo Deji Android APK',
      androidCardSubFallback: 'Toos uga soo deji shabakadda · GOM.apk',
      androidCardSubDirect: 'Rakibid toos ah',
      checkUpdatesTitle: 'Hubi Cusboonaysiinta',
      checkingUpdatesTitle: 'Waa la hubinayaa...',
      currentVersion: (ver) => `Nooca hadda v${ver}`,
      chooseOneAndroidTitle: 'Dooro Hal App oo Android ah',
      chooseOneAndroidBody:
        'Dooro Android APK rasmiga ah AMA shortcut-ka browser-ka. Marka akoonkaagu ku xirmo mid, kan kale ma isticmaali karo.',
      installShortcutBtn: 'Ku rakib Shortcut-ka',
      shortcutManualHint: 'Ama taabo menu-ga browser-ka (⋮) → Add to Home screen',
      lockedToApkTitle: 'Akoonku Wuxuu Ku Xiran Yahay Android APK',
      lockedToApkBody:
        'Akoonkani wuxuu ku xiran yahay Android APK rasmiga ah oo lagama isticmaali karo shortcut-ka. Fur GOM APK.',
      lockedToShortcutTitle: 'Akoonku Wuxuu Ku Xiran Yahay Shortcut',
      lockedToShortcutBody:
        'Akoonkani wuxuu ku xiran yahay shortcut-ka oo lagama isticmaali karo Android APK. Fur shortcut-ka GOM.',
      logoutBtn: 'Ka bax',
      androidShortcutBadge: 'App-ka Shortcut-ka',
      androidShortcutActiveBody:
        'Akoonkaagu wuxuu isticmaalaa shortcut-ka. Kuma soo dejin kartid kuna isticmaali kartid Android APK.',
      bannerAndroidBothMsg:
        'Ku rakib Android APK ama shortcut-ka browser-ka si aad u hesho adeeg buuxa.',
      androidGateBothGeneral:
        'Si aad u isticmaasho adeeggan, soo deji GOM Android APK ama ku rakib shortcut-ka menu-ga browser-ka.',
      downloadStartedMsg:
        'Soo dejintu way bilaabatay! Taabo "Fur" marka ay dhammaato si aad isla markiiba ugu rakibto.',
      downloadFailedMsg:
        'Soo dejintu way fashilantay. Hubi internet-kaaga oo mar kale isku day.',
    },

    account: {
      pushNotifications: 'Ogeysiisyada Push',
      pushUnavailable: 'Lama heli karo',
      allowPushNotifications: 'Oggolow Ogeysiisyada',
      devicePasskey: 'Passkey-ga Qalabka',
      devicePasskeyRecovery: 'Passkey (Soo Celin)',
      verifyingDevice: 'Waa la xaqiijinayaa...',
      passkeyActiveSub: 'Wuxuu u shaqaynayaa soo celinta erayga sirta ah',
      passkeyInactiveSub: 'Daar si aad erayga sirta ah u soo celiso',
      passkeyVerifyRequired: 'Waxaa Loo Baahan Yahay Passkey',
      passkeyVerifyDesc: 'Ku xaqiiji farahaaga, Face ID, qaab, ama PIN.',
      verifyAgainResend: 'Mar Kale Xaqiiji & Dib u Dir',
      verifyingPasskey: 'Waa la xaqiijinayaa...',
      verifyWithPasskey: 'Ku Xaqiiji Passkey-ga Qalabka',
      unableUpdatePasskey: 'Lama cusboonaysiin karin Passkey-ga.',
    },
  },
  pt: {
    offlineBanner: 'Modo Offline — Dados em Cache Ativos',
    homeGiftHint: 'Resgate um código de presente ou abra a Caixa Misteriosa de hoje acima!',

    recharge: {
      title: 'CENTRO DE RECARGA',
      ethLocalHeader: 'Métodos Locais da Etiópia',
      regionalHeader: 'Métodos Regionais / Outros Países',
      localHeader: 'Métodos de Pagamento Locais',
      internationalHeader: 'Métodos de Pagamento Internacionais',
      badgeLocal: 'Local',
      badgeUnavailableNow: 'Indisponível no momento',
      badgeUnavailableEth: 'Indisponível para a Etiópia',
      badgeRestricted: 'Restrito',
      bankNameLabel: 'Nome do banco :-',
      bankAccountNumberLabel: 'Número da conta bancária :-',
      contactCsForAccount: 'Entre em contato com o atendimento ao cliente para obter o número da conta',
      customerServiceBtn: 'Atendimento',
      copyBankNameTitle: 'Copiar nome do banco',
      bankNameCopied: (bank) => `Nome do banco copiado: ${bank}`,
      telebirrUnavailableTitle: 'Método indisponível',
      telebirrUnavailableBody:
        'O Telebirr está indisponível no momento para recarga. Selecione Commercial Bank of Ethiopia (CBE).',
      ethRestrictedAlert: 'Indisponível para a Etiópia. Use métodos locais (CBE / Telebirr).',
      countryRestrictedAlert: (country) => `Este método é restrito a usuários em ${country}.`,
      intUnavailableEthAlert: 'Métodos internacionais indisponíveis na Etiópia. Use CBE ou Telebirr.',
      intUnavailableBody: (bank) => `${bank} não está disponível na Etiópia. Selecione CBE ou Telebirr.`,
      regionalUnavailableEthBody: 'Indisponível para a Etiópia. A Etiópia tem método local próprio.',
      regionalRestrictedBody: (country) =>
        `Este método local é restrito a usuários em ${country}. Selecione o do seu país ou um internacional.`,
      gatewayTitle: (bank) => `Gateway ${bank}`,
      localAgentLabel: (bank) => `${bank} (Agente Local)`,
      binanceDesc: 'Transfira USDT diretamente para a carteira USDT-TRC20. Verificação automática.',
      merchantDesc: 'Processe via fatura internacional. Digite o valor desejado abaixo.',
      usdtAddressLabel: 'Endereço USDT',
      usdtCopied: 'Endereço USDT-TRC20 copiado!',
      copyBtn: 'Copiar',
      amountUsdLabel: 'Valor (USD)',
      minUsdPlaceholder: 'Mín $1.28',
      minUsdNote: 'Mín: $1.28 USD (250 ETB)',
      suggestionLabel: 'Sugestão',
      uploadProofLabel: 'Enviar Comprovante / Captura (Opcional)',
      clickToUpload: 'Clique para enviar ou arraste e solte',
      uploadProofTypes: 'PNG, JPG, JPEG (Imagem do recibo - Opcional)',
      proofUploadedName: 'Proof_Uploaded.png',
      readyToSubmit: 'Pronto para enviar',
      adminVerifyCodeLabel: 'Código de Verificação do Admin',
      verifyBtn: 'Verificar',
      adminVerifyHint: 'Insira o código obtido com o administrador para aprovar e creditar na hora.',
      closeVerifyLater: 'Fechar e Verificar Depois',
    },

    withdraw: {
      selectBankPlaceholder: 'Selecionar Banco / Método',
      localHeader: 'Métodos de Pagamento Locais',
      intCryptoHeader: 'Métodos Internacionais / Cripto',
      badgeComingSoon: 'Em Breve',
      badgeUnavailable: 'Indisponível',
      badgeUnavailableEth: 'Indisponível para a Etiópia',
      badgeLocal: 'Local',
      intUnavailableEthMsg: 'Este método não está disponível na Etiópia. Selecione CBE ou Telebirr.',
      intProcessingMsg: (bank) => `Processando saque internacional via ${bank}. Prazo: 24 horas.`,
      localUnavailableEthMsg: 'Este método local não está disponível na Etiópia. Selecione um banco etíope.',
      countryRestrictedMsg: (country) => `Este método é restrito a usuários em ${country}.`,
      localProcessingMsg: (bank) => `Processando saque local para sua conta ${bank}. Prazo: 24 horas.`,
      ethOnlyMsg: 'Saques para bancos etíopes são apenas para usuários da Etiópia.',
      minAmountError: (bank, amount) => `O valor mínimo de saque para ${bank} é ${amount}.`,
      maxAmountError: (bank, amount) => `O valor máximo por transação para ${bank} é ${amount}.`,
      minShort: (amount) => `Mínimo: ${amount}`,
      singleLimitShort: (amount) => `Limite por pedido: ${amount}`,
    },

    platform: {
      bannerShortcutMsg: 'Atalho detectado — abra o site no Chrome para baixar o APK oficial do GOM.',
      bannerAndroidMsg: 'Baixe o APK Android para o sistema funcionar completamente.',
      startingShort: 'Iniciando...',
      getApkBtn: 'Baixar APK',
      modalTitleShortcut: 'Abrir Site no Chrome',
      modalTitleAndroid: 'Baixar APK Android',
      modalTitleIos: 'Instalar Atalho GOM',
      officialAndroidApp: 'App Oficial Android',
      shortcutBody1: 'Você abriu o GOM por um atalho do navegador. Não é possível baixar o APK aqui.',
      shortcutBody2: 'Remova este atalho e abra o site no Chrome para baixar o GOM.apk oficial.',
      gateRecharge: 'Baixe o APK Android para acesso completo a recargas e pagamentos.',
      gateWithdraw: 'Baixe o APK Android para acesso completo a saques e segurança.',
      gateOrders: 'Baixe o APK Android para concluir pedidos e ganhar recompensas.',
      gateGift: 'Baixe o APK Android para acesso completo aos bônus de presente.',
      gateGeneral: 'Baixe o APK Android no site para o sistema funcionar completamente.',
      startingDownload: 'Iniciando download...',
      downloadGomApk: 'Baixar GOM.apk',
      closeBtn: 'Fechar',
      shortcutCardTitle: 'Atalho Detectado',
      shortcutCardBody: 'Não é possível baixar GOM.apk de um atalho. Remova-o e abra o site no Chrome.',
      iosCardTitle: 'Adicionar Atalho GOM (iPhone)',
      iosCardSub: 'Instalar atalho na Tela de Início',
      iosStep1: '1. Toque no botão Compartilhar no Safari.',
      iosStep2: '2. Role e toque em Adicionar à Tela de Início.',
      iosStep3: '3. Toque em Adicionar para instalar o GOM no iPhone.',
      bannerIosMsg: 'Instale o atalho do GOM pelo Safari na Tela de Início para ter acesso completo.',
      iosInstallBtn: 'Instalar',
      iosGateRecharge: 'Instale o atalho do GOM pelo Safari na Tela de Início para acessar recargas e pagamentos.',
      iosGateWithdraw: 'Instale o atalho do GOM pelo Safari na Tela de Início para acessar saques e segurança.',
      iosGateOrders: 'Instale o atalho do GOM pelo Safari na Tela de Início para concluir pedidos e ganhar recompensas.',
      iosGateInvite: 'Instale o atalho do GOM pelo Safari na Tela de Início para acessar convites e bônus.',
      iosGateGift: 'Instale o atalho do GOM pelo Safari na Tela de Início para acessar os bônus de presente.',
      iosGateGeneral:
        'Usuários de iPhone devem instalar o atalho do GOM pelo Safari (Adicionar à Tela de Início) e abri-lo pela Tela de Início para acesso completo.',
      androidCardTitle: 'Baixar APK Android',
      androidCardSubFallback: 'Instalação direta do site · GOM.apk',
      androidCardSubDirect: 'Instalação direta',
      checkUpdatesTitle: 'Verificar Atualizações',
      checkingUpdatesTitle: 'Verificando atualizações...',
      currentVersion: (ver) => `Versão atual v${ver}`,
      chooseOneAndroidTitle: 'Escolha um App Android',
      chooseOneAndroidBody:
        'Escolha o APK oficial do Android OU o atalho do navegador. Depois que sua conta for vinculada a um, não poderá usar o outro.',
      installShortcutBtn: 'Instalar Atalho',
      shortcutManualHint: 'Ou toque no menu do navegador (⋮) → Adicionar à tela inicial',
      lockedToApkTitle: 'Conta Vinculada ao APK Android',
      lockedToApkBody:
        'Esta conta está vinculada ao APK oficial do Android e não pode ser usada no atalho do navegador. Abra o GOM APK.',
      lockedToShortcutTitle: 'Conta Vinculada ao Atalho',
      lockedToShortcutBody:
        'Esta conta está vinculada ao atalho do navegador e não pode ser usada no APK Android. Abra o atalho do GOM.',
      logoutBtn: 'Sair',
      androidShortcutBadge: 'App de Atalho',
      androidShortcutActiveBody:
        'Sua conta usa o atalho do navegador. Você não pode baixar ou usar o APK Android com esta conta.',
      bannerAndroidBothMsg:
        'Instale o APK Android ou o atalho do navegador para acesso completo.',
      androidGateBothGeneral:
        'Para usar este serviço, baixe o APK Android oficial do GOM ou instale o atalho pelo menu do navegador.',
      downloadStartedMsg:
        'Download iniciado! Toque em "Abrir" na barra do navegador quando terminar para instalar.',
      downloadFailedMsg:
        'Falha no download. Verifique sua conexão e tente novamente.',
    },

    account: {
      pushNotifications: 'Notificações Push',
      pushUnavailable: 'Indisponível',
      allowPushNotifications: 'Permitir Notificações',
      devicePasskey: 'Passkey do Dispositivo',
      devicePasskeyRecovery: 'Passkey (Recuperação)',
      verifyingDevice: 'Verificando dispositivo...',
      passkeyActiveSub: 'Ativo para recuperação de senha',
      passkeyInactiveSub: 'Ativar para recuperação de senha',
      passkeyVerifyRequired: 'Verificação por Passkey Necessária',
      passkeyVerifyDesc: 'Verifique com digital, Face ID, padrão ou PIN.',
      verifyAgainResend: 'Verificar Novamente e Reenviar',
      verifyingPasskey: 'Verificando Passkey...',
      verifyWithPasskey: 'Verificar com Passkey do Dispositivo',
      unableUpdatePasskey: 'Não foi possível atualizar o Passkey.',
    },
  },
};

export function getUiTranslations(language: Language | undefined): UiTranslationPack {
  return (language && UI_TRANSLATIONS[language]) || UI_TRANSLATIONS.en;
}
