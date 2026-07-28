'use client';

import type { KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { CATEGORY_META } from './SkillData';
import type { SkillCategory } from '@/types';

interface SkillCategoryTabsProps {
  active: SkillCategory;
  onSelect: (category: SkillCategory) => void;
  counts: Partial<Record<SkillCategory, number>>;
}

const NEXT_INDEX: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/**
 * Category navigation for the Skills section. A single `layoutId`-driven
 * pill (`skill-tab-active`) slides between tabs as the active category
 * changes — Framer Motion's shared layout animation, not a manually
 * tweened position. Renders as a vertical list on desktop and a horizontal
 * scroller on smaller screens via responsive flex classes.
 */
export function SkillCategoryTabs({ active, onSelect, counts }: SkillCategoryTabsProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const direction = NEXT_INDEX[event.key];
    if (!direction) return;
    event.preventDefault();

    const nextIndex = (index + direction + CATEGORY_META.length) % CATEGORY_META.length;
    const nextCategory = CATEGORY_META[nextIndex].value;
    onSelect(nextCategory);
    document.getElementById(`skill-tab-${nextCategory}`)?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label="Technology categories"
      aria-orientation="vertical"
      className="scrollbar-hide flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
    >
      {CATEGORY_META.map((category, index) => {
        const isActive = category.value === active;
        const Icon = category.icon;

        return (
          <button
            key={category.value}
            id={`skill-tab-${category.value}`}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls="skill-panel"
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(category.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              'group relative flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary/70',
              isActive ? 'text-text' : 'text-muted hover:text-text'
            )}
          >
            {isActive && (
              <motion.span
                layoutId="skill-tab-active"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-xl border border-primary/30 bg-primary/10 shadow-glow-xs"
              />
            )}

            <Icon
              className={cn(
                'relative h-4 w-4 shrink-0 transition-colors duration-200',
                isActive ? 'text-primary' : 'text-muted group-hover:text-text'
              )}
              aria-hidden="true"
            />
            <span className="relative">{category.label}</span>
            <span
              className={cn(
                'relative ml-auto rounded-full px-2 py-0.5 text-2xs tabular-nums transition-colors duration-200',
                isActive ? 'bg-primary/20 text-primary' : 'bg-white/5 text-muted'
              )}
            >
              {counts[category.value] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
