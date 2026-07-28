'use client';

import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectSearchProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

/**
 * Glass search bar for the projects grid. Fully controlled — filtering
 * itself is debounced by the caller (`ProjectsSection`), this component
 * just reports keystrokes immediately so the input never feels laggy.
 */
export function ProjectSearch({ value, onChange, className }: ProjectSearchProps) {
  return (
    <div
      className={cn(
        'glass group relative flex w-full items-center gap-3 rounded-full px-5 py-3',
        'transition-[border-color,box-shadow] duration-200 focus-within:border-primary/40 focus-within:shadow-glow-xs',
        className
      )}
    >
      <Search
        className="h-4 w-4 shrink-0 text-muted transition-colors group-focus-within:text-primary"
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search projects, tech, or category…"
        aria-label="Search projects"
        className="w-full bg-transparent text-sm text-text placeholder:text-muted focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="shrink-0 rounded-full p-1 text-muted transition-colors hover:bg-white/10 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
