'use client';

import { motion } from 'framer-motion';
import { staggerContainer, viewportConfig } from '@/lib/animations';
import { CertificationCard } from './CertificationCard';
import type { Certificate } from '@/types';

interface CertificationsGridProps {
  certificates: Certificate[];
}

/**
 * Responsive certificate grid — single column on mobile, two columns from
 * tablet up, three from desktop, mirroring `ProjectGrid`'s layout and
 * stagger-reveal conventions so the two "gallery" sections of the site feel
 * like the same system.
 */
export function CertificationsGrid({ certificates }: CertificationsGridProps) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {certificates.map((certificate) => (
        <CertificationCard key={certificate.id} certificate={certificate} />
      ))}
    </motion.ul>
  );
}
