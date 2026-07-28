'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Container, Section, SectionTitle } from '@/components/ui';
import { projects } from '@/data';
import { useDebouncedValue } from '@/hooks';
import { blurIn, staggerItem, viewportConfig } from '@/lib/animations';
import { SECTION_IDS } from '@/lib/constants';
import { getCategoryLabel } from './constants';
import { ProjectFilters } from './ProjectFilters';
import { ProjectGrid } from './ProjectGrid';
import { ProjectSearch } from './ProjectSearch';
import { ProjectsBackground } from './ProjectsBackground';
import type { Project, ProjectCategory } from '@/types';

function matchesQuery(project: Project, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    project.title.toLowerCase().includes(q) ||
    project.description.toLowerCase().includes(q) ||
    project.tags.some((tag) => tag.toLowerCase().includes(q)) ||
    getCategoryLabel(project).toLowerCase().includes(q)
  );
}

/**
 * "Featured Work" — the portfolio's proof-of-craft section. A centered
 * `SectionTitle` sits above a glass search bar and animated category
 * filters, which drive an interactive `ProjectGrid`: the flagship project
 * gets a large showcase card while every filter/search change smoothly
 * adds, removes, and reflows the remaining cards (see `ProjectGrid`'s
 * `AnimatePresence` + `layout` usage).
 *
 * The large "featured" treatment is a default-view affordance — as soon
 * as a category or search term narrows the results, every match renders
 * in the uniform grid instead, so an arbitrary filtered project never gets
 * promoted into a size it isn't semantically "featured" for.
 */
export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all');
  const [searchInput, setSearchInput] = useState('');
  const debouncedQuery = useDebouncedValue(searchInput.trim(), 200);

  const isDefaultView = activeCategory === 'all' && debouncedQuery === '';

  const filtered = useMemo(
    () =>
      projects.filter(
        (project) =>
          (activeCategory === 'all' || project.category === activeCategory) &&
          matchesQuery(project, debouncedQuery)
      ),
    [activeCategory, debouncedQuery]
  );

  const featured = isDefaultView ? filtered.find((p) => p.featured) : undefined;
  const gridProjects = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  return (
    <Section
      id={SECTION_IDS.projects}
      spacing="xl"
      aria-label="Selected Projects"
      className="relative overflow-hidden"
    >
      <ProjectsBackground />

      <Container size="xl" className="relative z-10">
        <motion.div
          variants={blurIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mx-auto max-w-[700px]"
        >
          <SectionTitle
            label="Featured Work"
            title="Selected Projects"
            titleGradient="Projects"
            gradientVariant="aurora"
            description="A selection of software products, AI applications, automation systems, and web experiences that demonstrate engineering quality and problem-solving."
            align="center"
            size="lg"
          />
        </motion.div>

        <motion.div
          variants={staggerItem}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-6 lg:mt-12"
        >
          <ProjectSearch value={searchInput} onChange={setSearchInput} className="max-w-lg" />
          <ProjectFilters active={activeCategory} onChange={setActiveCategory} />
        </motion.div>

        <div className="mt-14 lg:mt-16">
          <ProjectGrid featured={featured} projects={gridProjects} />
        </div>
      </Container>
    </Section>
  );
}
