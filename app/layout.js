import './globals.css';
import './bill.css';

export const metadata = {
  title: 'Haritha Traders - Bill of Supply',
  description: 'Fill the Bill of Supply details and download the PDF.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
