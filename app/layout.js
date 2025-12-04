import './globals.css';

export const metadata = {
  title: 'Security News Bot',
  description: 'اخبار امنیتی با Push Notification',
  manifest: '/manifest.json'
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
