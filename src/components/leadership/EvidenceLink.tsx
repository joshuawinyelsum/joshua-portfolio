import { Button } from '../ui/Button';

interface EvidenceLinkProps {
  label: string;
  url: string;
  isExternal?: boolean;
  className?: string;
}

/** A leadership evidence link: the text variant of the button system. */
export function EvidenceLink({ label, url, isExternal = false, className = '' }: EvidenceLinkProps) {
  const isInternalRoute = url.startsWith('/') && !url.startsWith('//');

  if (isExternal) {
    return (
      <Button variant="text" href={url} external icon="diagonal" className={className}>
        {label}
      </Button>
    );
  }

  if (isInternalRoute) {
    return (
      <Button variant="text" to={url} icon="arrow" className={className}>
        {label}
      </Button>
    );
  }

  return (
    <Button variant="text" href={url} icon="arrow" className={className}>
      {label}
    </Button>
  );
}
