'use client';

import { formatIndian } from '../../lib/bill';

function Field({ label, value, onChange, placeholder, className = '', type = 'text' }) {
  return (
    <label className={`field ${className}`}>
      <span className="field-label">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function Area({ label, value, onChange, rows = 2, className = '' }) {
  return (
    <label className={`field ${className}`}>
      <span className="field-label">{label}</span>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export default function BillForm({ data, onChange, computed }) {
  const set = (key) => (value) => onChange({ ...data, [key]: value });

  const setItem = (index, key, value) => {
    const items = data.items.map((it, i) => (i === index ? { ...it, [key]: value } : it));
    onChange({ ...data, items });
  };

  const addItem = () => {
    onChange({
      ...data,
      items: [
        ...data.items,
        { product: '', hsn: '', uom: 'QTLS', qty: '1.00', rate: '' },
      ],
    });
  };

  const removeItem = (index) => {
    if (data.items.length === 1) return;
    onChange({ ...data, items: data.items.filter((_, i) => i !== index) });
  };

  return (
    <div className="form">
      <section className="card">
        <h2>Company</h2>
        <div className="grid">
          <Field label="Company name" value={data.companyName} onChange={set('companyName')} className="span-2" />
          <Field label="Address" value={data.address} onChange={set('address')} className="span-2" />
          <Field label="GSTIN" value={data.gstin} onChange={set('gstin')} />
          <div className="grid grid-2">
            <Field label="State" value={data.state} onChange={set('state')} />
            <Field label="State code" value={data.stateCode} onChange={set('stateCode')} />
          </div>
          <Field label="Document title" value={data.docTitle} onChange={set('docTitle')} className="span-2" />
        </div>
      </section>

      <section className="card">
        <h2>Bill details</h2>
        <div className="grid">
          <Field label="Bill No" value={data.billNo} onChange={set('billNo')} />
          <Field label="Date" value={data.date} onChange={set('date')} placeholder="DD.MM.YYYY" />
          <Field label="Vehicle No" value={data.vehicleNo} onChange={set('vehicleNo')} />
          <Field label="From GSTIN" value={data.fromGstin} onChange={set('fromGstin')} />
        </div>
      </section>

      <section className="card">
        <h2>Bill to party</h2>
        <div className="grid">
          <Field label="Party name" value={data.partyName} onChange={set('partyName')} className="span-2" />
          <Area
            label="Party address (one line each, max 2 lines fit the box)"
            value={data.partyAddress}
            onChange={set('partyAddress')}
            className="span-2"
          />
          <Field label="Party GSTIN" value={data.partyGstin} onChange={set('partyGstin')} />
          <div className="grid grid-2">
            <Field label="Party state" value={data.partyState} onChange={set('partyState')} />
            <Field label="State code" value={data.partyStateCode} onChange={set('partyStateCode')} />
          </div>
        </div>
      </section>

      <section className="card">
        <h2>Note and agent</h2>
        <div className="grid">
          <Field label="Note line" value={data.noteText} onChange={set('noteText')} className="span-2" />
          <Field label="From / To line" value={data.fromToText} onChange={set('fromToText')} className="span-2" />
          <Field label="Agent" value={data.agent} onChange={set('agent')} />
        </div>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>Items</h2>
          <button type="button" className="btn ghost" onClick={addItem}>
            + Add item
          </button>
        </div>
        <div className="items">
          <div className="item-head">
            <span>Product</span>
            <span>HSN</span>
            <span>UOM</span>
            <span>QTY</span>
            <span>Rate</span>
            <span>Amount</span>
            <span />
          </div>
          {data.items.map((it, i) => {
            const row = computed.rows[i];
            return (
              <div className="item-row" key={i}>
                <input
                  aria-label="Product"
                  value={it.product}
                  onChange={(e) => setItem(i, 'product', e.target.value)}
                />
                <input aria-label="HSN" value={it.hsn} onChange={(e) => setItem(i, 'hsn', e.target.value)} />
                <input aria-label="UOM" value={it.uom} onChange={(e) => setItem(i, 'uom', e.target.value)} />
                <input
                  aria-label="QTY"
                  inputMode="decimal"
                  value={it.qty}
                  onChange={(e) => setItem(i, 'qty', e.target.value)}
                />
                <input
                  aria-label="Rate"
                  inputMode="decimal"
                  value={it.rate}
                  onChange={(e) => setItem(i, 'rate', e.target.value)}
                />
                <span className="item-amount">{row ? row.amount : ''}</span>
                <button
                  type="button"
                  className="btn icon"
                  title="Remove item"
                  disabled={data.items.length === 1}
                  onClick={() => removeItem(i)}
                >
                  x
                </button>
              </div>
            );
          })}
        </div>
        <div className="items-total">
          Total Value: <strong>{computed.totalText}/-</strong>
          <span className="hint">({computed.total ? formatIndian(computed.total, 2) : '0.00'})</span>
        </div>
        <p className="hint">Amount is calculated as QTY x Rate. Amount in words is filled automatically.</p>
      </section>

      <section className="card">
        <h2>Signature and footer</h2>
        <div className="grid">
          <Field label="Signature heading" value={data.forText} onChange={set('forText')} />
          <Field label="Signatory line" value={data.signText} onChange={set('signText')} />
          <Field label="Footer note" value={data.footerText} onChange={set('footerText')} className="span-2" />
        </div>
      </section>
    </div>
  );
}
