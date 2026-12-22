import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';

const principles = [
  {
    number: '01',
    title: 'Build for Real Constraints.',
    description:
      'Unreliable networks, cheap phones, poor light, small datasets and limited compute are the normal case, not the edge case. Folium, CFSS and MABIA AI keep working offline for that reason.',
  },
  {
    number: '02',
    title: 'Understand the Problem First.',
    description:
      'The technology comes after the problem. Notant reads marks with deterministic image processing rather than a neural network, because examiners need results they can audit.',
  },
  {
    number: '03',
    title: 'Design for Failure.',
    description:
      'Reliable systems expect bad input. A blurred leaf photo, a faint pencil mark or a missing rainfall record should lead to a clear "not sure", never a confident guess.',
  },
  {
    number: '04',
    title: 'Measure Models and Systems.',
    description:
      'A model needs held-out and out-of-distribution evaluation and calibration; a system needs tests against real databases and browsers. Figures on this site come from those runs.',
  },
  {
    number: '05',
    title: 'Test Assumptions with Evidence.',
    description:
      'Decision rules are written down before an experiment runs, and a result that contradicts the plan is reported rather than explained away.',
  },
  {
    number: '06',
    title: 'Improve by Iteration.',
    description:
      'Change one thing, measure it, keep what the evidence supports. Notant’s reading engine was rebuilt after it misread the first real photographed sheets.',
  },
];

export function Philosophy() {
  return (
    <section className="section">
      <div className="container-content">
        <SectionHeader title="How I Think About Building" />

        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 90}>
              <span className="text-title font-semibold text-accent">{p.number}.</span>
              <h3 className="mt-4 text-title font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-body text-ink-soft">{p.description}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
