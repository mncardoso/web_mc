import type { Metadata } from 'next';

import { AboutView } from '@/components/pages/AboutView';

export const metadata: Metadata = {
  title: 'About',
  description: 'Engineering lead / lead frontend relocating to Japan in 2027.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <AboutView />;
}
