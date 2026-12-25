// The printable A4 document. Fixed 1100px design width, matches the reference layout.
export default function BillDocument({ data, computed, pageRef }) {
  return (
    <div className="bd-page" ref={pageRef}>
      <div className="bd-top">{data.companyName}</div>

      <div className="bd-addr">
        <div className="bd-addr1">{data.address}</div>
        <div className="bd-addr2">{computed.stateLine}</div>
      </div>

      <div className="bd-title">{data.docTitle}</div>

      <div className="bd-boxes">
        <div className="bd-box bd-box-left">
          <div className="bd-box-head">Bill Details</div>
          <div className="bd-line">Bill No: {data.billNo}</div>
          <div className="bd-line">Date: {data.date}</div>
          <div className="bd-line">Vehicle No: {data.vehicleNo}</div>
          <div className="bd-line">From GSTIN: {data.fromGstin}</div>
        </div>

        <div className="bd-box bd-box-right">
          <div className="bd-box-head">Bill to Party:</div>
          <div className="bd-party-name">{data.partyName}</div>
          <div className="bd-party-addr">
            {computed.addressLines.map((line, i) => (
              <div className="bd-party-addr-line" key={i}>
                {line}
              </div>
            ))}
          </div>
          <div className="bd-party-gstin">To GSTIN: {data.partyGstin}</div>
          <div className="bd-party-state">
            State: {data.partyState}, Code: {data.partyStateCode}
          </div>
        </div>
      </div>

      <div className="bd-note">
        <div className="bd-note1">{data.noteText}</div>
        <div className="bd-note2">{data.fromToText}</div>
        <div className="bd-note3">Agent: {data.agent}</div>
      </div>

      <table className="bd-table">
        <colgroup>
          <col style={{ width: 95 }} />
          <col style={{ width: 369 }} />
          <col style={{ width: 140 }} />
          <col style={{ width: 100 }} />
          <col style={{ width: 90 }} />
          <col style={{ width: 110 }} />
          <col style={{ width: 165 }} />
        </colgroup>
        <thead>
          <tr>
            <th style={{ paddingRight: 4 }}>S.No</th>
            <th style={{ paddingRight: 91 }}>Product</th>
            <th style={{ paddingRight: 61 }}>HSN</th>
            <th style={{ paddingRight: 42 }}>UOM</th>
            <th style={{ paddingRight: 48 }}>QTY</th>
            <th style={{ paddingRight: 50 }}>Rate</th>
            <th style={{ paddingRight: 65 }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {computed.rows.map((r) => (
            <tr key={r.sno}>
              <td style={{ fontWeight: 700, paddingRight: 2 }}>{r.sno}</td>
              <td>{r.product}</td>
              <td>{r.hsn}</td>
              <td>{r.uom}</td>
              <td style={{ fontWeight: 700, paddingRight: 11 }}>{r.qty}</td>
              <td>{r.rate}</td>
              <td style={{ fontWeight: 700, paddingRight: 6 }}>{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bd-total">
        <span className="bd-total-label">Total Value:</span>
        <span className="bd-total-value">{computed.totalText}/-</span>
      </div>

      <div className="bd-words">{computed.wordsText}</div>

      <div className="bd-transport">
        <div className="bd-transport1">{computed.transportLine}</div>
        <div className="bd-transport2">{computed.gstLine}</div>
      </div>

      <div className="bd-hr" />

      <div className="bd-sign1">{data.forText}</div>
      <div className="bd-sign2">{data.signText}</div>
      <div className="bd-footer">{data.footerText}</div>
    </div>
  );
}
