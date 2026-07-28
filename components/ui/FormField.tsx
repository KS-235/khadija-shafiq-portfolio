'use client';

import { useState, type ChangeEvent } from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  /** Renders a `<textarea>` instead of an `<input>` */
  as?: 'input' | 'textarea';
  type?: 'text' | 'email';
  error?: string;
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
  /** Shows a live character counter — pairs with `maxLength` */
  showCounter?: boolean;
  rows?: number;
  className?: string;
}

/**
 * Floating-label text field shared by every form the site needs (currently
 * just Contact). The label sits inside the field at rest and floats above
 * it on focus or once a value is present — driven by plain component state
 * (not a CSS `:placeholder-shown` trick), so it stays correct across
 * autofill. Reuses the same `rounded-input` radius and focus-ring colour
 * already established for buttons/badges — no new visual language.
 */
export function FormField({
  label,
  name,
  value,
  onChange,
  as = 'input',
  type = 'text',
  error,
  required,
  autoComplete,
  maxLength,
  showCounter,
  rows = 5,
  className,
}: FormFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isFloating = isFocused || value.length > 0;
  const errorId = `${name}-error`;
  const counterId = `${name}-counter`;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const fieldClassName = cn(
    'peer w-full rounded-input border bg-white/[0.03] px-4 pb-2 pt-6 text-sm text-text',
    'transition-colors duration-200 outline-none',
    'placeholder:text-transparent',
    error
      ? 'border-red-500/40 focus:border-red-500/60'
      : 'border-border focus:border-primary/50',
    'focus:ring-2 focus:ring-primary/20',
    as === 'textarea' && 'resize-none'
  );

  return (
    <div className={cn('relative', className)}>
      <div className="relative">
        {as === 'textarea' ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            required={required}
            autoComplete={autoComplete}
            maxLength={maxLength}
            rows={rows}
            aria-invalid={Boolean(error)}
            aria-describedby={cn(error && errorId, showCounter && counterId) || undefined}
            className={fieldClassName}
          />
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            required={required}
            autoComplete={autoComplete}
            maxLength={maxLength}
            aria-invalid={Boolean(error)}
            aria-describedby={cn(error && errorId, showCounter && counterId) || undefined}
            className={fieldClassName}
          />
        )}

        <label
          htmlFor={name}
          className={cn(
            'pointer-events-none absolute left-4 text-muted transition-all duration-200',
            isFloating
              ? 'top-2.5 text-2xs'
              : as === 'textarea'
                ? 'top-6 -translate-y-1/2 text-sm'
                : 'top-1/2 -translate-y-1/2 text-sm'
          )}
        >
          {label}
          {required && <span className="text-highlight"> *</span>}
        </label>
      </div>

      <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
        {error ? (
          <p id={errorId} className="text-xs text-red-400">
            {error}
          </p>
        ) : (
          <span />
        )}

        {showCounter && maxLength && (
          <span
            id={counterId}
            className={cn(
              'shrink-0 text-2xs tabular-nums',
              value.length > maxLength ? 'text-red-400' : value.length > maxLength * 0.9 ? 'text-amber-400' : 'text-muted'
            )}
          >
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
