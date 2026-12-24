import { ArrowUp } from 'lucide-react';
import { Button } from '../components/ui/Button';
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-14 section-padding bg-[#111111] dark:bg-[#0c0d10] dark:border-t dark:border-[#1e2026] text-gray-500">
      <div className="container-content">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <h3 className="text-base font-bold text-white dark:text-[#ededeb] tracking-tight mb-2">
              Joshua Winyelsum
            </h3>
            <p className="text-[11px] tracking-wider text-gray-500 dark:text-neutral-400 mb-2">
              Software Engineer &amp; Independent Computer Vision Researcher · Computer Vision · Backend Systems
            </p>
            <p className="text-[11px] text-gray-600 dark:text-neutral-500 italic">
              Building software systems. Investigating how machines see. Measuring both.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <Button
              variant="text"
              onClick={scrollToTop}
              className="btn--on-inverse"
              leading={<ArrowUp className="btn__icon" strokeWidth={2} aria-hidden="true" />}
            >
              Back to top
            </Button>
            <p className="text-[11px] text-gray-600 dark:text-neutral-500">
              © {new Date().getFullYear()} Joshua Winyelsum
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
