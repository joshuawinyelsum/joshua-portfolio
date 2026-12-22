import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowLink } from '../components/ui/ArrowLink';
import { LayeredSurface } from '../components/ui/LayeredSurface';
import { Tag } from '../components/ui/Tag';
import { researchAreas, researchMethod, researchSources } from '../data/research';

export function Research() {
  return (
    <section id="research" className="section">
      <div className="container-content">
        <SectionHeader
          title="Research"
          subtitle="Robust visual perception and computer vision for real-world environments."
          accent="real-world environments."
        />

        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* The programme and its current question */}
          <ScrollReveal>
            <LayeredSurface tone="inverse" stack="none" faceClassName="p-card lg:p-9">
              <p className="eyebrow eyebrow--on-inverse">Research Direction</p>
              <h3 className="mt-5 text-title-lg font-bold">Vision that holds up outside the lab</h3>
              <p className="mt-4 text-body text-on-inverse-muted">
                Most vision models are trained and tested on clean, well-lit images. The images in my work come from
                phones in fields and classrooms. I investigate how to make visual recognition measurable and dependable
                under those conditions, and how a system should behave when it cannot be.
              </p>

              <p className="mt-7 text-eyebrow font-semibold uppercase text-on-inverse-muted">Current question</p>
              <p className="mt-2 text-body text-on-inverse-muted">
                Which training changes make a tomato-leaf classifier robust to the colour and lighting shifts of phone
                photographs, without losing accuracy on clean images?
              </p>
              <p className="mt-4 text-small text-on-inverse-muted">
                <span className="font-semibold text-on-inverse">Method.</span> Single-variable augmentation experiments
                against a fixed baseline, a quarantined test set, an out-of-distribution set and decision rules
                recorded before training.{' '}
                <span className="font-semibold text-on-inverse">So far.</span> Combining six augmentations reduced
                accuracy; white-balance variation was the one change that improved robustness. A controlled follow-up
                is prepared.{' '}
                <span className="font-semibold text-on-inverse">Limits.</span> Internal experiments, not peer reviewed;
                the model is not yet validated on farmers’ own photographs.
              </p>

              <ArrowLink to="/case-study/folium" onInverse className="mt-7">
                Folium Project Evidence
              </ArrowLink>
            </LayeredSurface>
          </ScrollReveal>

          {/* Topics, each with its honest stage */}
          <ol className="rows lg:-mt-4">
            {researchAreas.map((area, index) => (
              <li key={area.title}>
                <ScrollReveal delay={index * 50} className="flex items-baseline gap-5 py-4">
                  <span className="text-small font-semibold tabular-nums text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                      <h4 className="text-body font-bold text-ink">{area.title}</h4>
                      <Tag tone={area.stage === 'Research interest' ? 'neutral' : 'lavender'}>{area.stage}</Tag>
                    </div>
                    <p className="mt-0.5 text-small text-ink-soft">{area.description}</p>
                    {area.evidence && <p className="mt-1 text-caption text-ink-muted">Where: {area.evidence}</p>}
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>

        <ScrollReveal className="mt-6">
          <p className="text-small text-ink-muted">
            No publications yet. Findings so far are internal experiment reports and engineering audits.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* How an investigation runs */}
          <ScrollReveal>
            <h3 className="text-eyebrow font-semibold uppercase text-ink-muted">Method</h3>
            <ol className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-small font-medium text-ink">
              {researchMethod.map((step, i) => (
                <li key={step} className="flex items-center gap-2.5">
                  <span className={i === researchMethod.length - 1 ? 'text-accent' : ''}>{step}</span>
                  {i < researchMethod.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </ScrollReveal>

          {/* Data research, kept and placed accurately */}
          <ScrollReveal delay={80}>
            <h3 className="text-eyebrow font-semibold uppercase text-ink-muted">Data Research</h3>
            <p className="mt-4 text-small text-ink-soft">
              <span className="font-semibold text-ink">Ghana agricultural-chemical data landscape.</span> An
              investigation of how pesticide-residue data is distributed across regulatory and academic sources:
              seven checksum-locked documents, 346 quotes verified against their source pages and 708 canonical
              observations.
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {researchSources.map((source) => (
                <li key={source.abbreviation || source.name}>
                  <Tag title={source.name}>{source.abbreviation || source.name}</Tag>
                </li>
              ))}
            </ul>
            <ArrowLink to="/case-study/agrichem" className="mt-5">
              Explore Research Case Study
            </ArrowLink>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
