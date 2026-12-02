import type { ReactNode } from 'react';
import { Lock } from 'lucide-react';
import { Project, ProjectEvidence } from '../../types';
import { getProjectCover, projectMedia } from '../../data/projectMedia';
import { ScrollReveal } from '../ScrollReveal';
import { ArrowLink } from '../ui/ArrowLink';
import { Button } from '../ui/Button';
import { LayeredSurface } from '../ui/LayeredSurface';
import { StatusTag, Tag } from '../ui/Tag';
import { ProjectScreen } from './ProjectScreen';

interface ProjectEvidenceSectionProps {
  project: Project;
  evidence: ProjectEvidence;
}

function Block({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <section>
      <ScrollReveal>
        <h2 className="eyebrow">
          {number}. {title}
        </h2>
      </ScrollReveal>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/**
 * Evidence-based presentation of a team project: organisation and
 * programme, the role exactly as documented, the product, the verified
 * stack, the team and the real interface, with links to the live
 * application and the source. What the individual did and what the team
 * built are kept visibly apart.
 */
export function ProjectEvidenceSection({ project, evidence }: ProjectEvidenceSectionProps) {
  const cover = getProjectCover(project.id);
  const moreMedia = (projectMedia[project.id] ?? []).slice(1);
  let sectionNum = 0;
  const nextSection = () => String(++sectionNum).padStart(2, '0');

  return (
    <article className="container-content">
      <header>
        <ArrowLink to="/" back className="!text-ink-muted">
          Back to home
        </ArrowLink>

        <ScrollReveal className="mt-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="eyebrow">
              {evidence.organization} · {evidence.programme}
            </p>
            <StatusTag status={project.status} />
          </div>

          <h1 className="mt-5 max-w-4xl break-words text-display font-extrabold text-ink text-balance">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-lead font-medium text-ink-muted md:text-xl">{evidence.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            {project.liveUrl && (
              <Button href={project.liveUrl} external icon="diagonal">
                Open Live Application
              </Button>
            )}
            {project.repoUrl && (
              <ArrowLink href={project.repoUrl} external>
                View GitHub repository
              </ArrowLink>
            )}
            {project.isPrivateRepo && (
              <Tag className="px-3 py-1.5">
                <Lock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Source Code Private
              </Tag>
            )}
            {evidence.resources?.map((res) => (
              <ArrowLink key={res.url} href={res.url} external>
                {res.label}
              </ArrowLink>
            ))}
          </div>
        </ScrollReveal>
      </header>

      {/* The actual interface */}
      {cover && (
        <ScrollReveal className="mt-14 max-w-4xl">
          <figure className="group">
            <ProjectScreen project={project} eager />
            <figcaption className="mt-4 text-small text-ink-muted">{cover.caption}</figcaption>
          </figure>
        </ScrollReveal>
      )}

      {moreMedia.length > 0 && (
        <div className="mt-10 grid max-w-4xl gap-grid sm:grid-cols-2 lg:grid-cols-3">
          {moreMedia.map((item) => (
            <ScrollReveal key={item.src}>
              <figure className="flex h-full flex-col">
                <div className="overflow-hidden rounded-card border border-line/10 bg-surface-sunken p-2">
                  <img
                    className="mx-auto max-h-80 w-auto rounded object-contain"
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {item.caption && <figcaption className="mt-3 text-small text-ink-muted">{item.caption}</figcaption>}
              </figure>
            </ScrollReveal>
          ))}
        </div>
      )}

      <div className="mt-16 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        {/* Verified stack */}
        <aside className="lg:sticky lg:top-28 lg:order-last">
          <ScrollReveal>
            <LayeredSurface stack="none" tone="sunken" faceClassName="p-6">
              <h2 className="text-small font-semibold text-ink">Verified stack</h2>
              <dl className="mt-4 space-y-4">
                {evidence.stack.map((group) => (
                  <div key={group.layer}>
                    <dt className="text-caption text-ink-muted">{group.layer}</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => {
                        const resource =
                          item.startsWith('Tɛkyerɛma') &&
                          evidence.resources?.find((r) => r.url.includes('tekyerema-lang'));
                        return resource ? (
                          <a
                            key={item}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block"
                          >
                            <Tag tone="surface" className="underline decoration-accent/40 underline-offset-2 hover:decoration-accent">
                              {item}
                            </Tag>
                          </a>
                        ) : (
                          <Tag key={item} tone="surface">
                            {item}
                          </Tag>
                        );
                      })}
                    </dd>
                  </div>
                ))}
              </dl>
            </LayeredSurface>
          </ScrollReveal>
        </aside>

        <div className="max-w-3xl space-y-16">
          <Block number={nextSection()} title="Overview">
            <ScrollReveal>
              <p className="text-title font-medium text-ink md:text-xl md:leading-relaxed">{evidence.overview[0]}</p>
              {evidence.overview.slice(1).map((paragraph) => (
                <p key={paragraph} className="mt-4 text-body text-ink-soft">
                  {paragraph}
                </p>
              ))}
            </ScrollReveal>
          </Block>

          <Block number={nextSection()} title="My Documented Role">
            <ScrollReveal>
              <p className="text-title-lg font-bold text-ink">{evidence.role.title}</p>
              <p className="mt-2 text-lead text-ink-soft">{evidence.role.scope}</p>
              {evidence.source && (
                <p className="mt-4 text-small text-ink-muted">
                  This is the role as recorded in the project README. It documents responsibilities at this level, so
                  nothing more specific is claimed here.
                </p>
              )}
            </ScrollReveal>
          </Block>

          <Block number={nextSection()} title="What the Team Built">
            <ScrollReveal>
              <p className="mb-5 text-small text-ink-muted">
                Capabilities of the whole product, credited to the {evidence.team.length}-member team ({evidence.organization}).
              </p>
              <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
                {evidence.teamCapabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-3 text-body text-ink-soft">
                    <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-lavender" aria-hidden="true" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </Block>

          {evidence.architecture && evidence.architecture.length > 0 && (
            <Block number={nextSection()} title="Technical Architecture">
              <ol className="rows">
                {evidence.architecture.map((item, i) => (
                  <li key={item.layer}>
                    <ScrollReveal delay={i * 60} className="flex items-baseline gap-5 py-4">
                      <span className="text-small font-semibold tabular-nums text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <p className="text-body font-bold text-ink">{item.layer}</p>
                        <p className="mt-0.5 text-small text-ink-soft">{item.desc}</p>
                      </div>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>

              {evidence.flows && evidence.flows.length > 0 && (
                <div className="mt-8 space-y-4">
                  {evidence.flows.map((flow) => (
                    <ScrollReveal key={flow.title}>
                      <LayeredSurface stack="none" tone="sunken" faceClassName="p-5">
                        <p className="text-caption font-semibold uppercase text-ink-muted">{flow.title}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {flow.steps.map((step, idx) => (
                            <span key={step} className="inline-flex items-center gap-2">
                              <Tag tone="surface">{step}</Tag>
                              {idx < flow.steps.length - 1 && (
                                <span className="text-small text-ink-muted" aria-hidden="true">
                                  →
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </LayeredSurface>
                    </ScrollReveal>
                  ))}
                </div>
              )}
            </Block>
          )}

          {evidence.languageStatus && evidence.languageStatus.length > 0 && (
            <Block number={nextSection()} title="Multilingual Support Status">
              <ul className="rows -mt-4">
                {evidence.languageStatus.map((item, index) => (
                  <li key={item.language}>
                    <ScrollReveal
                      delay={index * 50}
                      className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,4fr)]"
                    >
                      <p className="text-body font-bold text-ink">{item.language}</p>
                      <p className="text-small text-ink-soft">{item.status}</p>
                    </ScrollReveal>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          <Block number={nextSection()} title="Team">
            <ul className="rows -mt-4">
              {evidence.team.map((member, index) => (
                <li key={member.name}>
                  <ScrollReveal
                    delay={index * 60}
                    className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                  >
                    <p className="text-body font-bold text-ink">
                      {member.name}
                      {member.isSelf && (
                        <Tag tone="cream" className="ml-2 align-middle">
                          Me
                        </Tag>
                      )}
                    </p>
                    <p className="text-body text-ink-soft">{member.role}</p>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
          </Block>

          {evidence.source && (
            <ScrollReveal>
              <p className="text-small text-ink-muted">
                Source for the role, team, stack and capabilities:{' '}
                <a
                  href={evidence.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent"
                >
                  {evidence.source.label}
                </a>
                .
              </p>
            </ScrollReveal>
          )}

          <ArrowLink to="/" back>
            Back to all work
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}
