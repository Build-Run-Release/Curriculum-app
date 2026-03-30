import './globals.css';
import { Metadata } from 'next';
import { Providers } from './providers';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { UserProvider } from '@/hooks/use-user';

export const metadata: Metadata = {
  title: 'Project DeepStack - Advanced Full-Stack Learning Platform',
  description: 'Master enterprise-grade development challenges in a secure browser-based IDE with real-time collaboration and performance tracking.',
  keywords: ['coding', 'education', 'full-stack', 'security', 'optimization', 'scalability'],
  authors: [{ name: 'DeepStack Team' }],
  openGraph: {
    title: 'Project DeepStack',
    description: 'Advanced full-stack learning platform',
    type: 'website',
    url: 'https://deepstack.app',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Project DeepStack',
    description: 'Master enterprise-grade development',
    images: ['/og-image.png'],
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#000000',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-900 text-white" suppressHydrationWarning>
        <Providers>
          <UserProvider>
            <div className="relative flex min-h-screen flex-col">
              <Navigation />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </UserProvider>
        </Providers>
      </body>
    </html>
  );
}
