import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: "Contact BMS School | Get in Touch",
  description: "Contact BMS School Bansi for admissions, enquiries, and school-related information. We are always happy to help parents and students.",
};

export default function ContactPage() {
  return <ContactClient />;
}
