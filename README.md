# Haritha Traders - Bill of Supply

A Next.js (React) app to fill a Bill of Supply and download it as an A4 PDF in the same layout, colors and fonts as the sample bill.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Use

1. Fill the fields (company, bill details, party, note, items, signature).
2. QTY x Rate gives the amount and the total. Amount in words is filled automatically.
3. Check the preview.
4. Scroll down and click **Download PDF**. The file is saved as `Bill_<Bill No>.pdf`.

The default values are the sample bill. "Reset to sample" puts them back.

## Notes

- The PDF is made in the browser (html2canvas + jsPDF). No server or database is needed.
- The page is a fixed 1100px A4 design. The PDF is an A4 portrait page.
- If you add items, the extras move the footer down and the PDF adds more A4 pages.
- The party address box fits 2 lines. Long text in other one-line fields is cut off in the PDF.

## Deploy to Vercel

Option 1 - Vercel CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

Option 2 - Git:

1. Push this folder to a GitHub repository.
2. In Vercel, choose "Add New Project" and import the repository.
3. Keep the default settings (Framework: Next.js). No environment variables are needed.
4. Click Deploy.

## Files

- `app/page.js` - form state, preview, PDF download
- `app/components/BillForm.js` - the form fields
- `app/components/BillDocument.js` - the bill layout
- `app/bill.css` - bill styles (fixed 1100px design)
- `app/globals.css` - dashboard styles
- `lib/bill.js` - number formatting, amount in words, totals
- `lib/defaults.js` - sample bill data
