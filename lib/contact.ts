import type { ContactFormData } from '@/types';

export interface SubmitContactFormResult {
  success: boolean;
  error?: string;
}

/**
 * Contact form submission layer — the one function every future backend
 * swap touches. `useContactForm` (hooks/useContactForm.ts) and `ContactForm`
 * only ever call this and read `{ success, error }`; neither knows or cares
 * how the message is actually delivered. Swap the body for EmailJS, Resend,
 * Formspree, or a custom API route and nothing else in the app changes.
 *
 * Current implementation simulates a network call — no backend is wired up
 * yet, so the loading/success/error UI can be built and exercised end to
 * end before a real integration exists.
 *
 * @example future EmailJS swap
 * import emailjs from '@emailjs/browser';
 * export async function submitContactForm(data: ContactFormData) {
 *   try {
 *     await emailjs.send(serviceId, templateId, data, publicKey);
 *     return { success: true };
 *   } catch {
 *     return { success: false, error: 'Something went wrong. Please try again.' };
 *   }
 * }
 *
 * @example future custom API route swap
 * export async function submitContactForm(data: ContactFormData) {
 *   const res = await fetch('/api/contact', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(data),
 *   });
 *   return res.ok ? { success: true } : { success: false, error: 'Something went wrong. Please try again.' };
 * }
 */
export async function submitContactForm(data: ContactFormData): Promise<SubmitContactFormResult> {
  await new Promise((resolve) => setTimeout(resolve, 1400));

  if (!data.email || !data.message) {
    return { success: false, error: 'Please fill in all required fields.' };
  }

  return { success: true };
}
