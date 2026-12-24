import type { Metadata } from 'next';
import HomePage from '@/components/pages/HomePage';

export const metadata: Metadata = {
  title: 'SETU Design Concepts | Architecture, Interior Design & PMC',
  description:
    'SETU Design Concepts is an architecture, interior design and project management consultancy in India. One accountable team, from site analysis to handover.',
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return <HomePage />;
}
