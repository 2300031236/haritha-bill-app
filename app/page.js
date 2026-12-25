'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import BillForm from './components/BillForm';
import BillDocument from './components/BillDocument';
import { defaultBill } from '../lib/defaults';
import { computeBill } from '../lib/bill';

const PAGE_WIDTH = 1100;

export default function Home() {
  const [data, setData] = useState(defaultBill);
  const [scale, setScale] = useState(1);
  const [capturing, setCapturing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pageRef = useRef(null);
  const wrapRef = useRef(null);

  const computed = useMemo(() => computeBill(data), [data]);

  const measure = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const w = el.clientWidth;
    setScale(Math.min(1, w / PAGE_WIDTH));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const handleDownload = async () => {
    if (busy) return;
    setBusy(true);
    setError('');
    setCapturing(true);
    try {
      // Let the preview switch to full size before we capture it.
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      await new Promise((r) => setTimeout(r, 80));

      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');
      const node = pageRef.current;

      const canvas = await html2canvas(node, {
        scale: 3,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false,
      });

      const pdf = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait' });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const imgW = pageW;
      const imgH = (canvas.height * pageW) / canvas.width;
      const img = canvas.toDataURL('image/jpeg', 0.95);

      if (imgH <= pageH + 1) {
        pdf.addImage(img, 'JPEG', 0, (pageH - imgH) / 2, imgW, imgH, undefined, 'FAST');
      } else {
        // More items than fit on one page: split into A4 pages.
        let y = 0;
        let first = true;
        while (y < imgH - 1) {
          if (!first) pdf.addPage();
          pdf.addImage(img, 'JPEG', 0, -y, imgW, imgH, undefined, 'FAST');
          y += pageH;
          first = false;
        }
      }

      const safeNo = String(data.billNo || 'draft').replace(/[^a-zA-Z0-9_-]/g, '');
      pdf.save(`Bill_${safeNo}.pdf`);
    } catch (e) {
      console.error(e);
      setError('Could not make the PDF. Please try again.');
    } finally {
      setCapturing(false);
      setBusy(false);
    }
  };

  const reset = () => {
    if (window.confirm('Reset all fields to the sample bill?')) setData(defaultBill);
  };

  return (
    <main className="shell">
      <header className="hero">
        <div>
          <h1>Haritha Traders - Bill of Supply</h1>
          <p>Fill the details below. Check the preview. Download the PDF at the bottom.</p>
        </div>
        <button type="button" className="btn ghost" onClick={reset}>
          Reset to sample
        </button>
      </header>

      <BillForm data={data} onChange={setData} computed={computed} />

      <section className="card preview-card">
        <div className="card-head">
          <h2>Preview</h2>
          <span className="hint">This is how the PDF will look.</span>
        </div>
        <div
          className={`preview-wrap ${capturing ? 'capturing' : ''}`}
          ref={wrapRef}
          style={{ height: capturing ? undefined : Math.round(1520 * scale) }}
        >
          <div
            className="preview-inner"
            style={{
              transform: capturing ? 'none' : `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <BillDocument data={data} computed={computed} pageRef={pageRef} />
          </div>
        </div>
      </section>

      <section className="download">
        <button type="button" className="btn primary big" onClick={handleDownload} disabled={busy}>
          {busy ? 'Preparing PDF...' : 'Download PDF'}
        </button>
        <p className="hint">A4 portrait PDF. File name: Bill_{String(data.billNo || 'draft').replace(/[^a-zA-Z0-9_-]/g, '')}.pdf</p>
        {error ? <p className="error">{error}</p> : null}
      </section>
    </main>
  );
}
