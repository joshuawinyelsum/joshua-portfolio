import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { Button } from '../components/ui/Button';

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Staggered entrance using the shared reveal motion.
  const enter = (delay: number) => ({
    className: `reveal ${mounted ? 'is-visible' : ''}`,
    style: { '--reveal-delay': `${delay}ms` } as CSSProperties,
  });

  return (
    <section id="hero" className="relative section-padding pb-16 pt-32 lg:flex lg:min-h-screen lg:items-center lg:pb-20 lg:pt-28">
      <div className="container-content">
        {/* Identity */}
        <div className="flex max-w-3xl flex-col items-start">
          <div {...enter(0)}>
            <p className="eyebrow">Computer Science · UDS Ghana</p>
          </div>

          <div {...enter(90)}>
            <h1 className="mt-6 break-words text-display font-extrabold text-ink">
              JOSHUA
              <br />
              WINYELSUM
            </h1>
          </div>

          <div {...enter(200)}>
            <h2 className="mt-7 text-small font-semibold uppercase tracking-[0.12em] text-ink">
              Software Engineer &amp; Independent Computer Vision Researcher
              <span className="mt-1 block font-medium text-ink-muted">
                Computer Vision · Robust Visual Perception · Machine Learning · Backend Systems · Edge AI
              </span>
            </h2>
          </div>

          <div {...enter(320)}>
            <p className="mt-6 max-w-lg text-lead text-ink-soft">
              I build software systems and investigate how machines interpret the visual world: recognition that
              holds up on ordinary phone cameras, in poor light, with limited data and unreliable connections, inside
              systems that are tested and say when they are unsure.
            </p>
          </div>

          <div {...enter(440)} className={`${enter(440).className} w-full sm:w-auto`}>
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-5">
              <Button href="#work" size="lg" icon="arrow" spread className="w-full sm:w-auto">
                View Featured Projects
              </Button>
              <Button href="#contact" size="lg" variant="secondary" className="w-full sm:w-auto">
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
