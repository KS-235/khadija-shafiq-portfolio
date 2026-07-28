import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui';
import {
  CaseStudyArchitecture,
  CaseStudyChallenges,
  CaseStudyFeatures,
  CaseStudyGallery,
  CaseStudyHero,
  CaseStudyLessons,
  CaseStudyNav,
  CaseStudyOverview,
  CaseStudyResults,
  CaseStudySection,
  CaseStudyTechStack,
  CaseStudyTopBar,
} from '@/components/projects/case-study';
import { siteConfig } from '@/config/site';
import { projects } from '@/data';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render every project that has a case study at build time. */
export function generateStaticParams(): { slug: string }[] {
  return projects.filter((p) => p.caseStudy).map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      type: 'article',
      title: project.title,
      description: project.description,
      images: [project.image ?? siteConfig.ogImage],
    },
  };
}

/**
 * Case-study detail page for a single project — hero, problem/solution,
 * tech stack, architecture, key features, challenges, results, gallery,
 * lessons learned, and previous/next project navigation. Reads every field
 * from the matching `Project` record in `data/index.ts`; a project with no
 * case-study content simply omits the corresponding section (e.g. a
 * project with no `gallery` renders no gallery grid) rather than showing
 * an empty block.
 */
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.id === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="relative min-h-screen bg-background">
      <div className="bg-mesh pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <CaseStudyTopBar />

      <main id="main-content" className="relative">
        <CaseStudyHero project={project} />

        <Container size="lg" className="relative z-10">
          {project.longDescription && (
            <p className="mx-auto max-w-3xl py-10 text-center text-lg leading-relaxed text-muted sm:py-14">
              {project.longDescription}
            </p>
          )}

          {project.problemStatement && project.solution && (
            <CaseStudySection label="Overview" title="Problem &amp; Solution">
              <CaseStudyOverview problemStatement={project.problemStatement} solution={project.solution} />
            </CaseStudySection>
          )}

          <CaseStudySection label="Tech Stack" title="Built With">
            <CaseStudyTechStack tags={project.tags} />
          </CaseStudySection>

          {project.architecture && project.architecture.length > 0 && (
            <CaseStudySection label="Architecture" title="How It's Structured">
              <CaseStudyArchitecture layers={project.architecture} />
            </CaseStudySection>
          )}

          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <CaseStudySection label="Key Features" title="What It Does">
              <CaseStudyFeatures features={project.keyFeatures} />
            </CaseStudySection>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <CaseStudySection label="Challenges" title="Obstacles &amp; Resolutions">
              <CaseStudyChallenges challenges={project.challenges} />
            </CaseStudySection>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <CaseStudySection label="Gallery" title="A Closer Look">
              <CaseStudyGallery items={project.gallery} projectTitle={project.title} />
            </CaseStudySection>
          )}

          {project.results && project.results.length > 0 && (
            <CaseStudySection label="Results" title="Outcomes">
              <CaseStudyResults results={project.results} />
            </CaseStudySection>
          )}

          {project.lessonsLearned && project.futureImprovements && (
            <CaseStudySection label="Reflection" title="Looking Back, Looking Ahead">
              <CaseStudyLessons
                lessonsLearned={project.lessonsLearned}
                futureImprovements={project.futureImprovements}
              />
            </CaseStudySection>
          )}

          <div className="py-14 sm:py-16">
            <CaseStudyNav previous={previous} next={next} />
          </div>
        </Container>
      </main>
    </div>
  );
}
