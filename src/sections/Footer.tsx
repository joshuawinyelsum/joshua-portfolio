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
            <button
              onClick={scrollToTop}
              className="group text-[11px] font-medium text-gray-400 dark:text-neutral-400 hover:text-white dark:hover:text-[#ededeb] transition-colors duration-300 flex items-center gap-1.5"
              aria-label="Back to top"
            >
              Back to top
              <svg
                className="w-3 h-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7" />
              </svg>
            </button>
            <p className="text-[11px] text-gray-600 dark:text-neutral-500">
              © {new Date().getFullYear()} Joshua Winyelsum
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
