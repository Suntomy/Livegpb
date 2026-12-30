/* Global Pilgrim Bank dashboard frontend.
   All financial instructions are recorded as requests; livefeed real funds are moved. */
{
const STORE_KEY = 'gpb_live_state_v3';

const BANKS = [
  { code: '999', name: 'Global Pilgrim Bank' },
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
  const txn = { serial: 'SN' + (state.counters.serial++), id: 'TXN-' + uid('').slice(0, 10), type: 'WALLET', dir, amount: amt, party: 'WALLET ENGINE / ' + asset, channel: 'INTERNAL'  
}
{
const API = "/api";
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let state = {customers:[],accounts:[],transactions:[],businesses:[],employees:[],departments:[],integrations:[],networks:[],audit:[],support:[],trades:[],settings:{}};
let currentUser = null;

async function api(path, options={}) {
  const res = await fetch(API + path, {credentials:"same-origin", headers:{"Content-Type":"application/json", ...(options.headers||{})}, ...options});
  const data = await res.json().catch(()=>({error:"The server returned an unreadable response."}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}
function notice(message, error=false) {
  const el=$("#notice"); el.textContent=message; el.classList.remove("hidden","error-notice");
  if(error) el.classList.add("error-notice");
  clearTimeout(notice.timer); notice.timer=setTimeout(()=>el.classList.add("hidden"),5000);
}
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function money(v,c="NGN"){try{return new Intl.NumberFormat("en-NG",{style:"currency",currency:c,maximumFractionDigits:2}).format(Number(v)||0)}catch{return `${c} ${Number(v)||0}`}}
function date(v){return v?new Date(v).toLocaleString():"—";}
function badge(s){const cls=String(s||"Pending").toLowerCase();return `<span class="status-pill ${esc(cls)}">${esc(s||"Pending")}</span>`;}
function showScreen(name){$("#coverView").classList.toggle("hidden",name!=="cover");$("#loginView").classList.toggle("hidden",name!=="login");$("#appView").classList.toggle("hidden",name!=="app");}
function showPage(page){
  $$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));
  $$(".nav-item[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  const btn=$(`.nav-item[data-page="${page}"]`);
  $("#pageTitle").textContent=btn?btn.textContent.trim().replace(/^[^\w]+/,""):page;
  $("#pageEyebrow").textContent="GLOBAL PILGRIM BANK · ADMIN";
  $("#sidebar").classList.remove("open");
  renderPage(page);
}
function renderPage(page){
  const map={overview:renderOverview,customers:renderCustomers,accounts:renderAccounts,transactions:renderTransactions,business:renderBusinesses,payroll:renderPayroll,security:renderSecurity,terminal:renderTerminal,integrations:renderIntegrations,networks:renderNetworks,support:renderSupport,settings:renderSettings};
  if(map[page]) map[page]();
}
async function refreshState(){
  const data=await api("/state");
  state={...state,...data};
  renderPage(($(".page.active")?.id||"page-overview").replace("page-",""));
}
function renderOverview(){
  $("#statCustomers").textContent=state.customers.length;
  $("#statAccounts").textContent=state.accounts.length;
  $("#statPending").textContent=[...state.accounts,...state.transactions].filter(x=>x.status==="Pending").length;
  $("#statTransactions").textContent=state.transactions.length;
  $("#recentActivity").innerHTML=(state.audit||[]).slice(0,7).map(a=>`<div class="activity-item"><i class="activity-dot"></i><div><b>${esc(a.event)}</b><small>${esc(a.details||"") } · ${date(a.createdAt)}</small></div></div>`).join("")||'<p class="muted">No activity recorded yet.</p>';
}
function renderCustomers(){
 const q=($("#customerSearch").value||"").toLowerCase(), st=$("#customerStatusFilter").value;
 $("#customersTable").innerHTML=state.customers.filter(c=>(!st||c.status===st)&&[c.firstName,c.lastName,c.email,c.phone,c.customerId].join(" ").toLowerCase().includes(q)).map(c=>`<tr><td><strong>${esc(c.firstName)} ${esc(c.lastName)}</strong></td><td>${esc(c.customerId)}</td><td>${esc(c.email||"—")}<br>${esc(c.phone||"")}</td><td>${esc(c.accountType||"Personal")}</td><td>${badge(c.status)}</td><td><button class="table-action" data-edit-customer="${esc(c.id)}">Edit</button><button class="table-action danger" data-delete-customer="${esc(c.id)}">Delete</button></td></tr>`).join("")||'<tr><td colspan="6">No customer records found.</td></tr>';
}
function renderAccounts(){
 const q=($("#accountSearch").value||"").toLowerCase(),st=$("#accountStatusFilter").value;
 $("#accountsTable").innerHTML=state.accounts.filter(a=>(!st||a.status===st)&&[a.accountNumber,a.customerName,a.customerId].join(" ").toLowerCase().includes(q)).map(a=>`<tr><td><strong>${esc(a.accountNumber)}</strong></td><td>${esc(a.customerName)}</td><td>${esc(a.type)}</td><td>${esc(a.currency)}</td><td>${badge(a.status)}</td><td>${date(a.createdAt)}</td><td><button class="table-action" data-account-status="${esc(a.id)}" data-status="${a.status==="Active"?"Suspended":"Active"}">${a.status==="Active"?"Suspend":"Activate"}</button></td></tr>`).join("")||'<tr><td colspan="7">No account records found.</td></tr>';
 $("#accountCustomer").innerHTML=state.customers.map(c=>`<option value="${esc(c.id)}">${esc(c.firstName)} ${esc(c.lastName)} · ${esc(c.customerId)}</option>`).join("");
}
function renderTransactions(){
 const q=($("#transactionSearch").value||"").toLowerCase(),st=$("#transactionStatusFilter").value;
 $("#transactionsTable").innerHTML=state.transactions.filter(t=>(!st||t.status===st)&&[t.reference,t.sender,t.recipient,t.type].join(" ").toLowerCase().includes(q)).map(t=>`<tr><td><strong>${esc(t.reference)}</strong></td><td>${esc(t.type)}</td><td>${esc(t.sender)}<br>→ ${esc(t.recipient)}</td><td>${money(t.amount,t.currency)}</td><td>${date(t.createdAt)}</td><td>${badge(t.status)}</td><td>${t.status==="Pending"?`<button class="table-action" data-review="${esc(t.id)}" data-status="Approved">Approve</button><button class="table-action danger" data-review="${esc(t.id)}" data-status="Rejected">Reject</button>`:"—"}</td></tr>`).join("")||'<tr><td colspan="7">No transaction requests found.</td></tr>';
}
function renderBusinesses(){const q=($("#businessSearch").value||"").toLowerCase();$("#businessTable").innerHTML=state.businesses.filter(b=>[b.name,b.email,b.registrationId].join(" ").toLowerCase().includes(q)).map(b=>`<tr><td><strong>${esc(b.name)}</strong></td><td>${esc(b.registrationId||"—")}</td><td>${esc(b.email||"—")}<br>${esc(b.phone||"")}</td><td>${esc(b.type)}</td><td>${badge(b.status)}</td><td><button class="table-action" data-delete-business="${esc(b.id)}">Delete</button></td></tr>`).join("")||'<tr><td colspan="6">No businesses added.</td></tr>';}
function renderPayroll(){
 const q=($("#employeeSearch").value||"").toLowerCase();
 $("#employeesTable").innerHTML=state.employees.filter(e=>[e.name,e.department,e.phone,e.email].join(" ").toLowerCase().includes(q)).map(e=>`<tr><td><strong>${esc(e.name)}</strong></td><td>${esc(e.department)}</td><td>${esc(e.position||"—")}</td><td>${esc(e.bankName||"—")}<br>${esc(e.accountNumber||"")}</td><td>${money(e.amount,"NGN")}</td><td><button class="table-action" data-payroll="${esc(e.id)}">Prepare payment</button><button class="table-action danger" data-delete-employee="${esc(e.id)}">Delete</button></td></tr>`).join("")||'<tr><td colspan="6">No employee records.</td></tr>';
 $("#departmentList").innerHTML=state.departments.map(d=>`<span class="tag">${esc(d.name)}</span>`).join("");
 $("#departments").innerHTML=state.departments.map(d=>`<option value="${esc(d.name)}">`).join("");
}
function renderSecurity(){
 $("#auditCount").textContent=state.audit.length;
 $("#auditTable").innerHTML=state.audit.map(a=>`<tr><td>${date(a.createdAt)}</td><td>${esc(a.event)}</td><td>${esc(a.actor||"Administrator")}</td><td>${esc(a.details||"")}</td></tr>`).join("")||'<tr><td colspan="4">No audit events.</td></tr>';
}
function renderTerminal(){$("#tradeList").innerHTML=state.trades.map(t=>`<div class="activity-item"><i class="activity-dot"></i><div><b>${esc(t.side)} ${esc(t.instrument)} · ${esc(t.quantity)}</b><small>${esc(t.orderType)} · ${badge(t.status)} · ${date(t.createdAt)}</small></div></div>`).join("")||'<p class="muted">No trade requests recorded.</p>';}
function renderIntegrations(){$("#integrationsTable").innerHTML=state.integrations.map(i=>`<tr><td><strong>${esc(i.name)}</strong></td><td>${esc(i.category)}</td><td>${esc(i.environment)}</td><td>${badge(i.status)}</td><td><button class="table-action" data-integration-status="${esc(i.id)}">Update status</button><button class="table-action danger" data-delete-integration="${esc(i.id)}">Delete</button></td></tr>`).join("")||'<tr><td colspan="5">No integrations registered.</td></tr>';}
function renderNetworks(){const q=($("#networkSearch").value||"").toLowerCase();$("#networksTable").innerHTML=state.networks.filter(n=>[n.name,n.category,n.country].join(" ").toLowerCase().includes(q)).map(n=>`<tr><td><strong>${esc(n.name)}</strong></td><td>${esc(n.category)}</td><td>${esc(n.country)}</td><td>${esc(n.reference||"—")}</td><td><button class="table-action danger" data-delete-network="${esc(n.id)}">Delete</button></td></tr>`).join("")||'<tr><td colspan="5">No directory entries.</td></tr>';}
function renderSupport(){$("#supportTable").innerHTML=state.support.map(s=>`<tr><td>${esc(s.customer||"Customer")}</td><td>${esc(s.message)}</td><td>${date(s.createdAt)}</td><td>${badge(s.status)}</td><td><button class="table-action" data-reply="${esc(s.id)}">Reply / view</button></td></tr>`).join("")||'<tr><td colspan="5">No customer messages.</td></tr>';}
function renderSettings(){const f=$("#settingsForm");Object.entries(state.settings||{}).forEach(([k,v])=>{if(f.elements[k]){if(f.elements[k].type==="checkbox")f.elements[k].checked=!!v;else f.elements[k].value=v;}});}
async function saveRecord(path,body){await api(path,{method:"POST",body:JSON.stringify(body)});await refreshState();notice("Saved successfully.");}
function formData(form){return Object.fromEntries(new FormData(form).entries());}
function openModal(id){const d=$("#"+id);if(id==="accountModal")renderAccounts();d.showModal();}
function closeModals(){$$("dialog[open]").forEach(d=>d.close());}
function csvDownload(name,rows){
 if(!rows?.length){notice("There are no records to export.",true);return;}
 const cols=[...new Set(rows.flatMap(o=>Object.keys(o)))];
 const csv=[cols.join(","),...rows.map(r=>cols.map(c=>`"${String(r[c]??"").replace(/"/g,'""')}"`).join(","))].join("\r\n");
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"})),a=document.createElement("a");a.href=url;a.download=`global-pilgrim-${name}-${new Date().toISOString().slice(0,10)}.csv`;a.click();URL.revokeObjectURL(url);
}
async function boot(){
 $("#enterPlatform").addEventListener("click",async()=>{showScreen("login");$("#username").focus();});
 $("#backToCover").addEventListener("click",()=>showScreen("cover"));
 $("#loginForm").addEventListener("submit",async e=>{e.preventDefault();$("#loginError").textContent="";try{const d=await api("/login",{method:"POST",body:JSON.stringify({username:$("#username").value,password:$("#password").value})});currentUser=d.user;$("#adminLabel").textContent=currentUser.username;showScreen("app");await refreshState();showPage("overview");notice("Signed in successfully.");}catch(err){$("#loginError").textContent=err.message;}});
 $("#logoutBtn").addEventListener("click",async()=>{try{await api("/logout",{method:"POST",body:"{}"});}catch{}currentUser=null;showScreen("login");});
 $("#mainNav").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)showPage(b.dataset.page);});
 $("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
 document.body.addEventListener("click",async e=>{
  const p=e.target.closest("[data-page]");if(p&&!p.closest("#mainNav"))showPage(p.dataset.page);
  const m=e.target.closest("[data-modal]");if(m)openModal(m.dataset.modal);
  if(e.target.closest(".close-modal"))closeModals();
  const act=e.target.closest("[data-action]");if(act?.dataset.action==="refresh"){try{await refreshState();notice("Dashboard refreshed.");}catch(err){notice(err.message,true);}}
  const edit=e.target.closest("[data-edit-customer]");if(edit){const c=state.customers.find(x=>x.id===edit.dataset.editCustomer);const f=$("#customerForm");Object.entries(c||{}).forEach(([k,v])=>{if(f.elements[k])f.elements[k].value=v??"";});$("#customerModalTitle").textContent="Edit customer";openModal("customerModal");}
  const del=e.target.closest("[data-delete-customer]");if(del&&confirm("Delete this customer record? Linked account records may remain for audit.")){await api(`/customers/${del.dataset.deleteCustomer}`,{method:"DELETE"});await refreshState();notice("Customer deleted.");}
  const ast=e.target.closest("[data-account-status]");if(ast){await api(`/accounts/${ast.dataset.accountStatus}`,{method:"PATCH",body:JSON.stringify({status:ast.dataset.status})});await refreshState();notice("Account status updated.");}
  const rev=e.target.closest("[data-review]");if(rev){await api(`/transactions/${rev.dataset.review}`,{method:"PATCH",body:JSON.stringify({status:rev.dataset.status})});await refreshState();notice(`Request ${rev.dataset.status.toLowerCase()}. No funds were moved.`);}
  const db=e.target.closest("[data-delete-business]");if(db&&confirm("Delete this business record?")){await api(`/businesses/${db.dataset.deleteBusiness}`,{method:"DELETE"});await refreshState();}
  const de=e.target.closest("[data-delete-employee]");if(de&&confirm("Delete this employee record?")){await api(`/employees/${de.dataset.deleteEmployee}`,{method:"DELETE"});await refreshState();}
  const pr=e.target.closest("[data-payroll]");if(pr){const emp=state.employees.find(x=>x.id===pr.dataset.payroll);await saveRecord("/transactions",{type:"Payroll request",sender:"Global Pilgrim Bank",recipient:`${emp.name} · ${emp.bankName||""} · ${emp.accountNumber||""}`,amount:Number(emp.amount||0),currency:"NGN",notes:`Department: ${emp.department}`,status:"Pending"});showPage("transactions");}
  const di=e.target.closest("[data-delete-integration]");if(di&&confirm("Delete integration record?")){await api(`/integrations/${di.dataset.deleteIntegration}`,{method:"DELETE"});await refreshState();}
  const iu=e.target.closest("[data-integration-status]");if(iu){const i=state.integrations.find(x=>x.id===iu.dataset.integrationStatus);const next=prompt("Enter status (Not connected, Testing, Pending approval):",i?.status||"Not connected");if(next){await api(`/integrations/${i.id}`,{method:"PATCH",body:JSON.stringify({status:next})});await refreshState();}}
  const dn=e.target.closest("[data-delete-network]");if(dn&&confirm("Delete this directory entry?")){await api(`/networks/${dn.dataset.deleteNetwork}`,{method:"DELETE"});await refreshState();}
  const rp=e.target.closest("[data-reply]");if(rp){const s=state.support.find(x=>x.id===rp.dataset.reply);const f=$("#replyForm");f.elements.id.value=s.id;f.elements.reply.value=s.reply||"";openModal("replyModal");}
  const ex=e.target.closest("[data-export]");if(ex){const key=ex.dataset.export;csvDownload(key,state[key]||[]);}
  const audit=e.target.closest("#exportAudit");if(audit)csvDownload("audit",state.audit);
 });
 $("#customerForm").addEventListener("submit",async e=>{e.preventDefault();const d=formData(e.currentTarget);const id=d.id;delete d.id;if(id){await api(`/customers/${id}`,{method:"PATCH",body:JSON.stringify(d)});await refreshState();notice("Customer updated successfully.");}else{await saveRecord("/customers",d);}closeModals();e.currentTarget.reset();$("#customerModalTitle").textContent="Create customer";});
 $("#accountForm").addEventListener("submit",async e=>{e.preventDefault();await saveRecord("/accounts",formData(e.currentTarget));closeModals();e.currentTarget.reset();});
 $("#transactionForm").addEventListener("submit",async e=>{e.preventDefault();await saveRecord("/transactions",formData(e.currentTarget));closeModals();e.currentTarget.reset();});
 $("#businessForm").addEventListener("submit",async e=>{e.preventDefault();await saveRecord("/businesses",formData(e.currentTarget));closeModals();e.currentTarget.reset();});
 $("#employeeForm").addEventListener("submit",async e=>{e.preventDefault();await saveRecord("/employees",formData(e.currentTarget));closeModals();e.currentTarget.reset();});
 $("#integrationForm").addEventListener("submit",async e=>{e.preventDefault();await saveRecord("/integrations",formData(e.currentTarget));closeModals();e.currentTarget.reset();});
 $("#networkForm").addEventListener("submit",async e=>{e.preventDefault();await saveRecord("/networks",formData(e.currentTarget));closeModals();e.currentTarget.reset();});
 $("#departmentForm").addEventListener("submit",async e=>{e.preventDefault();await saveRecord("/departments",{name:e.currentTarget.elements.name.value});e.currentTarget.reset();});
 $("#tradeForm").addEventListener("submit",async e=>{e.preventDefault();await saveRecord("/trades",formData(e.currentTarget));e.currentTarget.reset();});
 $("#replyForm").addEventListener("submit",async e=>{e.preventDefault();const d=formData(e.currentTarget);await api(`/support/${d.id}`,{method:"PATCH",body:JSON.stringify({reply:d.reply,status:"Replied"})});await refreshState();closeModals();});
 $("#settingsForm").addEventListener("submit",async e=>{e.preventDefault();const d=formData(e.currentTarget);d.emailAlerts=e.currentTarget.elements.emailAlerts.checked;d.smsAlerts=e.currentTarget.elements.smsAlerts.checked;await api("/settings",{method:"PUT",body:JSON.stringify(d)});await refreshState();notice("Settings saved.");});
 ["customerSearch","customerStatusFilter","accountSearch","accountStatusFilter","transactionSearch","transactionStatusFilter","businessSearch","employeeSearch","networkSearch"].forEach(id=>$("#"+id)?.addEventListener("input",()=>renderPage(({customerSearch:"customers",customerStatusFilter:"customers",accountSearch:"accounts",accountStatusFilter:"accounts",transactionSearch:"transactions",transactionStatusFilter:"transactions",businessSearch:"business",employeeSearch:"payroll",networkSearch:"networks"})[id])));
 $("#batchPayroll").addEventListener("click",async()=>{if(!state.employees.length)return notice("No employees to include.",true);if(!confirm(`Prepare ${state.employees.length} pending payroll requests?`))return;for(const emp of state.employees){await api("/transactions",{method:"POST",body:JSON.stringify({type:"Payroll request",sender:"Global Pilgrim Bank",recipient:`${emp.name} · ${emp.bankName||""} · ${emp.accountNumber||""}`,amount:Number(emp.amount||0),currency:"NGN",notes:`Batch payroll · ${emp.department}`,status:"Pending"})});}await refreshState();showPage("transactions");notice("Payroll requests prepared for review. No payments sent.");});
 try{const h=await api("/health");$("#serverStatus").textContent="Server online";$(".server-indicator").classList.add("ok");}
 catch{$("#serverStatus").textContent="Server unavailable";}
 // Always show the cover first; no automatic session bypass.
 showScreen("cover");
}
document.addEventListener("DOMContentLoaded",boot);
