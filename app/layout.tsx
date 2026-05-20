import type { Metadata } from 'next';
import './globals.css';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/lib/context/AuthContext';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Risalah TechLabs | Elite IT Solutions & Software Architecture',
  description: 'Production-grade full-stack IT agency platform with a premium dark minimalist design, custom client portal, interactive management, and real-time dashboard analytics.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="en" 
      className={cn(
        'dark scroll-smooth', 
        inter.variable, 
        spaceGrotesk.variable, 
        jetbrainsMono.variable
      )}
    >
      <body suppressHydrationWarning className="bg-[#0A0F1E] text-[#F1F5F9] antialiased">
        <AuthProvider>
          {children}
          <Toaster closeButton position="top-right" richColors />
        </AuthProvider>
      </body>
    </html>
  );
}
