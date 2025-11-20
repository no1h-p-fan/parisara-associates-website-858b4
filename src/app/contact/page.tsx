import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us - Get in Touch',
  description: 'Contact Parisara Associates for expert sourcing consultancy services. Reach out to discuss your needs in iron and steel, copper, ceramics, and silicone-based equipment.',
  keywords: [
    'contact parisara associates',
    'sourcing consultancy contact',
    'industrial equipment inquiry',
    'iron steel sourcing contact',
    'copper ceramics silicone contact',
    'rail construction energy contact',
    'Bengaluru sourcing services',
    'managing director contact',
    'industrial partnership inquiry'
  ]
};

export default function ContactPage() {
  return <ContactClient />;
}