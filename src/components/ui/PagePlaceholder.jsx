import { ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import './PagePlaceholder.css';

export function PagePlaceholder({
  eyebrow = 'Route Foundation',
  title,
  description,
  tone = 'ivory',
  params = null,
}) {
  const paramEntries = params ? Object.entries(params).filter(([, value]) => Boolean(value)) : [];

  return (
    <section className="placeholder-page">
      <Container narrow>
        <div className="placeholder-page__card">
          <div className="placeholder-page__header">
            <span className="eyebrow">{eyebrow}</span>
            <Badge tone={tone}>Placeholder</Badge>
          </div>

          <h1 className="placeholder-page__title">{title}</h1>
          <p className="placeholder-page__description">{description}</p>

          {paramEntries.length > 0 && (
            <div className="placeholder-page__params">
              <span className="eyebrow">Active route parameters</span>
              <dl className="placeholder-page__params-list">
                {paramEntries.map(([key, value]) => (
                  <div key={key}>
                    <dt className="sr-only">{key}</dt>
                    <dd>
                      <code>{key}</code>: <strong>{value}</strong>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="placeholder-page__actions">
            <Button to="/" variant="outline" size="sm">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Home
            </Button>
            <Button to="/products" variant="ghost" size="sm">
              View Products Route
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
