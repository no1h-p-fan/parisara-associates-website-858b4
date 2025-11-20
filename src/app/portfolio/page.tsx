import type { Metadata } from 'next';
import PortfolioClient from './PortfolioClient';

export const metadata: Metadata = {
  title: 'Portfolio - Successful Sourcing Projects',
  description: 'Explore our portfolio of successful sourcing consultancy projects in rail, construction, and energy sectors. Case studies, client testimonials, and proven track record.',
  keywords: [
    'portfolio',
    'case studies',
    'sourcing projects',
    'rail projects',
    'construction projects',
    'energy projects',
    'client testimonials',
    'industrial sourcing',
    'project showcase',
    'successful partnerships',
    'material procurement',
    'supply chain success',
    'Bengaluru projects',
    'industrial expertise'
  ]
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}