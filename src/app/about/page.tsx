import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About Us - Our Story & Expertise',
  description: 'Learn about Parisara Associates\' decade-long journey as a trusted sourcing consultancy, our expertise in iron and steel, copper, ceramics, and silicone-based equipment.',
  keywords: [
    'about parisara associates',
    'sourcing consultancy experience',
    'industrial expertise',
    'iron steel sourcing',
    'copper ceramics silicone',
    'rail construction energy sectors',
    'manufacturing partnership',
    'Bengaluru sourcing consultancy'
  ]
};

export default function AboutPage() {
  return <AboutClient />;
}