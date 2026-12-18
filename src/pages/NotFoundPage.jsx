import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function NotFoundPage() {
  return (
    <section className="section">
      <Container narrow>
        <div className="paper-card">
          <span className="eyebrow">404 &middot; Page not found</span>
          <h1 style={{ marginTop: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            This page hasn&apos;t been scribbled yet.
          </h1>
          <p className="lead" style={{ marginBottom: 'var(--space-6)' }}>
            The link you followed may have moved or doesn&apos;t exist in the foundation route map.
          </p>
          <Button to="/" variant="primary" size="sm">
            <ArrowLeft size={15} aria-hidden="true" />
            Return Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
