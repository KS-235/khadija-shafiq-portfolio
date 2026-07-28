import Link from 'next/link';
import { Button }    from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { GradientText } from '@/components/ui/GradientText';
import { ArrowLeft }  from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="relative min-h-screen bg-background bg-mesh flex items-center justify-center px-4">
      <Container size="sm" className="flex flex-col items-center text-center gap-6">
        {/* Large 404 */}
        <p className="font-heading font-bold text-[10rem] leading-none text-white/5 select-none">
          404
        </p>

        {/* Heading */}
        <div className="-mt-12 flex flex-col gap-3">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-text tracking-tight">
            Page{' '}
            <GradientText variant="primary">not found</GradientText>
          </h1>
          <p className="text-muted text-base max-w-sm mx-auto leading-relaxed">
            This page doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
        </div>

        {/* CTA */}
        <Button asChild variant="outline" leftIcon={<ArrowLeft size={16} />}>
          <Link href="/">Back to home</Link>
        </Button>
      </Container>
    </main>
  );
}
