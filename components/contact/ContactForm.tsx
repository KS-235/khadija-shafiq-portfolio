'use client';

import { useRef, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { Card, Button, FormField } from '@/components/ui';
import { CardSpotlight } from '@/components/projects/CardSpotlight';
import { useContactForm, CONTACT_MESSAGE_MAX_LENGTH } from '@/hooks';
import { fadeUp, scaleIn } from '@/lib/animations';

/**
 * The glass contact form itself. All state/validation/submission logic
 * lives in `useContactForm` (hooks/useContactForm.ts) — this component only
 * renders fields and reacts to `status`. Success and error are separate
 * `AnimatePresence` states rather than inline toasts, so the outcome is
 * impossible to miss.
 */
export function ContactForm() {
  const cardRef = useRef<HTMLDivElement>(null);
  const { data, errors, status, errorMessage, setField, submit, reset } = useContactForm();

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    void submit();
  }

  return (
    <Card
      ref={cardRef}
      variant="glass"
      padding="xl"
      className="border-gradient relative overflow-hidden"
    >
      <CardSpotlight targetRef={cardRef} />

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col items-center gap-4 py-10 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-xl font-semibold text-text">Message sent</h3>
              <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">
                Thanks for reaching out — I read every message and usually reply within a day.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={reset}>
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            exit="exit"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            className="relative flex flex-col gap-5"
          >
            <div>
              <h3 className="font-heading text-xl font-semibold text-text">Send a message</h3>
              <p className="mt-1.5 text-sm text-muted">
                Tell me a bit about the role, project, or idea — I&apos;ll get back to you shortly.
              </p>
            </div>

            {status === 'error' && errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="flex items-start gap-2.5 rounded-input border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {errorMessage}
              </motion.div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField
                label="Full Name"
                name="fullName"
                value={data.fullName}
                onChange={(v) => setField('fullName', v)}
                error={errors.fullName}
                required
                autoComplete="name"
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                value={data.email}
                onChange={(v) => setField('email', v)}
                error={errors.email}
                required
                autoComplete="email"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField
                label="Company"
                name="company"
                value={data.company ?? ''}
                onChange={(v) => setField('company', v)}
                autoComplete="organization"
              />
              <FormField
                label="Subject"
                name="subject"
                value={data.subject}
                onChange={(v) => setField('subject', v)}
                error={errors.subject}
                required
              />
            </div>

            <FormField
              label="Message"
              name="message"
              as="textarea"
              rows={5}
              value={data.message}
              onChange={(v) => setField('message', v)}
              error={errors.message}
              required
              maxLength={CONTACT_MESSAGE_MAX_LENGTH}
              showCounter
            />

            <Button
              type="submit"
              size="lg"
              variant="primary"
              loading={status === 'submitting'}
              rightIcon={!(status === 'submitting') ? <Send className="h-4 w-4" aria-hidden="true" /> : undefined}
              className="mt-1 w-full"
            >
              {status === 'submitting' ? 'Sending…' : 'Send Message'}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </Card>
  );
}
