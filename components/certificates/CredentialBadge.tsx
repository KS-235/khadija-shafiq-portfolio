import { BadgeCheck } from 'lucide-react';
import { Badge } from '@/components/ui';
import { cn } from '@/lib/utils';

interface CredentialBadgeProps {
  credentialId: string;
  className?: string;
}

/**
 * Small "verified credential" pill — a `BadgeCheck` icon plus a monospaced
 * credential ID, built on the shared `Badge` primitive rather than a
 * one-off `<span>` so it inherits the same sizing/border/radius language as
 * every other badge in the app.
 */
export function CredentialBadge({ credentialId, className }: CredentialBadgeProps) {
  return (
    <Badge variant="outline" size="sm" className={cn('font-mono', className)}>
      <BadgeCheck className="h-3 w-3 text-primary" aria-hidden="true" />
      {credentialId}
    </Badge>
  );
}
