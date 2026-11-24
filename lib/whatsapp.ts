import { siteConfig, whatsappDefaultMessage } from "./config";

/**
 * Build a WhatsApp click to chat link.
 * Uses the centrally configured number and an optional prefilled message.
 */
export function buildWhatsAppLink(message?: string): string {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(message ?? whatsappDefaultMessage);
  return `https://wa.me/${number}?text=${text}`;
}
