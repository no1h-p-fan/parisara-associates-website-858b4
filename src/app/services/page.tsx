import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Services - Expert Sourcing Consultancy',
  description: 'Discover our comprehensive sourcing consultancy services for iron and steel, copper, ceramics, and silicone-based equipment. Tailored solutions for rail, construction, and energy sectors.',
  keywords: [
    'sourcing consultancy',
    'iron and steel equipment',
    'copper sourcing',
    'ceramics equipment',
    'silicone-based equipment',
    'rail industry solutions',
    'construction sourcing',
    'energy sector equipment',
    'industrial material sourcing',
    'equipment management',
    'supply chain consultancy',
    'manufacturing partnerships',
    'Bengaluru sourcing services'
  ]
};

export default function ServicesPage() {
  return <ServicesClient />;
}