import './globals.css';
import { Providers } from './providers';

export const metadata = {
  title: 'NautiFi - Smart Leverage DeFi Platform',
  description: 'Maximize your stablecoin yield by auto-looping across Sui lending protocols.',
  metadataBase: new URL('https://nautifi.io'),
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}