import { siteConfig } from '../config/siteConfig.js';

export function buildWhatsAppUrl(message, number = siteConfig.contact.whatsappNumber) {
  const digits = String(number).replace(/\D/g, '');
  const recipient = digits.length >= 10 && digits.length <= 15 ? `${digits}` : '';
  return `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
}

export function formatEnquiryMessage({ name, mobile, categoryLabel, message }) {
  return `New Insurance Enquiry\n\nName: ${name}\nMobile: ${mobile}\nInsurance Type: ${categoryLabel}\nRequirements: ${message || 'Not specified'}`;
}
