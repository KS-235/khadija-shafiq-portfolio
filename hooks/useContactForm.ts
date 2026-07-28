'use client';

import { useCallback, useState } from 'react';
import { submitContactForm } from '@/lib/contact';
import { isValidEmail } from '@/lib/utils';
import type { ContactFormData, ContactFormErrors, ContactFormStatus } from '@/types';

export const CONTACT_MESSAGE_MAX_LENGTH = 600;

const INITIAL_DATA: ContactFormData = {
  fullName: '',
  email: '',
  company: '',
  subject: '',
  message: '',
};

function validate(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.fullName.trim()) errors.fullName = 'Please enter your name.';
  if (!data.email.trim()) errors.email = 'Please enter your email.';
  else if (!isValidEmail(data.email)) errors.email = 'Please enter a valid email address.';
  if (!data.subject.trim()) errors.subject = 'Please add a subject.';
  if (!data.message.trim()) errors.message = 'Please write a message.';
  else if (data.message.length > CONTACT_MESSAGE_MAX_LENGTH) {
    errors.message = `Message is too long (max ${CONTACT_MESSAGE_MAX_LENGTH} characters).`;
  }

  return errors;
}

/**
 * Owns the contact form's state, validation, and submission lifecycle so
 * `ContactForm` stays presentational. Talks only to `submitContactForm`
 * (lib/contact.ts) — swapping that function's backend never requires a
 * change here.
 */
export function useContactForm() {
  const [data, setData] = useState<ContactFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const setField = useCallback(<K extends keyof ContactFormData>(field: K, value: ContactFormData[K]) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }, []);

  const submit = useCallback(async () => {
    const validationErrors = validate(data);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    setErrorMessage(null);

    const result = await submitContactForm(data);

    if (result.success) {
      setStatus('success');
      setData(INITIAL_DATA);
    } else {
      setStatus('error');
      setErrorMessage(result.error ?? 'Something went wrong. Please try again.');
    }
  }, [data]);

  const reset = useCallback(() => {
    setStatus('idle');
    setErrorMessage(null);
  }, []);

  return { data, errors, status, errorMessage, setField, submit, reset };
}
