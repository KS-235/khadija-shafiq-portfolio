'use client';

import { motion } from 'framer-motion';
import { Check, Clock, Copy, Download, MapPin, MessageSquare, Phone } from 'lucide-react';
import { Button, IconButton } from '@/components/ui';
import { useClipboard } from '@/hooks';
import { personalInfo, socialLinks } from '@/data';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { getSocialIcon } from './constants';
import { AvailabilityBadge } from './AvailabilityBadge';
import { ContactProfileCard } from './ContactProfileCard';

interface InfoRow {
  icon: typeof MapPin;
  label: string;
  value: string;
}

/**
 * Left column: profile placeholder, availability badge, a short intro,
 * quick-reference details (location/phone/timezone/response time), social
 * links, and a resume download — everything a recruiter needs before they
 * even reach the form. Built entirely from `Button`/`IconButton` and the
 * shared `staggerContainer`/`staggerItem` reveal used across the site.
 */
export function ContactInfo() {
  const { copied, copy } = useClipboard();
  const MailIcon = getSocialIcon('mail');

  const infoRows: InfoRow[] = [
    { icon: MapPin, label: 'Location', value: personalInfo.location },
    personalInfo.phone ? { icon: Phone, label: 'Phone', value: personalInfo.phone } : null,
    personalInfo.timezone ? { icon: Clock, label: 'Timezone', value: personalInfo.timezone } : null,
    personalInfo.responseTime
      ? { icon: MessageSquare, label: 'Response Time', value: personalInfo.responseTime }
      : null,
  ].filter((row): row is InfoRow => row !== null);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="flex flex-col gap-8"
    >
      <motion.div
        variants={staggerItem}
        className="flex flex-col items-center gap-5 sm:flex-row sm:items-start"
      >
        <ContactProfileCard />

        <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
          {personalInfo.availableForWork && personalInfo.availabilityStatus && (
            <AvailabilityBadge label={personalInfo.availabilityStatus} />
          )}
          <h3 className="font-heading text-xl font-semibold text-text">{personalInfo.name}</h3>
          <p className="max-w-sm text-sm leading-relaxed text-muted">{personalInfo.summary}</p>
        </div>
      </motion.div>

      <motion.ul variants={staggerItem} className="flex flex-col gap-4">
        <li className="flex items-center justify-between gap-3 rounded-input border border-border bg-white/[0.03] px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MailIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-2xs uppercase tracking-wide text-muted">Email</p>
              <p className="truncate text-sm font-medium text-text">{personalInfo.email}</p>
            </div>
          </div>
          <IconButton
            icon={copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            tooltip={copied ? 'Copied' : 'Copy email'}
            size="icon-sm"
            variant="ghost"
            onClick={() => copy(personalInfo.email)}
          />
        </li>

        {infoRows.map((row) => (
          <li
            key={row.label}
            className="flex items-center gap-3 rounded-input border border-border bg-white/[0.03] px-4 py-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <row.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-2xs uppercase tracking-wide text-muted">{row.label}</p>
              <p className="truncate text-sm font-medium text-text">{row.value}</p>
            </div>
          </li>
        ))}
      </motion.ul>

      <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-3">
        {socialLinks.map((social) => {
          const Icon = getSocialIcon(social.icon);
          const isExternal = social.url.startsWith('http');
          return (
            <Button key={social.platform} asChild size="icon" variant="outline">
              <a
                href={social.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer noopener' : undefined}
                aria-label={social.label}
                title={social.label}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          );
        })}

        {personalInfo.resumeUrl && (
          <Button asChild size="md" variant="secondary" className="ml-auto">
            <a href={personalInfo.resumeUrl} download>
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </Button>
        )}
      </motion.div>
    </motion.div>
  );
}
