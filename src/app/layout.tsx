import type { Metadata } from 'next';
import { PROFILE } from '@/data';
import './globals.css';
import '@/theme/styles/theme.css';

export const metadata: Metadata = {
  title: { default: `${PROFILE.name} · Developer Portfolio`, template: `%s · ${PROFILE.name}` },
  description: 'A GitHub-inspired developer portfolio template with fictional content.',
  icons: { icon: PROFILE.avatar },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a>{children}</body></html>;
}
