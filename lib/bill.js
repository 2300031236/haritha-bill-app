// Formatting and calculation helpers for the Bill of Supply.

export function formatIndian(value, decimals) {
  const n = typeof value === 'number' ? value : parseFloat(value);
  if (!isFinite(n)) return '';
  const neg = n < 0;
  let s;
  if (decimals != null) {
    s = Math.abs(n).toFixed(decimals);
  } else {
    s = String(Math.round(Math.abs(n) * 100) / 100);
  }
  let [intPart, frac] = s.split('.');
  let last3 = intPart.slice(-3);
  let rest = intPart.slice(0, -3);
  if (rest) {
    rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    last3 = ',' + last3;
  }
  const out = (rest || '') + last3 + (frac ? '.' + frac : '');
  return (neg ? '-' : '') + out;
}

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen',
  'Eighteen', 'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigits(n) {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return TENS[t] + (o ? ' ' + ONES[o] : '');
}

function threeDigits(n) {
  const h = Math.floor(n / 100);
  const r = n % 100;
  let out = '';
  if (h) out += ONES[h] + ' Hundred';
  if (r) out += (out ? ' ' : '') + twoDigits(r);
  return out;
}

function integerToWords(n) {
  if (n === 0) return 'Zero';
  const parts = [];
  const crore = Math.floor(n / 10000000);
  n = n % 10000000;
  const lakh = Math.floor(n / 100000);
  n = n % 100000;
  const thousand = Math.floor(n / 1000);
  n = n % 1000;
  if (crore) parts.push(integerToWords(crore) + ' Crore');
  if (lakh) parts.push(twoDigits(lakh) + ' Lakh');
  if (thousand) parts.push(twoDigits(thousand) + ' Thousand');
  if (n) parts.push(threeDigits(n));
  return parts.join(' ');
}

export function amountInWords(amount) {
  const value = isFinite(amount) ? Math.abs(amount) : 0;
  const rupees = Math.floor(value + 1e-9);
  const paise = Math.round((value - rupees) * 100);
  let out = integerToWords(rupees) + ' Rupees';
  if (paise > 0) out += ' and ' + twoDigits(paise) + ' Paise';
  out += ' Only';
  return (amount < 0 ? 'Minus ' : '') + out;
}

export function computeBill(data) {
  const rows = data.items.map((it, i) => {
    const qty = parseFloat(it.qty);
    const rate = parseFloat(it.rate);
    const amount =
      isFinite(qty) && isFinite(rate) ? Math.round(qty * rate * 100) / 100 : NaN;
    return {
      sno: i + 1,
      product: it.product,
      hsn: it.hsn,
      uom: it.uom,
      qty: isFinite(qty) ? formatIndian(qty, 2) : it.qty || '',
      rate: isFinite(rate) ? formatIndian(rate) : it.rate || '',
      amount: isFinite(amount) ? formatIndian(amount) : '',
      amountNum: isFinite(amount) ? amount : 0,
    };
  });
  const total = Math.round(rows.reduce((s, r) => s + r.amountNum, 0) * 100) / 100;
  const addressLines = String(data.partyAddress || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  return {
    rows,
    total,
    totalText: formatIndian(total),
    wordsText: 'Amount in words: ' + amountInWords(total),
    addressLines,
    gstLine: `From GST: ${data.fromGstin} | To GST: ${data.partyGstin}`,
    transportLine: `Transport: ${data.vehicleNo}  |  Agent: ${data.agent}`,
    stateLine: `GSTIN: ${data.gstin}  |  State: ${data.state}, Code: ${data.stateCode}`,
  };
}
