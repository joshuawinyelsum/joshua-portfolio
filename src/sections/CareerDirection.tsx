import { SectionHeader } from '../components/SectionHeader';
import { ScrollReveal } from '../components/ScrollReveal';

const stages = [
  { name: 'Software Engineering', note: 'Foundations' },
  { name: 'Backend & Systems Engineering', note: 'Production experience' },
  { name: 'Data Infrastructure', note: 'Applied in projects' },
  { name: 'Computer Vision', note: 'Active projects' },
  { name: 'Machine Learning', note: 'Experimenting' },
  { name: 'Robust Visual Perception', note: 'Research direction' },
  { name: 'Edge Intelligence', note: 'Learning' },
];

export function CareerDirection() {
  return (
    <section className="section">
      <div className="container-content">
        <SectionHeader title="Technical Progression" />

        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <ol className="rows">
            {stages.map((stage, i) => {
              const isFocus = stage.name === 'Robust Visual Perception';

              return (
                <li key={stage.name}>
                  <ScrollReveal delay={i * 60} className="flex items-baseline gap-5 py-4">
                    <span className="text-small font-semibold tabular-nums text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`text-body ${isFocus ? 'font-bold text-ink' : 'font-medium text-ink-soft'}`}>
                      {stage.name}
                    </span>
                    <span className="ml-auto text-caption text-ink-muted">{stage.note}</span>
                  </ScrollReveal>
                </li>
              );
            })}
          </ol>

          <ScrollReveal delay={200}>
            <p className="max-w-md text-lead text-ink-soft lg:pt-4">
              Each stage supports the next. Backend systems and data infrastructure are where my experience is established; computer vision and machine learning are where my projects and experiments are now; robust visual perception is the research direction, and edge intelligence is still being learned.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
