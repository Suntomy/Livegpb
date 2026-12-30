/* ============================================================
   GLOBAL PILGRIM BANK — LIVE PLATFORM ENGINE
   SIMULATION ONLY. No real funds, no real interbank connectivity.
   All state is persisted in localStorage on this device.
   ============================================================ */

const STORE_KEY = 'gpb_live_state_v3';

const BANKS = [
  { code: '920', name: 'Global Pilgrim Bank' },
  { code: '998', name: 'Global Pilgrim Market' },
  { code: '997', name: 'Global Pilgrim Trade' },

  // NIGERIAN COMMERCIAL BANKS
  { code: '044', name: 'Access Bank' },
  { code: '058', name: 'GTBank' },
  { code: '011', name: 'First Bank' },
  { code: '033', name: 'UBA' },
  { code: '057', name: 'Zenith Bank' },
  { code: '070', name: 'Fidelity Bank' },
  { code: '035', name: 'Wema Bank' },
  { code: '214', name: 'FCMB' },
  { code: '232', name: 'Sterling Bank' },
  { code: '076', name: 'Polaris Bank' },
  { code: '221', name: 'Stanbic IBTC' },

  // NIGERIAN MICROFINANCE AND DIGITAL BANKS
  { code: '100', name: 'Moniepoint MFB' },
  { code: '955', name: 'OPay Digital' },
  { code: '996', name: 'PalmPay' },
  { code: '505', name: 'Kuda MFB' },

  // CENTRAL BANKS
  { code: 'CB001', name: 'Central Bank of Nigeria' },
  { code: 'CB002', name: 'Federal Reserve System - USA' },
  { code: 'CB003', name: 'Bank of England' },
  { code: 'CB004', name: 'European Central Bank' },
  { code: 'CB005', name: 'People’s Bank of China' },
  { code: 'CB006', name: 'Reserve Bank of India' },
  { code: 'CB007', name: 'Bank of Japan' },
  { code: 'CB008', name: 'South African Reserve Bank' },
  { code: 'CB009', name: 'Bank of Ghana' },
  { code: 'CB010', name: 'Central Bank of Kenya' },

  // INTERNATIONAL COMMERCIAL BANKS
  { code: 'INT001', name: 'HSBC' },
  { code: 'INT002', name: 'Barclays Bank' },
  { code: 'INT003', name: 'Citibank' },
  { code: 'INT004', name: 'JPMorgan Chase' },
  { code: 'INT005', name: 'Deutsche Bank' },
  { code: 'INT006', name: 'Standard Chartered Bank' },
  { code: 'INT007', name: 'BNP Paribas' },
  { code: 'INT008', name: 'Santander Bank' },
  { code: 'INT009', name: 'UBS' },
  { code: 'INT010', name: 'Bank of America' }
];

const RATES = {
  NGN: { n: 'Nigerian Naira', r: 1, flag: '🇳🇬' },

  // AFRICA
  GHS: { n: 'Ghanaian Cedi', r: 104, flag: '🇬🇭' },
  ZAR: { n: 'South African Rand', r: 84.5, flag: '🇿🇦' },
  KES: { n: 'Kenyan Shilling', r: 12, flag: '🇰🇪' },
  XAF: { n: 'Central African CFA Franc', r: 2.54, flag: '🇨🇲' },
  XOF: { n: 'West African CFA Franc', r: 2.54, flag: '🇸🇳' },
  EGP: { n: 'Egyptian Pound', r: 32, flag: '🇪🇬' },
  MAD: { n: 'Moroccan Dirham', r: 155, flag: '🇲🇦' },
  TZS: { n: 'Tanzanian Shilling', r: 0.6, flag: '🇹🇿' },
  UGX: { n: 'Ugandan Shilling', r: 0.4, flag: '🇺🇬' },
  RWF: { n: 'Rwandan Franc', r: 1.2, flag: '🇷🇼' },
  ETB: { n: 'Ethiopian Birr', r: 11, flag: '🇪🇹' },
  DZD: { n: 'Algerian Dinar', r: 11.5, flag: '🇩🇿' },
  TND: { n: 'Tunisian Dinar', r: 500, flag: '🇹🇳' },
  BWP: { n: 'Botswana Pula', r: 110, flag: '🇧🇼' },
  ZMW: { n: 'Zambian Kwacha', r: 58, flag: '🇿🇲' },
  MWK: { n: 'Malawian Kwacha', r: 0.9, flag: '🇲🇼' },
  MUR: { n: 'Mauritian Rupee', r: 34, flag: '🇲🇺' },
  SCR: { n: 'Seychellois Rupee', r: 110, flag: '🇸🇨' },
  AOA: { n: 'Angolan Kwanza', r: 1.8, flag: '🇦🇴' },

  // NORTH AMERICA
  USD: { n: 'US Dollar', r: 1540, flag: '🇺🇸' },
  CAD: { n: 'Canadian Dollar', r: 1128, flag: '🇨🇦' },
  MXN: { n: 'Mexican Peso', r: 85, flag: '🇲🇽' },
  GTQ: { n: 'Guatemalan Quetzal', r: 200, flag: '🇬🇹' },
  CRC: { n: 'Costa Rican Colon', r: 3, flag: '🇨🇷' },
  DOP: { n: 'Dominican Peso', r: 26, flag: '🇩🇴' },
  JMD: { n: 'Jamaican Dollar', r: 9.8, flag: '🇯🇲' },

  // SOUTH AMERICA
  BRL: { n: 'Brazilian Real', r: 280, flag: '🇧🇷' },
  ARS: { n: 'Argentine Peso', r: 1.1, flag: '🇦🇷' },
  CLP: { n: 'Chilean Peso', r: 1.6, flag: '🇨🇱' },
  COP: { n: 'Colombian Peso', r: 0.38, flag: '🇨🇴' },
  PEN: { n: 'Peruvian Sol', r: 420, flag: '🇵🇪' },
  UYU: { n: 'Uruguayan Peso', r: 39, flag: '🇺🇾' },

  // EUROPE
  EUR: { n: 'Euro', r: 1668, flag: '🇪🇺' },
  GBP: { n: 'Pound Sterling', r: 1955, flag: '🇬🇧' },
  CHF: { n: 'Swiss Franc', r: 1770, flag: '🇨🇭' },
  RUB: { n: 'Russian Ruble', r: 17.2, flag: '🇷🇺' },
  UAH: { n: 'Ukrainian Hryvnia', r: 37.4, flag: '🇺🇦' },
  PLN: { n: 'Polish Zloty', r: 390, flag: '🇵🇱' },
  SEK: { n: 'Swedish Krona', r: 145, flag: '🇸🇪' },
  NOK: { n: 'Norwegian Krone', r: 140, flag: '🇳🇴' },
  DKK: { n: 'Danish Krone', r: 223, flag: '🇩🇰' },
  CZK: { n: 'Czech Koruna', r: 67, flag: '🇨🇿' },
  HUF: { n: 'Hungarian Forint', r: 4.2, flag: '🇭🇺' },
  RON: { n: 'Romanian Leu', r: 335, flag: '🇷🇴' },
  BGN: { n: 'Bulgarian Lev', r: 852, flag: '🇧🇬' },
  TRY: { n: 'Turkish Lira', r: 35, flag: '🇹🇷' },
  ISK: { n: 'Icelandic Krona', r: 11, flag: '🇮🇸' },

  // ASIA
  CNY: { n: 'Chinese Yuan', r: 213, flag: '🇨🇳' },
  JPY: { n: 'Japanese Yen', r: 10.5, flag: '🇯🇵' },
  INR: { n: 'Indian Rupee', r: 18.2, flag: '🇮🇳' },
  KRW: { n: 'South Korean Won', r: 1.1, flag: '🇰🇷' },
  HKD: { n: 'Hong Kong Dollar', r: 197, flag: '🇭🇰' },
  SGD: { n: 'Singapore Dollar', r: 1160, flag: '🇸🇬' },
  MYR: { n: 'Malaysian Ringgit', r: 350, flag: '🇲🇾' },
  IDR: { n: 'Indonesian Rupiah', r: 0.1, flag: '🇮🇩' },
  THB: { n: 'Thai Baht', r: 46, flag: '🇹🇭' },
  PHP: { n: 'Philippine Peso', r: 27, flag: '🇵🇭' },
  PKR: { n: 'Pakistani Rupee', r: 5.5, flag: '🇵🇰' },
  BDT: { n: 'Bangladeshi Taka', r: 12.5, flag: '🇧🇩' },
  NPR: { n: 'Nepalese Rupee', r: 13.5, flag: '🇳🇵' },
  VND: { n: 'Vietnamese Dong', r: 0.062, flag: '🇻🇳' },

  // MIDDLE EAST
  AED: { n: 'UAE Dirham', r: 419, flag: '🇦🇪' },
  SAR: { n: 'Saudi Riyal', r: 411, flag: '🇸🇦' },
  QAR: { n: 'Qatari Riyal', r: 423, flag: '🇶🇦' },
  KWD: { n: 'Kuwaiti Dinar', r: 5000, flag: '🇰🇼' },
  BHD: { n: 'Bahraini Dinar', r: 4085, flag: '🇧🇭' },
  OMR: { n: 'Omani Rial', r: 4000, flag: '🇴🇲' },
  ILS: { n: 'Israeli New Shekel', r: 420, flag: '🇮🇱' },
  JOD: { n: 'Jordanian Dinar', r: 2170, flag: '🇯🇴' },

  // OCEANIA
  AUD: { n: 'Australian Dollar', r: 1012, flag: '🇦🇺' },
  NZD: { n: 'New Zealand Dollar', r: 920, flag: '🇳🇿' },
  FJD: { n: 'Fijian Dollar', r: 680, flag: '🇫🇯' },
  PGK: { n: 'Papua New Guinean Kina', r: 380, flag: '🇵🇬' }
};

const CRYPTOS = [
  { sym: 'BTC', n: 'Bitcoin', net: 'Bitcoin', price: 96500000 },
  { sym: 'ETH', n: 'Ethereum', net: 'ERC-20', price: 5100000 },
  { sym: 'USDT', n: 'Tether', net: 'TRC-20', price: 1540 },
  {
    sym: 'PGC',
    n: 'Pilgrim Coin',
    net: 'PGC Network',
    price: 1000,
    issuer: 'Global Pilgrim',
    owner: 'OLAWALE ABDUL-GANIYU ADESHINA',
    restricted: true
  },
  { sym: 'BNB', n: 'BNB', net: 'BEP-20', price: 940000 },
  { sym: 'HTX', n: 'Hotcoin', net: 'HTX Chain', price: 12.4 }
];

const PGC_POLICY = Object.freeze({
  symbol: 'PGC',
  network: 'PGC Network',
  issuer: 'GLOBAL PILGRIM',
  owner: 'OLAWALE ABDUL-GANIYU ADESHINA',
  walletPrefix: 'PILGRIM-',
  requireOwnerAuthorization: true,
  requireAdminApproval: true,
  requireCustomerPurchaseName: true,
  requireVerifiedPayment: true,
  requirePurchaseReference: true,
  allowUnapprovedTransfer: false,
  allowUnapprovedExchange: false,
  allowUnapprovedWithdrawal: false
});

// Verify Pilgrim wallet address
function isPilgrimWallet(address) {
  return typeof address === 'string' &&
    address.trim().toUpperCase().startsWith(PGC_POLICY.walletPrefix);
}

// Verify PGC ownership
function validatePGCOwnership(coin) {
  if (!coin || (coin.sym !== 'PGC' && coin.coin !== 'PGC')) {
    return { valid: true, message: 'Not a PGC transaction' };
  }

  if (!isPilgrimWallet(coin.walletAddress)) {
    return {
      valid: false,
      message: 'Invalid Pilgrim Coin wallet address'
    };
  }

  const purchaser = coin.purchaseName || coin.customerName;
  if (!purchaser || !String(purchaser).trim()) {
    return {
      valid: false,
      message: 'Customer purchase name is required'
    };
  }

function validatePGCOwnership(coin) {
  if (!coin || typeof coin !== 'object') {
    return {
      valid: false,
      message: 'Invalid Pilgrim Coin record'
    };
  }

  if (!coin.purchaseReference) {
    return {
      valid: false,
      message: 'Purchase reference is required'
    };
  }

  if (coin.paymentVerified !== true) {
    return {
      valid: false,
      message: 'PGC payment has not been verified'
    };
  }

  if (coin.adminApproved !== true) {
    return {
      valid: false,
      message: 'PGC has not been credited by an authorized admin'
    };
  }

  if (coin.ownerAuthorized !== true) {
    return {
      valid: false,
      message: 'PGC issuance is not owner-authorized'
    };
  }

  if (coin.status !== 'CREDITED') {
    return {
      valid: false,
      message: 'Pilgrim Coin is not valid for transactions'
    };
  }

  return {
    valid: true,
    message: 'Verified Pilgrim Coin ownership'
  };
}

// Allow or reject PGC transactions
function authorizePGCTransaction(coin, action) {
  const verification = validatePGCOwnership(coin);

  if (!verification.valid) {
    return {
      approved: false,
      message: verification.message
    };
  }

  const allowedActions = [
    'TRANSFER',
    'EXCHANGE',
    'WITHDRAWAL',
    'RECEIVE'
  ];

  if (!allowedActions.includes(action)) {
    return {
      approved: false,
      message: 'Unsupported PGC transaction'
    };
  }

  return {
    approved: true,
    message: 'PGC transaction authorized'
  };
}

const PGC_PURCHASE = {
  customerName: 'CUSTOMER VERIFIED NAME',
  coin: 'PGC',
  network: 'PGC Network',
  walletAddress: 'PILGRIM-CUSTOMER-WALLET',
  quantity: 100,
  purchaseReference: 'PGC-PURCHASE-000001',
  paymentVerified: false,
  ownerAuthorized: false,
  adminApproved: false,
  status: 'PENDING',
  creditedBy: null,
  creditedAt: null
};

const NAME_POOL = [
  'OLAWALE ABDUL-GANIYU ADESHINA',
  'ADEGAN OLAWALE',
  'ABDUL-GANIYU ADESHINA',
  'OLAWALE ADESHINA',
  'ADEGANIYU OLAWALE',
  'ADESHINA OLAWALE ABDUL-GANIYU',
  'GANIYU OLAWALE ADESHINA',
  'OLAWALE GANIYU',
  'ABDUL-GANIYU OLAWALE',
  'ADEGAN ADESHINA',
  'OLAWALE ABDUL-GANIYU',
  'ADESHINA GANIYU',
  'GANIYU ABDUL-GANIYU ADESHINA',
  'OLAWALE ADEGAN',
  'ABDUL-GANIYU ADEGAN',
  'ADEGAN ABDUL-GANIYU',
  'OLAWALE A. ADESHINA',
  'A. GANIYU ADESHINA',
  'O. ABDUL-GANIYU ADESHINA',
  'ADEGAN95 OLAWALE'
];

// GLOBAL PILGRIM BANK ACCOUNT NAME ENQUIRY ENGINE
const BANK_NAME_ENQUIRY = {
  provider: 'AUTHORIZED_BANK_VERIFICATION_PROVIDER',
  endpoint: '/api/gp/v1/account-name-enquiry',

  async verify({ accountNumber, bankCode, bankName, country }) {
    if (!accountNumber || !bankCode || !bankName) {
      throw new Error('Enter account number and select a bank.');
    }

    if (!/^[0-9]{10}$/.test(accountNumber) && (country || 'NG') === 'NG') {
      throw new Error('Nigerian account numbers must contain 10 digits.');
    }

    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        accountNumber,
        bankCode,
        bankName,
        country: country || 'NG'
      })
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Account verification failed.');
    }

    if (!result.accountName) {
      throw new Error('Receiving bank did not return an account name.');
    }

    return {
      verified: true,
      accountName: result.accountName,
      accountNumber: result.accountNumber,
      bankName: result.bankName,
      bankCode: result.bankCode,
      reference: result.reference,
      verificationStatus: 'VERIFIED'
    };
  }
};

async function verifyBeneficiaryAccount() {
  const accountEl = document.getElementById('accountNumber');
  const bankCodeEl = document.getElementById('bankCode');
  const bankNameEl = document.getElementById('bankName');
  const resultBox = document.getElementById('accountOwner');
  if (!resultBox) return null;

  const accountNumber = (accountEl?.value || '').trim();
  const bankCode = bankCodeEl?.value || '';
  const bankName = bankNameEl?.value || '';

  resultBox.textContent = 'Verifying account with receiving bank...';

  try {
    const result = await BANK_NAME_ENQUIRY.verify({
      accountNumber,
      bankCode,
      bankName,
      country: 'NG'
    });

    resultBox.textContent =
      `ACCOUNT NAME: ${result.accountName} | BANK: ${result.bankName}`;

    window.verifiedBeneficiary = result;
    return result;
  } catch (error) {
    resultBox.textContent = error.message;
    window.verifiedBeneficiary = null;
    return null;
  }
}

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const money = (n, cur = 'NGN') => {
  const sym = {
    // AFRICA
    NGN: '₦',
    GHS: 'GH₵',
    ZAR: 'R',
    KES: 'KSh',
    XAF: 'FCFA ',
    XOF: 'CFA ',
    EGP: 'E£',
    MAD: 'DH',
    TZS: 'TSh',
    UGX: 'USh',
    RWF: 'RF',
    ETB: 'Br',
    DZD: 'DA',
    TND: 'د.ت',
    BWP: 'P',
    ZMW: 'ZK',
    MWK: 'MK',
    MUR: '₨',
    SCR: '₨',
    AOA: 'Kz',

    // NORTH AMERICA
    USD: '$',
    CAD: 'C$',
    MXN: 'Mex$',
    GTQ: 'Q',
    CRC: '₡',
    DOP: 'RD$',
    JMD: 'J$',

    // SOUTH AMERICA
    BRL: 'R$',
    ARS: 'AR$',
    CLP: 'CLP$',
    COP: 'COL$',
    PEN: 'S/',
    UYU: '$U',

    // EUROPE
    EUR: '€',
    GBP: '£',
    CHF: 'CHF ',
    RUB: '₽',
    UAH: '₴',
    PLN: 'zł',
    SEK: 'kr ',
    NOK: 'kr ',
    DKK: 'kr ',
    CZK: 'Kč',
    HUF: 'Ft ',
    RON: 'lei ',
    BGN: 'лв',
    TRY: '₺',
    ISK: 'kr ',

    // ASIA
    CNY: '¥',
    JPY: '¥',
    INR: '₹',
    KRW: '₩',
    HKD: 'HK$',
    SGD: 'S$',
    MYR: 'RM',
    IDR: 'Rp',
    THB: '฿',
    PHP: '₱',
    PKR: '₨',
    BDT: '৳',
    NPR: 'रू',
    VND: '₫',

    // MIDDLE EAST
    AED: 'د.إ ',
    SAR: '﷼ ',
    QAR: 'QR ',
    KWD: 'د.ك ',
    BHD: '.د.ب ',
    OMR: 'ر.ع. ',
    ILS: '₪',
    JOD: 'JD ',

    // OCEANIA
    AUD: 'A$',
    NZD: 'NZ$',
    FJD: 'FJ$',
    PGK: 'K'
  }[cur] || '';

  const val = Number.isFinite(Number(n)) ? Number(n) : 0;
  return sym + val.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

const dt = (iso) => new Date(iso).toLocaleString('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit'
});
const todayKey = () => new Date().toISOString().slice(0, 10);
const uid = (p = '') => p + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 7).toUpperCase();
const hash = (s) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

let state = null;
let session = null;

function seedState() {
  const now = Date.now();
  const customers = [
    { id: 'C001', name: 'OLAWALE ABDUL-GANIYU ADESHINA', account: '3855158987', bank: '920', type: 'Corporate Current', bvn: '22203477535', phone: '+234 903 0277 275', email: 'olawale@globalpilgrim.live', balance: 2500000, kyc: 'Tier 3', status: 'ACTIVE', pin: '1234', dailyLimit: 20000000, password: 'GPB2024', createdAt: new Date(now - 86400000 * 420).toISOString() },
    { id: 'C002', name: 'Ganiyu Adeshina', account: '4410278836', bank: '920', type: 'Savings', bvn: '22203477535', phone: '+234 805 111 2233', email: 'ganiyu@globalpilgrim.live', balance: 184300, kyc: 'Tier 2', status: 'ACTIVE', pin: '1234', dailyLimit: 5000000, password: 'GPB2024', createdAt: new Date(now - 86400000 * 190).toISOString() },
    { id: 'C003', name: 'OLAWALE ADESHINA', account: '7721904431', bank: '920', type: 'Savings', bvn: '22203477535', phone: '+234 807 444 5566', email: 'abdul@globalpilgrim.live', balance: 92450, kyc: 'Tier 1', status: 'ACTIVE', pin: '1234', dailyLimit: 300000, password: 'GPB2024', createdAt: new Date(now - 86400000 * 45).toISOString() }
  ];

  const wallets = {};
  customers.forEach(c => {
    wallets[c.id] = { NGN: c.balance, USD: c.id === 'C001' ? 12500 : 0, EUR: c.id === 'C001' ? 3200 : 0, GBP: 0, CNY: 0, RUB: 0, CAD: 0, UAH: 0, AUD: 0, XAF: 0, ZAR: 0, GHS: 0 };
  });

  const crypto = {};
  customers.forEach(c => {
    crypto[c.id] = CRYPTOS.map(k => ({
      sym: k.sym,
      addr: 'gpb' + k.sym.toLowerCase() + '_' + hash(c.account + k.sym).toString(16).padStart(10, '0') + 'x' + hash(k.sym + c.account).toString(16).slice(0, 12),
      bal: c.id === 'C001' && k.sym === 'USDT' ? 4200 : (c.id === 'C001' && k.sym === 'BTC' ? 0.0184 : 0)
    }));
  });

  const txns = [
    mkTxn({ type: 'CREDIT', dir: 'in', amount: 850000, party: 'ZENITH BANK / ADESHINA OLAWALE', channel: 'NIP', status: 'SUCCESS', acct: '3855158987', note: 'Contract settlement', ago: 1000 * 60 * 60 * 3 }),
    mkTxn({ type: 'DEBIT', dir: 'out', amount: 45000, party: 'GTBANK / GANIYU ADESHINA', channel: 'NIP', status: 'SUCCESS', acct: '3855158987', note: 'Supplier payment', ago: 1000 * 60 * 60 * 26 }),
    mkTxn({ type: 'CARD', dir: 'out', amount: 12500, party: 'ADEGAN GLOBAL ENTERPRISE', channel: 'CARD', status: 'SUCCESS', acct: '3855158987', note: 'Online purchase', ago: 1000 * 60 * 60 * 50 }),
    mkTxn({ type: 'DEBIT', dir: 'out', amount: 220000, party: 'ACCESS BANK / NGOZI EZE', channel: 'NIP', status: 'SUCCESS', acct: '3855158987', note: 'Project milestone', ago: 1000 * 60 * 60 * 74 }),
    mkTxn({ type: 'CREDIT', dir: 'in', amount: 1200000, party: 'UBA / PILGRIM CAPITAL LTD', channel: 'NIP', status: 'SUCCESS', acct: '3855158987', note: 'Investment return', ago: 1000 * 60 * 60 * 120 }),
    mkTxn({ type: 'USSD', dir: 'out', amount: 5000, party: 'MTN Airtime', channel: 'USSD', status: 'SUCCESS', acct: '3855158987', note: 'Airtime top-up', ago: 1000 * 60 * 60 * 150 })
  ];

  return {
    customers,
    wallets,
    crypto,
    txns,
    ledger: [],
    audit: [],
    alerts: [],
    trades: [],
    miners: [],
    mineLog: [],

  $('#wAsset').innerHTML = [
    ...Object.keys(RATES).map(k => `<option value="${k}">${RATES[k].n} (${k})</option>`),
    ...CRYPTOS.map(k => `<option value="${k.sym}">${k.n} (${k.sym})</option>`)
  ].join('');
}

$('#wGo').addEventListener('click', () => {
  const c = currentCustomer();
  const amt = parseFloat($('#wAmount').value);
  const asset = $('#wAsset').value;
  const op = $('#wOp').value;
  if (!amt || amt <= 0) return toast('Invalid amount', 'Enter an amount.', 'err');
  const w = state.wallets[c.id];
  const crypto = state.crypto[c.id].find(k => k.sym === asset);

  if (op === 'bank2wallet' || op === 'fiat2crypto') {
    if (amt > c.balance) return toast('Insufficient funds', 'Not enough NGN.', 'err');
    c.balance -= amt; w.NGN = c.balance;
    if (op === 'fiat2crypto' && crypto) {
      crypto.bal += amt / CRYPTOS.find(x => x.sym === asset).price;
    } else if (RATES[asset]) w[asset] = (w[asset] || 0) + amt / RATES[asset].r;
    recordWalletOp(c, op, asset, amt, 'out');
  } else {
    if (op === 'crypto2fiat' && crypto) {
      if (crypto.bal < amt) return toast('Insufficient crypto', `You hold ${crypto.bal} ${asset}.`, 'err');
      crypto.bal -= amt;
      c.balance += amt * CRYPTOS.find(x => x.sym === asset).price; w.NGN = c.balance;
    } else {
      if (!RATES[asset]) return toast('Unsupported', 'Select a fiat currency for this operation.', 'err');
      const have = w[asset] || 0;
      if (have < amt) return toast('Insufficient balance', `You hold ${have} ${asset}.`, 'err');
      w[asset] = have - amt;
      c.balance += amt * RATES[asset].r; w.NGN = c.balance;
    }
    recordWalletOp(c, op, asset, amt, 'in');
  }
  save(); renderAll();
  toast('Wallet updated', `${op} of ${amt} ${asset} completed`, 'ok');
});

function recordWalletOp(c, op, asset, amt, dir) {
  const txn = { serial: 'SN' + (state.counters.serial++), id: 'TXN-' + uid('').slice(0, 10), type: 'WALLET', dir, amount: amt, party: 'WALLET ENGINE / ' + asset, channel: 'INTERNAL', status: 'SUCCESS', date: new Date().toISOString(), acct: c.account, note: op };
  state.txns.unshift(txn);
  postLedger(txn.id, dir === 'out' ? 'CUST-' + c.account : 'WALLET-POOL', dir === 'out' ? 'WALLET-POOL' : 'CUST-' + c.account, amt, op);
  audit(c.account, 'WALLET_OP', `${op} ${amt} ${asset}`);
  notify('sms', 'Wallet Alert', `${op} of ${amt} ${asset} completed. Ref ${txn.id}`);
}

function renderExchange() {
  const opts = Object.keys(RATES).map(k => `<option value="${k}">${RATES[k].flag} ${RATES[k].n} (${k})</option>`).join('');
  if (!$('#exFrom').options.length) {
    $('#exFrom').innerHTML = opts; $('#exTo').innerHTML = opts;
    $('#exFrom').value = 'NGN'; $('#exTo').value = 'USD';
  }
  $('#rateBody').innerHTML = Object.keys(RATES).filter(k => k !== 'NGN').map(k => {
    const buy = RATES[k].r * 1.0075, sell = RATES[k].r * 0.9925;
    return `<tr><td>${RATES[k].flag} ${RATES[k].n}</td><td class="mono">${k}</td>
      <td class="mono">${buy.toFixed(2)}</td><td class="mono">${sell.toFixed(2)}</td></tr>`;
  }).join('');
  calcExchange();
}
function calcExchange() {
  const f = $('#exFrom').value, t = $('#exTo').value;
  const amt = parseFloat($('#exAmount').value) || 0;
  const rate = RATES[f].r / RATES[t].r;
  const spread = amt * 0.0075;
  const out = Math.max(0, (amt - spread) * rate);
  $('#exRate').textContent = `1 ${f} = ${rate.toFixed(6)} ${t}`;
  $('#exSpread').textContent = `${spread.toFixed(2)} ${f}`;
  $('#exOut').textContent = money(out, t);
}
['#exFrom', '#exTo', '#exAmount'].forEach(s => $(s).addEventListener('input', calcExchange));
$('#exFrom').addEventListener('change', calcExchange);
$('#exTo').addEventListener('change', calcExchange);

$('#exGo').addEventListener('click', () => {
  const c = currentCustomer();
  const f = $('#exFrom').value, t = $('#exTo').value;
  const amt = parseFloat($('#exAmount').value);
  if (!amt || amt <= 0) return toast('Invalid amount', 'Enter an amount to convert.', 'err');
  if (f === t) return toast('Same currency', 'Choose two different currencies.', 'err');
  const w = state.wallets[c.id];
  if ((w[f] || 0) < amt) return toast('Insufficient balance', `You hold ${w[f] || 0} ${f}.`, 'err');
  const out = (amt - amt * 0.0075) * (RATES[f].r / RATES[t].r);
  w[f] -= amt; w[t] = (w[t] || 0) + out;
  if (f === 'NGN' || t === 'NGN') c.balance = w.NGN;
  const txn = { serial: 'SN' + (state.counters.serial++), id: 'TXN-' + uid('').slice(0, 10), type: 'FX', dir: 'out', amount: amt, party: `FX ENGINE ${f}→${t}`, channel: 'INTERNAL', status: 'SUCCESS', date: new Date().toISOString(), acct: c.account, note: `Converted to ${out.toFixed(2)} ${t}` };
  state.txns.unshift(txn);
  postLedger(txn.id, 'CUST-' + c.account, 'FX-POOL', amt, `FX ${f}->${t}`);
  audit(c.account, 'FX', `${amt} ${f} → ${out.toFixed(2)} ${t}`);
  notify('sms', 'FX Alert', `Converted ${amt} ${f} to ${out.toFixed(2)} ${t}. Ref ${txn.id}`);
  save(); renderAll(); calcExchange();
  toast('Conversion complete', `${amt} ${f} → ${out.toFixed(2)} ${t}`, 'ok');
});

function renderCards() {
  const c = currentCustomer();
  $('#cardHolder').textContent = c.name.split(' ').slice(0, 2).join(' ');
  const cardTx = state.txns.filter(t => t.acct === c.account && (t.channel === 'CARD' || t.type === 'CARD'));
  $('#cardTxBody').innerHTML = cardTx.map(t => `
    <tr><td>${t.party}</td><td class="amt-out">−${money(t.amount)}</td>
    <td><span class="tag info">${t.channel}</span></td>
    <td><span class="tag ok">${t.status}</span></td><td>${dt(t.date)}</td></tr>`).join('')
    || '<tr><td colspan="5" class="empty">No card transactions</td></tr>';
}
$('#cardFreeze').addEventListener('click', () => {
  const s = $('#cardStatus');
  const frozen = s.textContent === 'FROZEN';
  s.textContent = frozen ? 'ACTIVE' : 'FROZEN';
  s.className = frozen ? 'up' : 'down';
  toast(frozen ? 'Card unfrozen' : 'Card frozen', 'Card status updated instantly.', 'ok');
  audit(currentCustomer().account, 'CARD_STATUS', frozen ? 'UNFROZEN' : 'FROZEN'); save();
});
$('#cardPin').addEventListener('click', () => toast('PIN change', 'A one-time code was sent to your registered phone.', 'ok'));
$('#cardLimit').addEventListener('click', () => toast('Limit updated', 'Daily card limit set to ₦500,000.', 'ok'));

$$('[data-atm]').forEach(b => b.addEventListener('click', () => {
  const c = currentCustomer();
  const m = b.dataset.atm;
  if (m === 'balance') openModal(`<h3>ATM Balance Enquiry</h3><p class="lead">ISO 8583 · MTI 0200 · processing code 310000</p>
    <div class="kv"><span>Available</span><b>${money(c.balance)}</b></div>
    <div class="kv"><span>Ledger</span><b>${money(c.balance)}</b></div>
    <div class="modal-actions"><button class="btn btn-primary" onclick="closeModal()">Done</button></div>`);
  if (m === 'mini') openModal(`<h3>ATM Mini Statement</h3><p class="lead">Last 5 transactions</p>
    ${myTxns().slice(0, 5).map(t => `<div class="kv"><span>${t.party}</span><b class="${t.dir === 'in' ? 'amt-in' : 'amt-out'}">${t.dir === 'in' ? '+' : '−'}${money(t.amount)}</b></div>`).join('')}
    <div class="modal-actions"><button class="btn btn-primary" onclick="closeModal()">Done</button></div>`);
  if (m === 'withdraw') openModal(`<h3>ATM Withdrawal</h3><p class="lead">Simulated cash dispense authorisation.</p>
    <div class="field"><label>Amount</label><input type="number" id="atmAmt" placeholder="0.00"></div>
    <div class="modal-actions"><button class="btn" onclick="closeModal()">Cancel</button><button class="btn btn-primary" id="atmGo">Authorise</button></div>`);
  if (m === 'pin') toast('PIN change', 'Visit any GPB ATM to complete PIN change.', 'ok');

  const g = $('#atmGo');
  if (g) g.addEventListener('click', () => {
    const a = parseFloat($('#atmAmt').value);
    if (!a || a <= 0) return toast('Invalid', 'Enter an amount.', 'err');
    if (a > c.balance) return toast('Insufficient funds', 'Balance too low.', 'err');
    c.balance -= a; state.wallets[c.id].NGN = c.balance;
    const txn = { serial: 'SN' + (state.counters.serial++), id: 'TXN-' + uid('').slice(0, 10), type: 'ATM', dir: 'out', amount: a, party: 'GPB ATM / CASH DISPENSE', channel: 'ATM', status: 'SUCCESS', date: new Date().toISOString(), acct: c.account, note: 'Cash withdrawal' };
    state.txns.unshift(txn);
    postLedger(txn.id, 'CUST-' + c.account, 'ATM-CASH', a, 'ATM withdrawal');
    audit(c.account, 'ATM_WITHDRAWAL', money(a));
    save(); renderAll(); closeModal();
    toast('Cash dispensed', money(a) + ' withdrawn', 'ok');
  });
}));

function renderAlerts() {
  const c = currentCustomer();
  $('#ussdPhone').textContent = c.phone;
  $('#alertList').innerHTML = state.alerts.slice(0, 20).map(a => `
    <div class="alert-item">
      <b>${a.kind === 'sms' ? '📱 SMS' : a.kind === 'email' ? '✉️ EMAIL' : '🔔 ALERT'}</b> — ${a.title}<br>${a.body}
      <div class="t">${dt(a.at)}</div>
    </div>`).join('') || '<div class="empty">No alerts yet. Make a transaction to see SMS and email notifications.</div>';
}

const MARKET = [
  { s: 'BTC/USD', bid: 62450.2, chg: 1.24 },
  { s: 'ETH/USD', bid: 3312.8, chg: -0.62 },
  { s: 'XAU/USD', bid: 2384.4, chg: 0.41 },
  { s: 'EUR/USD', bid: 1.0842, chg: 0.11 },
  { s: 'USD/NGN', bid: 1540.2, chg: -0.08 },
  { s: 'USOIL', bid: 78.34, chg: 0.87 }
];
function renderTrading() {
  $('#tradeBal').textContent = '$' + state.trading.balance.toFixed(2);
  $('#profitBal').textContent = '$' + state.trading.profit.toFixed(2);
  $('#botStatus').textContent = state.trading.running ? 'RUNNING' : 'STOPPED';
  $('#botStatus').className = state.trading.running ? 'up' : 'down';

  const up = state.trading.running
    ? Math.max(0, Math.floor((Date.now() - state.trading.startedAt) / 1000))
    : 0;
  $('#botUptime').textContent = `Uptime ${String(Math.floor(up / 3600)).padStart(2, '0')}:${String(Math.floor(up / 60) % 60).padStart(2, '0')}:${String(up % 60).padStart(2, '0')}`;

  $('#marketBody').innerHTML = MARKET.map(m => {
    const ask = m.bid * 1.0004;
    const sig = m.chg > 0.5 ? 'BUY' : m.chg < -0.5 ? 'SELL' : 'HOLD';
    const cls = sig === 'BUY' ? 'ok' : sig === 'SELL' ? 'fail' : 'mute';
    return `<tr><td><b>${m.s}</b></td><td class="mono">${m.bid.toFixed(4)}</td><td class="mono">${ask.toFixed(4)}</td>
      <td class="${m.chg >= 0 ? 'up' : 'down'}">${m.chg >= 0 ? '+' : ''}${m.chg.toFixed(2)}%</td>
      <td><span class="tag ${cls}">${sig}</span></td></tr>`;
  }).join('');

  $('#tradeLog').innerHTML = state.trades.slice(0, 12).map(t => `
    <div class="feed-item"><span class="dot" style="background:${t.pnl >= 0 ? 'var(--green)' : 'var(--red)'}"></span>
    <div><b>${t.side} ${t.sym} · ${t.pnl >= 0 ? '+' : ''}$${t.pnl.toFixed(2)}</b>
    <small>${t.note} · ${dt(t.at)}</small></div></div>`).join('') || '<div class="empty">Bot is warming up…</div>';
}

$('#botStart').addEventListener('click', () => {
  state.trading.running = true;
  state.trading.startedAt = Date.now();
  save();
  renderTrading();
  toast('Bot started', 'Strategy engine is now scanning markets.', 'ok');
});

$('#botStop').addEventListener('click', () => {
  state.trading.running = false;
  save();
  renderTrading();
  toast('Bot stopped', 'No new positions will be opened.', '');
});

$('#profitSweep').addEventListener('click', () => {
  const p = state.trading.profit;
  if (p <= 0) return toast('Nothing to sweep', 'Profit ledger is empty.', 'err');
  const c = currentCustomer();
  const ngnAmt = Math.round(p * RATES.USD.r * 100) / 100;
  c.balance = Math.round((c.balance + ngnAmt) * 100) / 100;
  state.wallets[c.id].NGN = c.balance;
  state.trading.profit = 0;

  const txn = {
    serial: 'SN' + (state.counters.serial++),
    id: 'TXN-' + uid('').slice(0, 10),
    type: 'TRADING',
    dir: 'in',
    amount: ngnAmt,
    party: 'TRADING PROFIT LEDGER',
    channel: 'INTERNAL',
    status: 'SUCCESS',
    date: new Date().toISOString(),
    acct: c.account,
    note: 'Profit sweep to main balance'
  };
  state.txns.unshift(txn);
  postLedger(txn.id, 'TRADING-PROFIT', 'CUST-' + c.account, ngnAmt, 'Profit sweep');
  audit(c.account, 'PROFIT_SWEEP', '$' + p.toFixed(2));
  notify('sms', 'Profit Credited', `$${p.toFixed(2)} trading profit swept to your main balance.`);
  save();
  renderAll();
  toast('Profit swept', `$${p.toFixed(2)} moved to main balance`, 'ok');
});

function seedMiners() {
  if (state.miners.length) return;
  state.miners = [
    { id: 'WKR-01', algo: 'SHA-256', rate: 142.4, status: 'ONLINE' },
    { id: 'WKR-02', algo: 'Ethash', rate: 88.1, status: 'ONLINE' },
    { id: 'WKR-03', algo: 'Scrypt', rate: 34.7, status: 'ONLINE' },
    { id: 'WKR-04', algo: 'RandomX', rate: 12.2, status: 'DEGRADED' }
  ];
  state.mining.hashrate = state.miners.reduce((a, b) => a + b.rate, 0);
}

function renderMining() {
  seedMiners();
  $('#mineBal').textContent = '$' + state.mining.balance.toFixed(2);
  $('#hashRate').textContent = state.mining.hashrate.toFixed(1) + ' MH/s';
  $('#workerCount').textContent = state.miners.filter(m => m.status !== 'OFFLINE').length;
  $('#minerBody').innerHTML = state.miners.map(m => `
    <tr><td class="mono">${m.id}</td><td>${m.algo}</td><td class="mono">${m.rate.toFixed(1)} MH/s</td>
    <td><span class="tag ${m.status === 'ONLINE' ? 'ok' : 'pend'}">${m.status}</span></td></tr>`).join('');
  $('#mineLog').innerHTML = state.mineLog.slice(0, 12).map(l => `
    <div class="feed-item"><span class="dot" style="background:var(--gold)"></span>
    <div><b>+$${l.amt.toFixed(4)} ${l.coin}</b><small>Block reward · ${l.note} · ${dt(l.at)}</small></div></div>`).join('')
    || '<div class="empty">Waiting for first share…</div>';
}

$('#mineSweep').addEventListener('click', () => {
  const b = state.mining.balance;
  if (b <= 0) return toast('Nothing to sweep', 'Mining balance is empty.', 'err');
  const c = currentCustomer();
  const ngnAmt = Math.round(b * RATES.USD.r * 100) / 100;
  c.balance = Math.round((c.balance + ngnAmt) * 100) / 100;
  state.wallets[c.id].NGN = c.balance;
  state.mining.balance = 0;

  const txn = {
    serial: 'SN' + (state.counters.serial++),
    id: 'TXN-' + uid('').slice(0, 10),
    type: 'MINING',
    dir: 'in',
    amount: ngnAmt,
    party: 'MINING POOL PAYOUT',
    channel: 'INTERNAL',
    status: 'SUCCESS',
    date: new Date().toISOString(),
    acct: c.account,
    note: 'Mining reward sweep'
  };
  state.txns.unshift(txn);
  postLedger(txn.id, 'MINING-POOL', 'CUST-' + c.account, ngnAmt, 'Mining sweep');
  audit(c.account, 'MINING_SWEEP', '$' + b.toFixed(2));
  save();
  renderAll();
  toast('Mining swept', `$${b.toFixed(2)} credited to main balance`, 'ok');
});

function renderStatements() {
  const c = currentCustomer();
  $('#stAcctLine').textContent = `${c.name} · ${c.account} · ${c.type}`;
  $('#stGenDate').textContent = dt(new Date().toISOString());
  const days = parseInt($('#stPeriod').value || '30', 10);
  const cutoff = days ? Date.now() - days * 86400000 : 0;
  const list = myTxns()
    .filter(t => new Date(t.date).getTime() >= cutoff)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  let bal = c.balance - list.reduce((a, t) => a + (t.dir === 'in' ? t.amount : -t.amount), 0);
  $('#stBody').innerHTML = list.map(t => {
    bal += t.dir === 'in' ? t.amount : -t.amount;
    return `<tr><td style="white-space:nowrap">${new Date(t.date).toLocaleDateString('en-GB')}</td>
      <td>${t.party}<br><small style="color:var(--muted)">${t.note}</small></td>
      <td class="mono">${t.id}</td>
      <td class="amt-out">${t.dir === 'out' ? money(t.amount) : '—'}</td>
      <td class="amt-in">${t.dir === 'in' ? money(t.amount) : '—'}</td>
      <td class="mono">${money(bal)}</td></tr>`;
  }).join('') || '<tr><td colspan="6" class="empty">No transactions in this period</td></tr>';
}
$('#stPeriod').addEventListener('change', renderStatements);
$('#stPrint').addEventListener('click', () => window.print());

function renderSettings() {
  const c = currentCustomer();
  $('#setName').textContent = c.name;
  $('#setBvn').textContent = String(c.bvn || '').replace(/(\d{3})(\d{4})(\d{4})/, '$1****$3');
  $('#setPhone').textContent = c.phone;
  $('#setEmail').textContent = c.email;
  $('#setKyc').textContent = c.kyc;
  $('#setStatus').textContent = c.status;
}

$('#setPin').addEventListener('click', () => {
  openModal(`<h3>Change Transaction PIN</h3><p class="lead">Enter your current PIN and choose a new 4-digit PIN.</p>
    <div class="field"><label for="p0">Current PIN</label><input type="password" id="p0" inputmode="numeric" maxlength="4"></div>
    <div class="field"><label for="p1">New PIN</label><input type="password" id="p1" inputmode="numeric" maxlength="4"></div>
    <div class="err" id="pErr"></div>
    <div class="modal-actions"><button type="button" class="btn" onclick="closeModal()">Cancel</button><button type="button" class="btn btn-primary" id="pGo">Update</button></div>`);
  $('#pGo').addEventListener('click', () => {
    const c = currentCustomer();
    if ($('#p0').value !== c.pin) return ($('#pErr').textContent = 'Current PIN incorrect.');
    if (!/^\d{4}$/.test($('#p1').value)) return ($('#pErr').textContent = 'New PIN must be 4 digits.');
    c.pin = $('#p1').value;
    audit(c.account, 'PIN_CHANGE', 'Transaction PIN updated');
    save();
    closeModal();
    toast('PIN updated', 'Your transaction PIN has been changed.', 'ok');
  });
});
$('#set2fa').addEventListener('click', () => toast('2FA', 'Two-factor authentication is enabled for this live session.', 'ok'));

const GP_PAYMENT_STATUS = Object.freeze({
  PENDING: 'PENDING',
  UNDER_REVIEW: 'UNDER_REVIEW',
  APPROVED: 'APPROVED',
  PAID: 'PAID',
  REJECTED: 'REJECTED',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED'
});

function renderAdmin() {
  const total = state.customers.reduce((a, c) => a + c.balance, 0);
  $('#adDeposits').textContent = money(total);
  $('#adCustomers').textContent = state.customers.length;
  $('#adTxToday').textContent = state.txns.filter(t => t.date && t.date.slice(0, 10) === todayKey()).length;
  $('#adFees').textContent = money(state.txns.reduce((a, t) => a + (t.fee || 0), 0));

  $('#adCustBody').innerHTML = state.customers.map(c => `
    <tr>
      <td class="mono">${c.account}</td>
      <td>${c.name}</td>
      <td>${c.type}</td>
      <td class="mono">${money(c.balance)}</td>
      <td><span class="tag ${c.kyc === 'Tier 3' ? 'ok' : 'pend'}">${c.kyc}</span></td>
      <td><span class="tag ${c.status === 'ACTIVE' ? 'ok' : c.status === 'FROZEN' ? 'pend' : 'fail'}">${c.status}</span></td>
      <td>
        <div class="row" style="gap:6px">
          <button type="button" class="btn btn-sm" data-act="view" data-id="${c.id}">View</button>
          <button type="button" class="btn btn-sm" data-act="freeze" data-id="${c.id}">${c.status === 'ACTIVE' ? 'Freeze' : 'Activate'}</button>
          <button type="button" class="btn btn-sm" data-act="block" data-id="${c.id}">${c.status === 'BLOCKED' ? 'Unblock' : 'Block'}</button>
          <button type="button" class="btn btn-sm" data-act="kyc" data-id="${c.id}">KYC</button>
        </div>
      </td>
    </tr>`).join('');

{
      const GP_GATEWAY = Object.freeze({
  name: 'GLOBAL PILGRIM PAYMENT GATEWAY',
  owner: 'OLAWALE ABDUL-GANIYU ADESHINA',
  divisions: [
    'GLOBAL PILGRIM BANK',
    'GLOBAL PILGRIM MARKET',
    'GLOBAL PILGRIM TRADE'
  ],
  ownerApprovalRequired: true,
  transactionReferenceRequired: true,
  auditLogRequired: true,
  duplicatePaymentProtection: true
});

function renderAdmin() {
  const total = state.customers.reduce((a, c) => a + c.balance, 0);
  $('#adDeposits').textContent = money(total);
  $('#adCustomers').textContent = state.customers.length;
  $('#adTxToday').textContent = state.txns.filter(t => t.date && t.date.slice(0, 10) === todayKey()).length;
  $('#adFees').textContent = money(state.txns.reduce((a, t) => a + (t.fee || 0), 0));

  $('#adCustBody').innerHTML = state.customers.map(c => `
    <tr>
      <td class="mono">${c.account}</td>
      <td>${c.name}</td>
      <td>${c.type}</td>
      <td class="mono">${money(c.balance)}</td>
      <td><span class="tag ${c.kyc === 'Tier 3' ? 'ok' : 'pend'}">${c.kyc}</span></td>
      <td><span class="tag ${c.status === 'ACTIVE' ? 'ok' : c.status === 'FROZEN' ? 'pend' : 'fail'}">${c.status}</span></td>
      <td>
        <div class="row" style="gap: 6px;">
          <button type="button" class="btn btn-sm" data-act="view" data-id="${c.id}">View</button>
          <button type="button" class="btn btn-sm" data-act="freeze" data-id="${c.id}">${c.status === 'ACTIVE' ? 'Freeze' : 'Activate'}</button>
          <button type="button" class="btn btn-sm" data-act="block" data-id="${c.id}">${c.status === 'BLOCKED' ? 'Unblock' : 'Block'}</button>
          <button type="button" class="btn btn-sm" data-act="kyc" data-id="${c.id}">KYC</button>
        </div>
      </td>
    </tr>`).join('');

  $$('[data-act]').forEach(b => b.addEventListener('click', () => {
    const c = state.customers.find(x => x.id === b.dataset.id);
    if (!c) return;
    const act = b.dataset.act;
    if (act === 'freeze') {
      c.status = c.status === 'ACTIVE' ? 'FROZEN' : 'ACTIVE';
      audit('ADMIN', 'ACCOUNT_STATUS', `${c.account} → ${c.status}`);
    }
    if (act === 'block') {
      c.status = c.status === 'BLOCKED' ? 'ACTIVE' : 'BLOCKED';
      audit('ADMIN', 'ACCOUNT_STATUS', `${c.account} → ${c.status}`);
    }
    if (act === 'kyc') {
      c.kyc = c.kyc === 'Tier 3' ? 'Tier 1' : 'Tier 3';
      audit('ADMIN', 'KYC_UPDATE', `${c.account} → ${c.kyc}`);
    }
    if (act === 'view') {
      openModal(`<h3>${c.name}</h3><p class="lead">Account ${c.account} · ${c.type}</p>
        <div class="kv"><span>Balance</span><b>${money(c.balance)}</b></div>
        <div class="kv"><span>BVN</span><b class="mono">${c.bvn}</b></div>
        <div class="kv"><span>Phone</span><b>${c.phone}</b></div>
        <div class="kv"><span>Email</span><b>${c.email}</b></div>
        <div class="kv"><span>KYC</span><b>${c.kyc}</b></div>
        <div class="kv"><span>Status</span><b>${c.status}</b></div>
        <div class="kv"><span>Opened</span><b>${dt(c.createdAt)}</b></div>
        <div class="modal-actions"><button type="button" class="btn btn-primary" onclick="closeModal()">Close</button></div>`);
      return;
    }
    save();
    renderAll();
    toast('Updated', `${c.name} is now ${c.status}`, 'ok');
  }));

  $('#adjAcct').innerHTML = state.customers.map(c => `<option value="${c.id}">${c.account} — ${c.name}</option>`).join('');
}

$('#adjGo').addEventListener('click', () => {
  const c = state.customers.find(x => x.id === $('#adjAcct').value);
  if (!c) return toast('Account missing', 'Select a valid customer account.', 'err');
  const amt = Math.round(parseFloat($('#adjAmount').value) * 100) / 100;
  const op = $('#adjOp').value;
  const reason = $('#adjReason').value.trim();

  if (!Number.isFinite(amt) || amt <= 0) return toast('Invalid amount', 'Enter an amount.', 'err');
  if (!reason) return toast('Reason required', 'Audit trail requires a reason.', 'err');
  if (op === 'debit' && amt > c.balance) return toast('Insufficient funds', 'Balance too low for this debit.', 'err');

  c.balance = Math.round((c.balance + (op === 'credit' ? amt : -amt)) * 100) / 100;
  state.wallets[c.id].NGN = c.balance;

  const txn = {
    serial: 'SN' + (state.counters.serial++),
    id: 'TXN-' + uid('').slice(0, 10),
    type: 'ADJUSTMENT',
    dir: op === 'credit' ? 'in' : 'out',
    amount: amt,
    party: 'ADMIN ADJUSTMENT',
    channel: 'BACKOFFICE',
    status: 'SUCCESS',
    date: new Date().toISOString(),
    acct: c.account,
    note: reason
  };
  state.txns.unshift(txn);

  if (op === 'credit') {
    postLedger(txn.id, 'ADJUSTMENT-SUSPENSE', 'CUST-' + c.account, amt, reason);
  } else {
    postLedger(txn.id, 'CUST-' + c.account, 'ADJUSTMENT-SUSPENSE', amt, reason);
  }

  audit('ADMIN', 'LEDGER_ADJUSTMENT', `${op.toUpperCase()} ${money(amt)} on ${c.account} — ${reason}`);
  notify('sms', 'Balance Adjustment', `Your account was ${op}ed by ${money(amt)}. Reason: ${reason}. Ref ${txn.id}`);

  $('#adjAmount').value = '';
  $('#adjReason').value = '';
  save();
  renderAll();
  toast('Adjustment posted', `${op} ${money(amt)} on ${c.account}`, 'ok');
});

$('#adNewCust').addEventListener('click', () => {
  openModal(`<h3>Open New Account</h3><p class="lead">Creates a 10-digit account with automatic activation.</p>
    <div class="field"><label for="ncName">Full Name</label><input id="ncName" placeholder="Customer full name"></div>
    <div class="field"><label for="ncType">Account Type</label><select id="ncType"><option>Savings</option><option>Current</option><option>Corporate Current</option><option>Joint</option></select></div>
    <div class="field"><label for="ncBvn">BVN</label><input id="ncBvn" inputmode="numeric" maxlength="11" placeholder="11-digit BVN"></div>
    <div class="field"><label for="ncPhone">Phone</label><input id="ncPhone" type="tel" placeholder="+234…"></div>
    <div class="field"><label for="ncEmail">Email</label><input id="ncEmail" type="email" placeholder="name@email.com"></div>
    <div class="err" id="ncErr"></div>
    <div class="modal-actions"><button type="button" class="btn" onclick="closeModal()">Cancel</button><button type="button" class="btn btn-primary" id="ncGo">Create Account</button></div>`);

  $('#ncGo').addEventListener('click', () => {
    const name = $('#ncName').value.trim().toUpperCase();
    const bvn = $('#ncBvn').value.trim();
    if (!name) return ($('#ncErr').textContent = 'Name is required.');
    if (!/^\d{11}$/.test(bvn)) return ($('#ncErr').textContent = 'BVN must be 11 digits.');

    let acct;
    do {
      acct = String(Math.floor(1000000000 + Math.random() * 9000000000));
    } while (state.customers.some(c => c.account === acct));

    const id = 'C' + String(state.customers.length + 1).padStart(3, '0');
    const c = {
      id,
      name,
      account: acct,
      bank: '920',
      type: $('#ncType').value,
      bvn,
      phone: $('#ncPhone').value.trim() || '+234 800 000 0000',
      email: $('#ncEmail').value.trim() || 'customer@live.bank',
      balance: 0,
      kyc: 'Tier 1',
      status: 'ACTIVE',
      pin: '1234',
      dailyLimit: 300000,
      password: 'GPB2024',
      createdAt: new Date().toISOString()
    };

    state.customers.push(c);
    state.wallets[id] = { NGN: 0, USD: 0, EUR: 0, GBP: 0, CNY: 0, RUB: 0, CAD: 0, UAH: 0, AUD: 0, XAF: 0, ZAR: 0, GHS: 0 };
    state.crypto[id] = CRYPTOS.map(k => ({
      sym: k.sym,
      addr: 'gpb' + k.sym.toLowerCase() + '_' + hash(acct + k.sym).toString(16),
      bal: 0
    }));

    audit('ADMIN', 'ACCOUNT_OPEN', `${name} · ${acct}`);
    notify('email', 'Welcome to Global Pilgrim Bank', `Account ${acct} created for ${name}. Default password GPB2024, transaction PIN 1234.`);
    save();
    renderAll();
    closeModal();
    toast('Account created', `${name} · ${acct}`, 'ok');
  });
});

$('#sysMaint').addEventListener('click', () => toast('Maintenance mode', 'Toggled. Scheduled jobs paused.', ''));
$('#sysReport').addEventListener('click', () => toast('Daily report', 'Operational summary generated for ' + new Date().toLocaleDateString('en-GB'), 'ok'));

function renderLedger() {
  const d = state.ledger.reduce((a, e) => a + e.debit, 0);
  const c = state.ledger.reduce((a, e) => a + e.credit, 0);
  $('#lgDebit').textContent = money(d);
  $('#lgCredit').textContent = money(c);
  const balanced = Math.abs(d - c) < 0.01;
  $('#lgBal').textContent = balanced ? 'BALANCED' : 'OUT OF BALANCE';
  $('#lgBal').className = balanced ? 'up' : 'down';
  $('#ledgerBody').innerHTML = state.ledger.slice(0, 80).map(e => `
    <tr><td class="mono">${e.id}</td><td class="mono">${e.txn}</td><td class="mono">${e.account}</td>
    <td class="amt-out">${e.debit ? money(e.debit) : '—'}</td>
    <td class="amt-in">${e.credit ? money(e.credit) : '—'}</td>
    <td style="white-space: nowrap;">${dt(e.date)}</td></tr>`).join('')
    || '<tr><td colspan="6" class="empty">No ledger entries yet. Post a transaction to generate double-entry records.</td></tr>';
}

function renderAudit() {
  $('#auditBody').innerHTML = state.audit.slice(0, 100).map(a => `
    <tr><td class="mono">${a.n}</td><td>${a.operator}</td><td><span class="tag info">${a.action}</span></td>
    <td>${a.detail}</td><td style="white-space: nowrap;">${dt(a.at)}</td></tr>`).join('')
    || '<tr><td colspan="5" class="empty">No audit records yet</td></tr>';
}

let tickTimer = null;
function startTicker() {
  if (tickTimer) clearInterval(tickTimer);
  tickTimer = setInterval(() => {
    renderHeader();
    MARKET.forEach(m => {
      m.bid += (Math.random() - 0.5) * m.bid * 0.0008;
      m.chg += (Math.random() - 0.5) * 0.05;
    });
    if ($('#page-trading').classList.contains('active')) renderTrading();
    if ($('#page-mining').classList.contains('active')) renderMining();

    if (state.trading.running && Math.random() < 0.45) {
      const m = MARKET[Math.floor(Math.random() * MARKET.length)];

{
const express = require("express");
const { Pool } = require("pg");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const app = express();
app.use(express.json({ limit: "100kb" }));

const GLOBAL_PILGRIM_MERCHANT = Object.freeze({
  merchantName: "GLOBAL PILGRIM",
  merchantId: "1000000001",
  gatewayName: "GLOBAL PILGRIM PAYMENT GATEWAY",
  divisions: [
    "GLOBAL PILGRIM BANK",
    "GLOBAL PILGRIM MARKET",
    "GLOBAL PILGRIM TRADE",
    "PILGRIM COIN"
  ]
});

const isLocalDb =
  !process.env.DATABASE_URL ||
  /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isLocalDb ? false : { rejectUnauthorized: false }
});

const DIVISIONS = GLOBAL_PILGRIM_MERCHANT.divisions;
const ASSETS = ["NGN", "PGC"];

function makeRef(prefix) {
  return `${prefix}-${crypto.randomUUID().replace(/-/g, "").toUpperCase()}`;
}

function validAmount(value) {
  const n = Number(value);
  return (
    Number.isFinite(n) &&
    n > 0 &&
    n = 0),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, division, asset)
    );

    CREATE TABLE IF NOT EXISTS gp_ledger (
      id BIGSERIAL PRIMARY KEY,
      reference TEXT UNIQUE NOT NULL,
      account_id UUID NOT NULL REFERENCES gp_accounts(id),
      entry_type TEXT NOT NULL,
      amount NUMERIC(24, 2) NOT NULL CHECK (amount > 0),
      balance_after NUMERIC(24, 2) NOT NULL,
      related_reference TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gp_deposits (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT NOT NULL,
      account_id UUID NOT NULL REFERENCES gp_accounts(id),
      reference TEXT UNIQUE NOT NULL,
      amount NUMERIC(24, 2) NOT NULL CHECK (amount > 0),
      asset TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'PENDING',
      external_reference TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gp_withdrawals (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT NOT NULL,
      account_id UUID NOT NULL REFERENCES gp_accounts(id),
      reference TEXT UNIQUE NOT NULL,
      amount NUMERIC(24, 2) NOT NULL CHECK (amount > 0),
      asset TEXT NOT NULL,
      destination TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'PENDING',
      payout_reference TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gp_audit_logs (
      id BIGSERIAL PRIMARY KEY,
      actor_id TEXT NOT NULL,
      action TEXT NOT NULL,
      details JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

// Open a wallet account.
app.post("/api/accounts/open", auth, async (req, res) => {
  const { division, asset = "NGN" } = req.body || {};

  if (!validateWallet(division, asset)) {
    return res.status(400).json({ error: "Invalid division or asset" });
  }

  try {
    const account = await ensureAccount(pool, req.user.sub, division, asset);
    await audit(pool, req.user.sub, "ACCOUNT_OPENED", {
      accountId: account.id,
      division,
      asset
    });

    res.json({
      success: true,
      accountId: account.id,
      merchantId: GLOBAL_PILGRIM_MERCHANT.merchantId,
      division,
      asset,
      balance: account.balance
    });
  } catch (e) {
    console.error("Open wallet error:", e.message);
    res.status(500).json({ error: "Could not open wallet" });
  }
});

{
    
const express = require("express");
const { Pool } = require("pg");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const app = express();
app.use(express.json({ limit: "100kb" }));

const GLOBAL_PILGRIM_MERCHANT = {
  merchantName: "GLOBAL PILGRIM",
  merchantId: "1000000001",
  gatewayName: "GLOBAL PILGRIM PAYMENT GATEWAY",
  divisions: [
    "GLOBAL PILGRIM BANK",
    "GLOBAL PILGRIM MARKET",
    "GLOBAL PILGRIM TRADE",
    "PILGRIM COIN"
  ]
};

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("localhost")
    ? false
    : { rejectUnauthorized: false }
});

const DIVISIONS = GLOBAL_PILGRIM_MERCHANT.divisions;
const ASSETS = ["NGN", "PGC"];

function makeRef(prefix) {
  return prefix + "-" + crypto.randomUUID().replace(/-/g, "").toUpperCase();
}

function validAmount(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= 1000000000000;
}

function auth(req, res, next) {
  try {
    const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    if (!token || !process.env.JWT_SECRET) {
      return res.status(401).json({ error: "Authentication required" });
    }

    req.user = jwt.verify(token, process.env.JWT_SECRET);
    if (!req.user.sub) {
      return res.status(401).json({ error: "Invalid user identity" });
    }
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired login token" });
  }
}

function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "Owner/admin permission required" });
  }
  next();
}

function validateWallet(division, asset) {
  return DIVISIONS.includes(division) && ASSETS.includes(asset);
}

async function ensureAccount(db, userId, division, asset) {
  const result = await db.query(
    `INSERT INTO gp_accounts
      (user_id, division, asset, merchant_id)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (user_id, division, asset)
     DO UPDATE SET merchant_id = EXCLUDED.merchant_id
     RETURNING *`,
    [userId, division, asset, GLOBAL_PILGRIM_MERCHANT.merchantId]
  );
  return result.rows[0];
}

async function audit(db, actor, action, details) {
  await db.query(
    `INSERT INTO gp_audit_logs (actor_id, action, details)
     VALUES ($1, $2, $3)`,
    [actor, action, JSON.stringify(details)]
  );
}

async function initialize() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS gp_accounts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT NOT NULL,
      division TEXT NOT NULL,
      asset TEXT NOT NULL,
      merchant_id TEXT NOT NULL,
      balance NUMERIC(24, 2) NOT NULL DEFAULT 0 CHECK (balance >= 0),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE(user_id, division, asset)
    );

    CREATE TABLE IF NOT EXISTS gp_ledger (
      id BIGSERIAL PRIMARY KEY,
      reference TEXT UNIQUE NOT NULL,
      account_id UUID NOT NULL REFERENCES gp_accounts(id),
      entry_type TEXT NOT NULL,
      amount NUMERIC(24, 2) NOT NULL CHECK (amount > 0),
      balance_after NUMERIC(24, 2) NOT NULL,
      related_reference TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gp_deposits (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT NOT NULL,
      account_id UUID NOT NULL REFERENCES gp_accounts(id),
      reference TEXT UNIQUE NOT NULL,
      amount NUMERIC(24, 2) NOT NULL CHECK (amount > 0),
      asset TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'PENDING',
      external_reference TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gp_withdrawals (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id TEXT NOT NULL,
      account_id UUID NOT NULL REFERENCES gp_accounts(id),
      reference TEXT UNIQUE NOT NULL,
      amount NUMERIC(24, 2) NOT NULL CHECK (amount > 0),
      asset TEXT NOT NULL,
      destination TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'PENDING',
      payout_reference TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gp_audit_logs (
      id BIGSERIAL PRIMARY KEY,
      actor_id TEXT NOT NULL,
      action TEXT NOT NULL,
      details JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

// Open a wallet account.
app.post("/api/accounts/open", auth, async (req, res) => {
  const { division, asset = "NGN" } = req.body;
  if (!validateWallet(division, asset)) {
    return res.status(400).json({ error: "Invalid division or asset" });
  }

  try {
    const account = await ensureAccount(pool, req.user.sub, division, asset);
    res.json({
      success: true,
      accountId: account.id,
      merchantId: GLOBAL_PILGRIM_MERCHANT.merchantId,
      division,
      asset,
      balance: account.balance
    });
  } catch (e) {
    res.status(500).json({ error: "Could not open wallet" });
  }
});

// Check wallet balance.
app.get("/api/balance", auth, async (req, res) => {
  const { division, asset = "NGN" } = req.query;
  if (!validateWallet(division, asset)) {
    return res.status(400).json({ error: "Invalid division or asset" });
  }

  try {
    const account = await ensureAccount(pool, req.user.sub, division, asset);
    res.json({
      merchantId: GLOBAL_PILGRIM_MERCHANT.merchantId,
      division,
      asset,
      balance: account.balance
    });
  } catch {
    res.status(500).json({ error: "Could not retrieve balance" });
  }
});

// Create a deposit request. This does NOT credit the wallet yet.
app.post("/api/deposit", auth, async (req, res) => {
  const { division, asset = "NGN", amount, paymentReference } = req.body;

  if (!validateWallet(division, asset) || !validAmount(amount)) {
    return res.status(400).json({ error: "Invalid wallet or amount" });
  }

  const db = await pool.connect();
  try {
    await db.query("BEGIN");
    const account = await ensureAccount(db, req.user.sub, division, asset);
    const reference = makeRef("GPDEP");

    const result = await db.query(
      `INSERT INTO gp_deposits
       (user_id, account_id, reference, amount, asset, external_reference)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.user.sub, account.id, reference, amount, asset,
       paymentReference || null]
    );

    await audit(db, req.user.sub, "DEPOSIT_REQUESTED", {
      reference, amount, asset, division
    });
    await db.query("COMMIT");

    res.status(201).json({
      success: true,
      message: "Deposit request received; awaiting payment verification",
      reference,
      status: "PENDING",
      depositId: result.rows[0].id
    });
  } catch (e) {
    await db.query("ROLLBACK");
    res.status(500).json({ error: "Could not create deposit request" });
  } finally {
    db.release();
  }
});

// Owner approves a deposit only after independently verifying receipt.
app.post("/api/admin/deposits/:id/approve", auth, adminOnly, async (req, res) => {
  const { verifiedExternalReference } = req.body;
  if (!verifiedExternalReference) {
    return res.status(400).json({ error: "Verified payment reference required" });
  }

  const db = await pool.connect();
  try {
    await db.query("BEGIN");

    const found = await db.query(
      "SELECT * FROM gp_deposits WHERE id = $1 FOR UPDATE",
      [req.params.id]
    );
    if (!found.rowCount || found.rows[0].status !== "PENDING") {
      await db.query("ROLLBACK");
      return res.status(409).json({ error: "Deposit not found or already processed" });
    }

    const deposit = found.rows[0];
    const accountResult = await db.query(
      "SELECT * FROM gp_accounts WHERE id = $1 FOR UPDATE",
      [deposit.account_id]
    );
    const account = accountResult.rows[0];
    const newBalance = Number(account.balance) + Number(deposit.amount);
    const ledgerRef = makeRef("GPLED");

    await db.query(
      "UPDATE gp_accounts SET balance = $1 WHERE id = $2",
      [newBalance, account.id]
    );
    await db.query(
      `INSERT INTO gp_ledger
       (reference, account_id, entry_type, amount, balance_after, related_reference)
       VALUES ($1, $2, 'DEPOSIT_CREDIT', $3, $4, $5)`,
      [ledgerRef, account.id, deposit.amount, newBalance, deposit.reference]
    );
    await db.query(
      `UPDATE gp_deposits SET status = 'APPROVED',
       external_reference = $1 WHERE id = $2`,
      [verifiedExternalReference, deposit.id]
    );

    await audit(db, req.user.sub, "DEPOSIT_APPROVED", {
      depositReference: deposit.reference, ledgerRef, verifiedExternalReference
    });
    await db.query("COMMIT");

    res.json({ success: true, status: "APPROVED", balance: newBalance });
  } catch (e) {
    await db.query("ROLLBACK");
    res.status(500).json({ error: "Deposit approval failed" });
  } finally {
    db.release();
  }
});

// Transfer funds between Global Pilgrim users and divisions.
app.post("/api/transfer", auth, async (req, res) => {
  const {
    fromDivision, toUserId, toDivision,
    asset = "NGN", amount
  } = req.body;

  if (!toUserId || !validateWallet(fromDivision, asset) ||
      !validateWallet(toDivision, asset) || !validAmount(amount)) {
    return res.status(400).json({ error: "Invalid transfer details" });
  }

  if (toUserId === req.user.sub && fromDivision === toDivision) {
    return res.status(400).json({ error: "Choose a different destination wallet" });
  }

  const db = await pool.connect();
  try {
    await db.query("BEGIN");

    const sender = await ensureAccount(db, req.user.sub, fromDivision, asset);
    const receiver = await ensureAccount(db, toUserId, toDivision, asset);

    // Lock both accounts in a stable order to reduce deadlocks.
    const ids = [sender.id, receiver.id].sort();
    const locked = await db.query(
      "SELECT * FROM gp_accounts WHERE id = ANY($1::uuid[]) ORDER BY id FOR UPDATE",
      [ids]
    );
    const byId = Object.fromEntries(locked.rows.map(a => [a.id, a]));
    const source = byId[sender.id];
    const target = byId[receiver.id];

    if (Number(source.balance) < Number(amount)) {
      await db.query("ROLLBACK");
      return res.status(400).json({ error: "Insufficient available balance" });
    }

    const debitBalance = Number(source.balance) - Number(amount);
    const creditBalance = Number(target.balance) + Number(amount);
    const reference = makeRef("GPTR");

    await db.query("UPDATE gp_accounts SET balance = $1 WHERE id = $2",
      [debitBalance, source.id]);
    await db.query("UPDATE gp_accounts SET balance = $1 WHERE id = $2",
      [creditBalance, target.id]);

    await db.query(
      `INSERT INTO gp_ledger
       (reference, account_id, entry_type, amount, balance_after, related_reference)
       VALUES ($1, $2, 'TRANSFER_DEBIT', $3, $4, $5),
              ($6, $7, 'TRANSFER_CREDIT', $8, $9, $5)`,
      [reference + "-D", source.id, amount, debitBalance, reference,
       reference + "-C", target.id, amount, creditBalance]
    );

    await audit(db, req.user.sub, "INTERNAL_TRANSFER", {
      reference, toUserId, fromDivision, toDivision, amount, asset
    });
    await db.query("COMMIT");

    res.json({ success: true, reference, amount, asset, status: "COMPLETED" });
  } catch (e) {
    await db.query("ROLLBACK");
    res.status(500).json({ error: "Transfer failed" });
  } finally {
    db.release();
  }
});

// Create a withdrawal request. No money is sent by this endpoint.
app.post("/api/withdraw", auth, async (req, res) => {
  const { division, asset = "NGN", amount, destination } = req.body;

  if (!validateWallet(division, asset) || !validAmount(amount) ||
      typeof destination !== "string" || destination.trim().length < 4) {
    return res.status(400).json({ error: "Invalid withdrawal details" });
  }

  try {
    const account = await ensureAccount(pool, req.user.sub, division, asset);
    if (Number(account.balance) < Number(amount)) {
      return res.status(400).json({ error: "Insufficient available balance" });
    }

    const reference = makeRef("GPWDR");
    const result = await pool.query(
      `INSERT INTO gp_withdrawals
       (user_id, account_id, reference, amount, asset, destination)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [req.user.sub, account.id, reference, amount, asset, destination.trim()]
    );

    await audit(pool, req.user.sub, "WITHDRAWAL_REQUESTED", {
      reference, amount, asset, division
    });

    res.status(201).json({
      success: true,
      reference,
      withdrawalId: result.rows[0].id,
      status: "PENDING",
      message: "Withdrawal submitted for owner review"
    });
  } catch {
    res.status(500).json({ error: "Could not create withdrawal request" });
  }
});

// Owner records a payout only after the external payout has actually succeeded.
app.post("/api/admin/withdrawals/:id/mark-paid", auth, adminOnly, async (req, res) => {
  const { payoutReference } = req.body;
  if (!payoutReference) {
    return res.status(400).json({ error: "External payout reference required" });
  }

  const db = await pool.connect();
  try {
    await db.query("BEGIN");

    const found = await db.query(
      "SELECT * FROM gp_withdrawals WHERE id = $1 FOR UPDATE",
      [req.params.id]
    );
    if (!found.rowCount || found.rows[0].status !== "PENDING") {
      await db.query("ROLLBACK");
      return res.status(409).json({ error: "Withdrawal not found or already processed" });
    }

    const withdrawal = found.rows[0];
    const accountResult = await db.query(
      "SELECT * FROM gp_accounts WHERE id = $1 FOR UPDATE",
      [withdrawal.account_id]
    );
    const account = accountResult.rows[0];

    if (Number(account.balance) < Number(withdrawal.amount)) {
      await db.query("ROLLBACK");
      return res.status(400).json({ error: "Insufficient balance at payout approval" });
    }

    const newBalance = Number(account.balance) - Number(withdrawal.amount);
    const ledgerRef = makeRef("GPLED");

    await db.query("UPDATE gp_accounts SET balance = $1 WHERE id = $2",
      [newBalance, account.id]);
    await db.query(
      `INSERT INTO gp_ledger
       (reference, account_id, entry_type, amount, balance_after, related_reference)
       VALUES ($1, $2, 'WITHDRAWAL_DEBIT', $3, $4, $5)`,
      [ledgerRef, account.id, withdrawal.amount, newBalance, withdrawal.reference]
    );
    await db.query(
      `UPDATE gp_withdrawals SET status = 'PAID', payout_reference = $1
       WHERE id = $2`,
      [payoutReference, withdrawal.id]
    );

    await audit(db, req.user.sub, "WITHDRAWAL_MARKED_PAID", {
      reference: withdrawal.reference, payoutReference, ledgerRef
    });
    await db.query("COMMIT");

    res.json({ success: true, status: "PAID", balance: newBalance });
  } catch {
    await db.query("ROLLBACK");
    res.status(500).json({ error: "Could not record payout" });
  } finally {
    db.release();
  }
});

// View the signed-in user's recent ledger entries.
app.get("/api/transactions", auth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT l.reference, l.entry_type, l.amount, l.balance_after,
              l.related_reference, l.created_at, a.division, a.asset
       FROM gp_ledger l
       JOIN gp_accounts a ON a.id = l.account_id
       WHERE a.user_id = $1
       ORDER BY l.created_at DESC LIMIT 100`,
      [req.user.sub]
    );
    res.json({ transactions: result.rows });
  } catch {
    res.status(500).json({ error: "Could not retrieve transactions" });
  }
});

app.get("/api/gateway", (req, res) => {
  res.json({
    ...GLOBAL_PILGRIM_MERCHANT,
    externalProcessing: "NOT_CONFIGURED"
  });
});

app.use((err, req, res, next) => {
  console.error("Gateway error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

initialize()
  .then(() => {
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Global Pilgrim Gateway running on port ${port}`);
    });
  })
  .catch(err => {
    console.error("Database initialization failed:", err);
    process.exit(1);
  });
{
    
#!/usr/bin/env bash

set -Eeuo pipefail

APP="GLOBAL PILGRIM AUTO INSTALLER"
VERSION="1.0.0"
ROOT="${GP_ROOT:-$HOME/GLOBAL_PILGRIM}"
LOG="$ROOT/install.log"

mkdir -p "$ROOT"
touch "$LOG"

log() {
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*" | tee -a "$LOG"
}

fail() {
  log "ERROR: $*"
  exit 1
}

trap 'fail "Installation stopped at line $LINENO"' ERR

echo "======================================"
echo "$APP"
echo "Version: $VERSION"
echo "======================================"

log "Starting installation"

# 1. Detect operating system
OS="$(uname -s 2>/dev/null || echo UNKNOWN)"

log "Detected system: $OS"

# 2. Check Bash
if command -v bash >/dev/null 2>&1; then
  log "Bash is installed: $(bash --version | head -n 1)"
else
  log "Bash is missing"

  case "$OS" in
    Linux)
      if command -v apt-get >/dev/null 2>&1; then
        sudo apt-get update
        sudo apt-get install -y bash
      elif command -v apk >/dev/null 2>&1; then
        sudo apk add bash
      elif command -v dnf >/dev/null 2>&1; then
        sudo dnf install -y bash
      elif command -v yum >/dev/null 2>&1; then
        sudo yum install -y bash
      else
        fail "No supported Linux package manager found"
      fi
      ;;
    *)
      fail "Automatic Bash installation unsupported on this OS"
      ;;
  esac
fi

# 3. Install useful development packages
install_packages() {
  if command -v pkg >/dev/null 2>&1; then
    pkg update -y
    pkg install -y bash coreutils git curl nodejs-lts
  elif command -v apt-get >/dev/null 2>&1; then
    sudo apt-get update
    sudo apt-get install -y bash coreutils git curl
  elif command -v apk >/dev/null 2>&1; then
    sudo apk add bash coreutils git curl nodejs npm
  elif command -v dnf >/dev/null 2>&1; then
    sudo dnf install -y bash coreutils git curl nodejs npm
  else
    log "Package installation skipped: unsupported package manager"
  fi
}

install_packages

# 4. Verify tools
for TOOL in bash git curl; do
  if command -v "$TOOL" >/dev/null 2>&1; then
    log "$TOOL: OK"
  else
    log "$TOOL: NOT AVAILABLE"
  fi
done

if command -v node >/dev/null 2>&1; then
  log "Node.js: $(node --version)"
else
  log "Node.js not installed"
fi

if command -v npm >/dev/null 2>&1; then
  log "npm: $(npm --version)"
else
  log "npm not installed"
fi

# 5. Create Global Pilgrim directories
mkdir -p \
  "$ROOT/backend" \
  "$ROOT/frontend" \
  "$ROOT/logs" \
  "$ROOT/backups"

# 6. Create project environment template
ENV_FILE="$ROOT/.env.example"

if [[ ! -f "$ENV_FILE" ]]; then
  cat > "$ENV_FILE" <<'EOF'
PORT=3000
DATABASE_URL=YOUR_DATABASE_CONNECTION
JWT_SECRET=GENERATE_A_LONG_RANDOM_SECRET
EOF
fi

# 7. Create backend package template
PACKAGE="$ROOT/backend/package.json"

if [[ ! -f "$PACKAGE" ]]; then
  cat > "$PACKAGE" <<'EOF'
{
  "name": "global-pilgrim-gateway",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^5.1.0",
    "pg": "^8.16.3",
    "jsonwebtoken": "^9.0.2"
  }
}
EOF
fi

# 8. Create backup of existing server
SERVER="$ROOT/backend/server.js"

if [[ -f "$SERVER" ]]; then
  cp "$SERVER" "$ROOT/backups/server-$(date +%Y%m%d-%H%M%S).js"
  log "Existing server backed up"
else
  log "No server.js found; add your backend script to $SERVER"
fi

# 9. Final verification
log "Installation completed"

echo "======================================"
echo "GLOBAL PILGRIM INSTALLATION REPORT"
echo "======================================"
echo "Operating system: $OS"
echo "Project directory: $ROOT"
echo "Log file: $LOG"
echo "Bash: $(command -v bash)"
echo "======================================"

'chmod +x gp-install.sh
'bash gp-install.sh'
'await pool.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto`);'
'npm install express pg jsonwebtoken'
'PORT=3000'
'DATABASE_URL=YOUR_POSTGRES_CONNECTION_STRING
'JWT_SECRET=YOUR_LONG_RANDOM_SECRET'
}
{
    
/* =========================================
   GLOBAL PILGRIM AI HUMAN ROBOT
   Voice + Diagnostics + System Reporting
========================================= */

const GPRobot = {
  listening: false,
  busy: false,
  recognition: null,
  checks: [],
  lastReport: null,

  // Change this if your backend uses another route.
  healthEndpoint: "/api/health",

  speak(text) {
    const speech = document.getElementById("robotSpeech");
    speech.textContent = text;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();

      const voice = new SpeechSynthesisUtterance(text);
      voice.lang = "en-NG";
      voice.rate = 0.95;
      voice.pitch = 1;

      window.speechSynthesis.speak(voice);
    }

    this.log("ROBOT: " + text);
  },

  log(text) {
    const log = document.getElementById("robotLog");
    const item = document.createElement("div");

    item.textContent =
      new Date().toLocaleTimeString() + " - " + text;

    log.prepend(item);
  },

  status(text) {
    document.getElementById("robotStatus").textContent = text;
  },

  async listen() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      this.speak(
        "Voice recognition is not supported by this browser. " +
        "Please use the text command box."
      );
      return;
    }

    if (this.recognition) {
      this.recognition.stop();
    }

    const recognition = new SpeechRecognition();
    this.recognition = recognition;

    recognition.lang = "en-NG";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      this.listening = true;
      this.status("LISTENING");
      this.log("Voice recognition started.");
    };

    recognition.onresult = event => {
      const command =
        event.results[0][0].transcript;

      document.getElementById("robotCommand").value =
        command;

      this.log("VOICE COMMAND: " + command);
      this.command(command);
    };

    recognition.onerror = event => {
      this.status("VOICE ERROR");
      this.log("Voice error: " + event.error);
    };

    recognition.onend = () => {
      this.listening = false;
      if (!this.busy) this.status("STANDBY");
    };

    recognition.start();
  },

  stopListening() {
    if (this.recognition) {
      this.recognition.stop();
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    this.listening = false;
    this.status("STANDBY");
    this.log("Listening stopped.");
  },

  async command(command) {
    const text = String(command || "").toLowerCase().trim();

    if (!text) return;

    if (
      text.includes("check system") ||
      text.includes("run diagnostic") ||
      text.includes("inspect system") ||
      text.includes("check errors")
    ) {
      return this.diagnostics();
    }

    if (
      text.includes("what are you doing") ||
      text.includes("what are you trying to do")
    ) {
      return this.speak(
        "I am monitoring the Global Pilgrim application, " +
        "checking available services, identifying errors, " +
        "and reporting problems that may require correction."
      );
    }

    if (
      text.includes("what problem") ||
      text.includes("what did you find")
    ) {
      if (!this.lastReport) {
        return this.speak(
          "I have not performed a system inspection yet. " +
          "Please ask me to run system diagnostics."
        );
      }

      return this.speak(this.lastReport.summary);
    }

    if (
      text.includes("are you finished") ||
      text.includes("is the system ready")
    ) {
      return this.readiness();
    }

    if (
      text.includes("hello") ||
      text.includes("good morning") ||
      text.includes("good afternoon")
    ) {
      return this.speak(
        "Welcome. I am Global Pilgrim AI. " +
        "I am ready to assist you."
      );
    }

    if (
      text.includes("help") ||
      text.includes("what can you do")
    ) {
      return this.speak(
        "I can listen to commands, inspect the website, " +
        "check backend availability, report errors, " +
        "and explain what needs attention. " +
        "Say run system diagnostics to begin."
      );
    }

    this.speak(
      "I heard your instruction, but I do not have a " +
      "verified operation for that command. Please explain " +
      "what you want me to inspect."
    );
  },

  async checkEndpoint(path, label) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(
        () => controller.abort(), 8000
      );

      const response = await fetch(path, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (!response.ok) {
        return {
          label,
          passed: false,
          detail: "HTTP response " + response.status
        };
      }

      return {
        label,
        passed: true,
        detail: "Service responded successfully"
      };

    } catch (error) {
      return {
        label,
        passed: false,
        detail: error.name === "AbortError"
          ? "Service timed out"
          : "Service unavailable or connection blocked"
      };
    }
  },

  async diagnostics() {
    if (this.busy) return;

    this.busy = true;
    this.status("INSPECTING");

    this.speak(
      "I am starting Global Pilgrim system diagnostics. " +
      "I will inspect the website and test the configured " +
      "backend services. I will not move money or change " +
      "financial records during this inspection."
    );

    const checks = [];

    // Browser and application checks.
    checks.push({
      label: "JavaScript runtime",
      passed: typeof window !== "undefined",
      detail: "Browser JavaScript availability"
    });

    checks.push({
      label: "Secure connection",
      passed: location.protocol === "https:",
      detail: location.protocol === "https:"
        ? "HTTPS connection detected"
        : "Website is not using HTTPS"
    });

    checks.push({
      label: "Voice capability",
      passed: !!(
        window.SpeechRecognition ||
        window.webkitSpeechRecognition
      ),
      detail: "Speech recognition support"
    });

    checks.push({
      label: "Speech output",
      passed: "speechSynthesis" in window,
      detail: "Text-to-speech support"
    });

    // Check backend routes.
    const endpoints = [
      { path: "/api/health", label: "Backend health" },
      { path: "/api/balance", label: "Balance service" },
      { path: "/api/transactions", label: "Transaction service" },
      { path: "/api/gateway", label: "Payment gateway configuration" }
    ];

    for (const endpoint of endpoints) {
      this.speak("Checking " + endpoint.label + ".");

      checks.push(
        await this.checkEndpoint(
          endpoint.path,
          endpoint.label
        )
      );
    }

    this.checks = checks;

    const failed = checks.filter(item => !item.passed);
    const passed = checks.filter(item => item.passed);

    const report = {
      passed: passed.length,
      failed: failed.length,
      checks,
      summary: failed.length
        ? failed.length + " checks need attention. " +
          failed.map(x => x.label + ": " + x.detail).join(". ")
        : "All configured frontend and endpoint availability checks passed."
    };

    this.lastReport = report;

    checks.forEach(item => {
      this.log(
        (item.passed ? "PASS: " : "PROBLEM: ") +
        item.label + " - " + item.detail
      );
    });

    this.busy = false;

    if (failed.length) {
      this.status("ATTENTION REQUIRED");

      this.speak(
        "Diagnostic inspection finished. " +
        passed.length + " checks passed and " +
        failed.length + " checks need attention. " +
        report.summary +
        ". I recommend correcting these issues and running " +
        "the diagnostics again."
      );

    } else {
      this.status("CHECKS PASSED");

      this.speak(
        "Diagnostic inspection finished. All " +
        passed.length + " configured checks passed. " +
        "The tested services responded successfully. " +
        "This is not a complete security certification. " +
        "Payment processing, database integrity, administrator " +
        "permissions, vulnerability testing and real payout " +
        "verification still require separate testing."
      );
    }
  },

  readiness() {
    if (!this.lastReport) {
      this.speak(
        "I cannot confirm readiness yet. Please run system diagnostics first."
      );
      return;
    }

    if (this.lastReport.failed > 0) {
      this.speak(
        "The system is not ready for a clean readiness report. " +
        this.lastReport.failed +
        " checks still need attention."
      );
      return;
    }

    this.speak(
      "All checks in my current diagnostic report passed. " +
      "However, I cannot certify that the entire financial system " +
      "is secure or ready for real-money operations until the " +
      "backend, database, payment provider, withdrawals, access " +
      "controls and security tests have also been independently verified."
    );
  }
};

// Connect the visible controls.
function gpStartListening() {
  GPRobot.listen();
}

function gpStopListening() {
  GPRobot.stopListening();
}

function gpRunDiagnostics() {
  GPRobot.diagnostics();
}

function gpSendCommand() {
  const input = document.getElementById("robotCommand");
  const command = input.value;
  input.value = "";
  GPRobot.command(command);
}

// Welcome message.
GPRobot.log("Global Pilgrim AI initialized.");

}
{
    
/* ======================================
 GLOBAL PILGRIM TERMINAL ENGINE
====================================== */

const GPTerminal = {

  api: "",

  voice: null,

  devices: [],

  output(text, type = "normal") {
    const consoleBox = document.getElementById("gpConsole");
    const line = document.createElement("div");

    line.style.color =
      type === "critical" ? "#ff6262" :
      type === "warning" ? "#e8bd55" : "#00e6a0";

    line.textContent =
      "[" + new Date().toLocaleTimeString() + "] " + text;

    consoleBox.appendChild(line);
    consoleBox.scrollTop = consoleBox.scrollHeight;

    if (window.GPRobot) {
      GPRobot.log("TERMINAL: " + text);
    }
  },

  speak(text) {
    if (window.GPRobot) {
      GPRobot.speak(text);
    } else if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = "en-NG";
      window.speechSynthesis.speak(speech);
    }
  },

  async request(path, options = {}) {
    const response = await fetch(this.api + path, {
      ...options,
      credentials: "include",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Backend request failed.");
    }

    return data;
  },

  async refresh() {
    this.output("Checking Global Pilgrim monitoring services.");

    try {
      const data = await this.request("/api/security/overview");

      document.getElementById("gpNetStatus").textContent =
        data.networkStatus || "UNKNOWN";

      document.getElementById("gpDeviceCount").textContent =
        Number(data.deviceCount || 0);

      document.getElementById("gpAlertCount").textContent =
        Number(data.alertCount || 0);

      document.getElementById("gpServerStatus").textContent =
        data.serverStatus || "UNKNOWN";

      document.getElementById("gpSummary").textContent =
        JSON.stringify(data, null, 2);

      this.output("Monitoring overview received.");

    } catch (error) {
      this.output("Monitoring service unavailable: " + error.message,
        "warning");

      this.speak("The monitoring service is not responding.");
    }
  },

  async scan() {
    this.output("Requesting an authorised network inventory scan.");

    try {
      const result = await this.request(
        "/api/security/scan",
        {
          method: "POST",
          body: JSON.stringify({
            scope: "registered_networks",
            authorisedOnly: true
          })
        }
      );

      this.output(
        "Network scan request completed: " +
        (result.message || "Results received.")
      );

      await this.loadDevices();

    } catch (error) {
      this.output("Network scan failed: " + error.message,
        "warning");
    }
  },

  async loadDevices() {
    try {
      const data = await this.request("/api/security/devices");

      this.devices = data.devices || [];

      const tbody = document.getElementById("gpDeviceRows");
      tbody.replaceChildren();

      this.devices.forEach(device => {
        const tr = document.createElement("tr");

        const fields = [
          device.name || "Unknown",
          device.type || "Unknown",
          device.ip || "Unavailable",
          device.network || "Unknown",
          device.status || "Unknown",
          device.lastSeen || "Unknown"
        ];

        fields.forEach(value => {
          const td = document.createElement("td");
          td.textContent = value;
          tr.appendChild(td);
        });

        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        button.textContent = "Isolate";
        button.className = "danger-button";

        button.onclick = () => this.isolateDevice(device.id);

        actionCell.appendChild(button);
        tr.appendChild(actionCell);
        tbody.appendChild(tr);
      });

      if (!this.devices.length) {
        tbody.innerHTML =
          '<tr><td colspan="7">No registered devices found.</td></tr>';
      }

      this.output(
        this.devices.length + " authorised devices loaded."
      );

    } catch (error) {
      this.output("Device inventory unavailable: " + error.message,
        "warning");
    }
  },

  async isolateDevice(id) {
    if (!id) return;

    const confirmed = window.confirm(
      "Request administrator-authorised network isolation " +
      "for this device? This will disconnect its network access " +
      "if the network controller supports it."
    );

    if (!confirmed) return;

    try {
      const result = await this.request(
        "/api/security/devices/" +
        encodeURIComponent(id) + "/isolate",
        {
          method: "POST",
          body: JSON.stringify({
            reason: "Administrator-approved security isolation"
          })
        }
      );

      this.output(
        result.message || "Isolation request submitted.",
        "warning"
      );

      this.speak(
        "The device isolation request has been submitted. " +
        "Please verify the network controller's response."
      );

    } catch (error) {
      this.output("Isolation request failed: " + error.message,
        "critical");
    }
  },

  async loadEvents() {
    try {
      const data = await this.request("/api/security/events");
      const events = data.events || [];
      const container = document.getElementById("gpEvents");

      container.replaceChildren();

      events.forEach(event => {
        const div = document.createElement("div");

        div.className =
          "event " +
          (event.severity === "critical" ? "critical" :
           event.severity === "warning" ? "warning" : "normal");

        div.textContent =
          (event.time || "") + " | " +
          (event.severity || "info").toUpperCase() + " | " +
          (event.message || "Security event");

        container.appendChild(div);
      });

      this.output(events.length + " security events received.");

    } catch (error) {
      this.output("Event service unavailable: " + error.message,
        "warning");
    }
  },

  async loadHardware() {
    try {
      const data = await this.request("/api/security/hardware");

      document.getElementById("gpHardware").textContent =
        JSON.stringify(data, null, 2);

      this.output("Hardware inventory loaded.");

    } catch (error) {
      this.output("Hardware information unavailable: " + error.message,
        "warning");
    }
  },

  async loadRadio() {
    try {
      const data = await this.request("/api/security/radio");

      document.getElementById("gpRadioStatus").textContent =
        JSON.stringify(data, null, 2);

      this.output("Radio and TV receiver status received.");

    } catch (error) {
      this.output("Receiver service unavailable: " + error.message,
        "warning");
    }
  },

  setStream() {
    const value =
      document.getElementById("gpStreamUrl").value.trim();

    let url;

    try {
      url = new URL(value);
    } catch (_) {
      this.output("Invalid video stream address.", "warning");
      return;
    }

    if (url.protocol !== "https:") {
      this.output("Only secure HTTPS video sources are accepted.",
        "warning");
      return;
    }

    const video = document.getElementById("gpLiveVideo");
    video.src = url.href;
    video.load();

    video.play().catch(() => {
      this.output(
        "Stream connected. Press play if browser autoplay is blocked."
      );
    });

    this.output("Authorised video stream configured.");
  },

  showTab(name) {
    const tabs = [
      "overview", "devices", "satellite",
      "radio", "hardware", "events"
    ];

    tabs.forEach(tab => {
      document.getElementById("gpTab" +
        tab.charAt(0).toUpperCase() + tab.slice(1)
      ).hidden = tab !== name;
    });
  },

  minimize() {
    document.getElementById("gp-terminal")
      .classList.toggle("minimized");
  },

  maximize() {
    document.getElementById("gp-terminal")
      .classList.toggle("maximized");

    document.getElementById("gp-terminal")
      .classList.remove("minimized");
  },

  closeView() {
    document.getElementById("gp-terminal").style.display = "none";
  },

  listen() {
    const Recognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!Recognition) {
      this.speak("Voice recognition is unavailable.");
      return;
    }

    if (this.voice) this.voice.stop();

    this.voice = new Recognition();
    this.voice.lang = "en-NG";
    this.voice.continuous = false;

    this.voice.onresult = event => {
      const command =
        event.results[0][0].transcript;

      this.output("VOICE: " + command);
      this.command(command);
    };

    this.voice.start();
    this.speak("Terminal voice control activated.");
  },

  stopVoice() {
    if (this.voice) this.voice.stop();
    this.speak("Voice control stopped.");
  },

  async command(text) {
    const command = String(text).toLowerCase().trim();

    if (command === "help") {
      this.output(
        "COMMANDS: HELP, STATUS, SCAN, DEVICES, EVENTS, " +
        "HARDWARE, RADIO, TV, STREAM, STOP VOICE."
      );
      return;
    }

    if (command.includes("status")) return this.refresh();

    if (command.includes("scan"))
      return this.scan();

    if (command.includes("device"))
      return this.loadDevices();

    if (command.includes("event") ||
        command.includes("threat"))
      return this.loadEvents();

    if (command.includes("hardware") ||
        command.includes("motherboard") ||
        command.includes("cpu") ||
        command.includes("ram"))
      return this.loadHardware();

    if (command.includes("radio") ||
        command.includes("television") ||
        command === "tv")
      return this.loadRadio();

    if (command.includes("satellite") ||
        command.includes("camera") ||
        command.includes("video"))
      return this.showTab("satellite");

    if (command.includes("help me") ||
        command.includes("what are you doing")) {
      return this.speak(
        "I am monitoring authorised Global Pilgrim networks, " +
        "devices, security events, hardware reports and " +
        "communications equipment."
      );
    }

    this.output(
      "Command not recognised. Type HELP for supported commands.",
      "warning"
    );
  },

  execute() {
    const input = document.getElementById("gpTerminalCommand");
    const command = input.value;
    input.value = "";
    this.command(command);
  }
};

// Initialise terminal.
GPTerminal.output("Global Pilgrim terminal ready.");
GPTerminal.refresh();

}
{
    
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const os = require("os");
const si = require("systeminformation");
const crypto = require("crypto");

const app = express();
app.use(express.json({ limit: "1mb" }));

const PORT = process.env.PORT || 8000;
const ADMIN_TOKEN = process.env.GP_SECURITY_ADMIN_TOKEN;

const db = new sqlite3.Database("./global_pilgrim_security.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS devices (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      ip TEXT,
      network TEXT,
      status TEXT DEFAULT 'registered',
      last_seen TEXT,
      authorized INTEGER DEFAULT 0,
      quarantine_reason TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS security_events (
      id TEXT PRIMARY KEY,
      event_type TEXT NOT NULL,
      severity TEXT NOT NULL,
      message TEXT NOT NULL,
      device_id TEXT,
      created_at TEXT NOT NULL
    )
  `);
});

function now() {
  return new Date().toISOString();
}

function adminOnly(req, res, next) {
  if (!ADMIN_TOKEN) {
    return res.status(503).json({
      error: "Administrator token is not configured."
    });
  }

  const supplied = req.headers.authorization || "";
  const expected = `Bearer ${ADMIN_TOKEN}`;

  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);

  if (
    a.length !== b.length ||
    !crypto.timingSafeEqual(a, b)
  ) {
    return res.status(401).json({
      error: "Administrator authentication required."
    });
  }

  next();
}

function addEvent(type, severity, message, deviceId = null) {
  db.run(
    `INSERT INTO security_events
    (id, event_type, severity, message, device_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      crypto.randomUUID(),
      type,
      severity,
      message,
      deviceId,
      now()
    ]
  );
}

app.get("/api/health", (req, res) => {
  res.json({
    service: "GLOBAL PILGRIM SECURITY TERMINAL",
    status: "online",
    time: now()
  });
});

app.get("/api/security/overview", adminOnly, (req, res) => {
  db.all("SELECT * FROM devices", [], (err, devices) => {
    if (err) return res.status(500).json({ error: err.message });

    db.all(
      "SELECT * FROM security_events WHERE severity IN ('high','critical')",
      [],
      (eventError, alerts) => {
        if (eventError) {
          return res.status(500).json({ error: eventError.message });
        }

        res.json({
          network: "registered_inventory",
          devices: devices.length,
          authorized_devices: devices.filter(d => d.authorized).length,
          quarantined_devices: devices.filter(
            d => d.status === "quarantined"
          ).length,
          security_alerts: alerts.length,
          server: "online",
          time: now()
        });
      }
    );
  });
});

app.post("/api/security/devices/register", adminOnly, (req, res) => {
  const {
    id, name, type, ip, network, authorized = false
  } = req.body;

  if (!id || !name || !type) {
    return res.status(400).json({
      error: "Device ID, name and type are required."
    });
  }

  db.run(
    `INSERT INTO devices
    (id, name, type, ip, network, status, last_seen, authorized)
    VALUES (?, ?, ?, ?, ?, 'registered', ?, ?)`,
    [
      id, name, type, ip || null, network || null,
      now(), authorized ? 1 : 0
    ],
    function (err) {
      if (err) {
        return res.status(409).json({
          error: "Could not register device. Check its ID."
        });
      }

      addEvent("device_registered", "info", `Registered ${name}`, id);

      res.json({
        success: true,
        device_id: id
      });
    }
  );
});

app.get("/api/security/devices", adminOnly, (req, res) => {
  db.all(
    "SELECT * FROM devices ORDER BY name",
    [],
    (err, devices) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ devices });
    }
  );
});

app.post("/api/security/scan", adminOnly, (req, res) => {
  if (
    req.body.scope !== "registered_networks" ||
    req.body.authorisedOnly !== true
  ) {
    return res.status(400).json({
      error: "Only authorized registered-inventory checks are allowed."
    });
  }

  db.all(
    "SELECT id FROM devices WHERE authorized=1",
    [],
    (err, devices) => {
      if (err) return res.status(500).json({ error: err.message });

      db.run(
        "UPDATE devices SET last_seen=? WHERE authorized=1",
        [now()]
      );

      addEvent(
        "inventory_check",
        "info",
        `Checked ${devices.length} registered authorized devices.`
      );

      res.json({
        success: true,
        devices_checked: devices.length,
        scan_type: "registered_inventory_check",
        message: "Inventory check completed; no network probing performed."
      });
    }
  );
});

app.post(
  "/api/security/devices/:id/isolate",
  adminOnly,
  (req, res) => {
    const reason = String(req.body.reason || "").trim();

    if (reason.length < 5 || reason.length > 500) {
      return res.status(400).json({
        error: "Provide a reason between 5 and 500 characters."
      });
    }

    db.get(
      "SELECT * FROM devices WHERE id=?",
      [req.params.id],
      (err, device) => {
        if (err) return res.status(500).json({ error: err.message });

        if (!device) {
          return res.status(404).json({ error: "Device not found." });
        }

        if (!device.authorized) {
          return res.status(403).json({
            error: "Device is not authorized for administration."
          });
        }

        db.run(
          `UPDATE devices
           SET status='quarantine_requested', quarantine_reason=?
           WHERE id=?`,
          [reason, device.id]
        );

        addEvent(
          "quarantine_requested",
          "high",
          `Quarantine requested: ${reason}`,
          device.id
        );

        res.json({
          success: true,
          status: "quarantine_requested",
          message: "Request recorded. A firewall or network controller must execute isolation."
        });
      }
    );
  }
);

app.get("/api/security/events", adminOnly, (req, res) => {
  db.all(
    "SELECT * FROM security_events ORDER BY created_at DESC LIMIT 100",
    [],
    (err, events) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ events });
    }
  );
});

app.get("/api/security/hardware", adminOnly, async (req, res) => {
  try {
    const [
      cpu,
      memory,
      graphics,
      system,
      disks
    ] = await Promise.all([
      si.cpu(),
      si.mem(),
      si.graphics(),
      si.system(),
      si.fsSize()
    ]);

    res.json({
      hostname: os.hostname(),
      operating_system: `${os.type()} ${os.release()}`,
      architecture: os.arch(),
      processor: cpu.brand,
      cpu_cores: cpu.cores,
      ram_total_gb: Number(
        (memory.total / 1024 ** 3).toFixed(2)
      ),
      ram_free_gb: Number(
        (memory.available / 1024 ** 3).toFixed(2)
      ),
      motherboard: {
        manufacturer: system.manufacturer,
        model: system.model
      },
      graphics: graphics.controllers,
      storage: disks.map(d => ({
        filesystem: d.fs,
        size_gb: Number((d.size / 1024 ** 3).toFixed(2)),
        used_percent: d.use
      })),
      monitoring: "server_hardware_information"
    });
  } catch (error) {
    res.status(500).json({
      error: "Hardware information unavailable.",
      detail: error.message
    });
  }
});

app.get("/api/security/radio", adminOnly, (req, res) => {
  res.json({
    status: "not_connected",
    receiver: null,
    transmitter: null,
    television: null,
    message: "Connect authorized radio hardware or a licensed broadcast provider."
  });
});

app.get("/api/security/stream-status", adminOnly, (req, res) => {
  res.json({
    status: "awaiting_authorized_stream",
    camera: null,
    satellite: null,
    message: "Connect an authorized camera or satellite streaming provider."
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("GLOBAL PILGRIM SECURITY TERMINAL");
  console.log(`Server running on port ${PORT}`);
});
'npm init -y
'npm install express sqlite3 systeminformation'
export GP_SECURITY_ADMIN_TOKEN="YOUR_LONG_RANDOM_SECRET"
'node server.js
}
{
    
async request(path, options = {}) {
  const token = window.GP_AUTH_TOKEN;

  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? {
        Authorization: `Bearer ${token}`
      } : {}),
      ...(options.headers || {})
    },
    cache: "no-store"
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Global Pilgrim server error");
  }

  return result;
}

}
}

load();
$('#loginAcct').value = '3855158987';
$('#loginPw').value = 'GPB2024';
$('#menuBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
window.addEventListener('resize', () => { $('#menuBtn').style.display = window.innerWidth <= 900 ? 'inline-flex' : 'none'; });
$('#menuBtn').style.display = window.innerWidth <= 900 ? 'inline-flex' : 'none';
