import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Braces } from 'lucide-react';

interface TechTagProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  name: string;
  isActive?: boolean;
  isSubdued?: boolean;
}

/** Interactive technology label used by the Engineering Stack explorer. */
export const TechTag = forwardRef<HTMLButtonElement, TechTagProps>(function TechTag(
  { name, isActive = false, isSubdued = false, className = '', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={`tag tag--lg ${isActive ? 'tag--active' : ''} ${isSubdued ? 'tag--subdued' : ''} ${className}`}
      {...rest}
    >
      {name === 'Visual Basic .NET (VB.NET)' && (
        <Braces className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      )}
      <span>{name}</span>
    </button>
  );
});
