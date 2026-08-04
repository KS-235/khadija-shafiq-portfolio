import emailjs from '@emailjs/browser';
import type { ContactFormData } from '@/types';

export interface SubmitContactFormResult {
  success: boolean;
  error?: string;
}

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

/**
 * Contact form submission layer — the one function every future backend
 * swap touches. `useContactForm` (hooks/useContactForm.ts) and `ContactForm`
 * only ever call this and read `{ success, error }`; neither knows or cares
 * how the message is actually delivered.
 *
 * Sends via EmailJS (client-side, no backend needed) straight to the inbox
 * configured on the EmailJS service — see `.env.local.example` for the three
 * required IDs. EmailJS's "public key" is designed to be exposed in the
 * browser bundle (hence `NEXT_PUBLIC_` — it's not a secret, EmailJS enforces
 * sending limits and allowed origins on their end), so no API route is
 * needed to keep it hidden.
 */
export async function submitContactForm(data: ContactFormData): Promise<SubmitContactFormResult> {
  if (!data.email || !data.message) {
    return { success: false, error: 'Please fill in all required fields.' };
  }

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.error(
      'EmailJS is not configured — set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.'
    );
    return { success: false, error: 'Something went wrong. Please try again later.' };
  }

  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name: data.fullName,
        from_email: data.email,
        company: data.company || 'N/A',
        subject: data.subject,
        message: data.message,
      },
      { publicKey: PUBLIC_KEY }
    );
    return { success: true };
  } catch {
    return { success: false, error: 'Something went wrong. Please try again.' };
  }
}
