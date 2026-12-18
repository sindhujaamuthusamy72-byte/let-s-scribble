import { useParams, useSearchParams } from 'react-router-dom';
import { PagePlaceholder } from '@/components/ui/PagePlaceholder';

export function PlaceholderRoutePage({ eyebrow, title, description, tone = 'ivory' }) {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const queryEntries = Object.fromEntries(searchParams.entries());
  const combinedParams = { ...params, ...queryEntries };

  return (
    <PagePlaceholder
      eyebrow={eyebrow}
      title={title}
      description={description}
      tone={tone}
      params={combinedParams}
    />
  );
}
