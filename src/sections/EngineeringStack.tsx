import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ScrollReveal } from '../components/ScrollReveal';
import { TechTag } from '../components/TechTag';
import { skills, skillCategories } from '../data/skills';
import { deployedWork, projects } from '../data/projects';
import type { Skill } from '../types';

const allProjects = [...projects, ...deployedWork];

/** How long the pointer may be outside a technology and its detail before it closes. */
const CLOSE_DELAY = 220;
/** Space kept between the detail and the edge of the window. */
const EDGE = 16;
/** Height kept clear for the fixed navigation bar when the detail opens upwards. */
const NAV_CLEARANCE = 80;

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

interface Placement {
  side: 'below' | 'above';
  shift: number;
}

function ProjectRef({ id }: { id: string }) {
  const project = allProjects.find((p) => p.id === id);
  if (!project) return null;

  if (project.hasCaseStudy !== false) {
    return (
      <Link to={project.ctaLink} className="stack-detail__project">
        {project.title}
      </Link>
    );
  }
  if (project.liveUrl) {
    return (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="stack-detail__project">
        {project.title}
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </a>
    );
  }
  return <span className="stack-detail__project stack-detail__project--plain">{project.title}</span>;
}

interface TechItemProps {
  skill: Skill;
  isOpen: boolean;
  isSubdued: boolean;
  onOpen: (pinned: boolean) => void;
  onToggle: () => void;
  onClose: () => void;
  onPointerInside: () => void;
  onPointerOutside: () => void;
}

/**
 * One technology and its detail. The detail is anchored to the technology,
 * sits inside the same wrapper (so moving the pointer into it, or tabbing
 * into its links, keeps it open), and is measured after it renders so it
 * never leaves the window. It is absolutely positioned, so nothing around
 * it moves when it opens.
 */
function TechItem({ skill, isOpen, isSubdued, onOpen, onToggle, onClose, onPointerInside, onPointerOutside }: TechItemProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // Returning focus to the technology after closing must not reopen it.
  const suppressFocusOpen = useRef(false);
  const focusTrigger = () => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    if (document.activeElement !== trigger) suppressFocusOpen.current = true;
    trigger.focus();
  };
  const [placement, setPlacement] = useState<Placement>({ side: 'below', shift: 0 });
  const panelId = `stack-detail-${slug(skill.name)}`;

  const measure = useCallback(() => {
    const card = cardRef.current;
    const trigger = triggerRef.current;
    if (!card || !trigger) return;

    const viewportWidth = document.documentElement.clientWidth;
    const triggerRect = trigger.getBoundingClientRect();
    const width = card.offsetWidth;
    const height = card.offsetHeight;

    // Horizontal: start at the technology's left edge, then pull back inside the window.
    let left = triggerRect.left;
    if (left + width > viewportWidth - EDGE) left = viewportWidth - EDGE - width;
    if (left < EDGE) left = EDGE;

    // Vertical: below by default; above only when below does not fit and above does.
    const spaceBelow = window.innerHeight - triggerRect.bottom;
    const spaceAbove = triggerRect.top - NAV_CLEARANCE;
    const side = spaceBelow < height + EDGE && spaceAbove > height + EDGE ? 'above' : 'below';

    setPlacement((current) => {
      const shift = Math.round(left - triggerRect.left);
      return current.side === side && current.shift === shift ? current : { side, shift };
    });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, [isOpen, measure]);

  return (
    <span
      ref={wrapperRef}
      className="stack-item"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onPointerInside();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') onPointerOutside();
      }}
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null;
        if (next && !wrapperRef.current?.contains(next)) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          event.stopPropagation();
          onClose();
          focusTrigger();
        }
      }}
    >
      <TechTag
        ref={triggerRef}
        name={skill.name}
        isActive={isOpen}
        isSubdued={isSubdued}
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') onOpen(false);
        }}
        onFocus={(event) => {
          // Keyboard focus opens the detail; a mouse click is handled by onClick.
          if (suppressFocusOpen.current) {
            suppressFocusOpen.current = false;
            return;
          }
          if (event.currentTarget.matches(':focus-visible')) onOpen(false);
        }}
        onClick={onToggle}
      />

      {isOpen && (
        <div
          className={`stack-detail stack-detail--${placement.side}`}
          style={{ left: placement.shift }}
        >
          <div
            ref={cardRef}
            id={panelId}
            role="group"
            aria-labelledby={`${panelId}-title`}
            className="stack-detail__card"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-eyebrow font-semibold uppercase text-ink-muted">{skill.category}</p>
                <h4 id={`${panelId}-title`} className="mt-1.5 text-body font-bold text-ink">
                  {skill.name}
                </h4>
              </div>
              <button
                type="button"
                className="stack-detail__close"
                onClick={() => {
                  onClose();
                  focusTrigger();
                }}
                aria-label={`Close ${skill.name} details`}
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-2 text-small text-ink-soft">{skill.summary}</p>

            {skill.usedIn.length > 0 ? (
              <>
                <p className="mt-4 text-eyebrow font-semibold uppercase text-ink-muted">Used in</p>
                <ul className="mt-2 space-y-2.5">
                  {skill.usedIn.map((item) => (
                    <li key={item.id} className="text-small">
                      <ProjectRef id={item.id} />
                      <span className="block text-ink-soft">{item.use}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-4 text-small text-ink-muted">Not used in a portfolio project yet.</p>
            )}
          </div>
        </div>
      )}
    </span>
  );
}

export function EngineeringStack() {
  const [openName, setOpenName] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const close = useCallback(() => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
    setOpenName(null);
    setPinned(false);
  }, []);

  // A tap or click outside the open technology closes it, and so does
  // Escape when the detail was opened by hovering (focus is elsewhere).
  useEffect(() => {
    if (!openName) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest('.stack-item')) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openName, close]);

  useEffect(() => cancelClose, []);

  return (
    <section id="stack" className="section">
      <div className="container-content">
        <SectionHeader
          title="Engineering Stack"
          subtitle="Technologies behind the work, and what each one did."
          accent="what each one did."
        />

        <p className="-mt-6 mb-10 max-w-2xl text-small text-ink-muted md:-mt-10">
          Hover, focus or tap a technology to see how I have used it and in which projects.
        </p>

        <div className="grid gap-x-grid gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, catIndex) => (
            <ScrollReveal key={category} delay={catIndex * 60}>
              <h3 className="text-small font-semibold text-ink">{category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill) => {
                    const isOpen = openName === skill.name;

                    return (
                      <TechItem
                        key={skill.name}
                        skill={skill}
                        isOpen={isOpen}
                        isSubdued={openName !== null && !isOpen}
                        onOpen={(pin) => {
                          cancelClose();
                          // Hovering another technology replaces a pinned one.
                          if (openName !== skill.name) {
                            setOpenName(skill.name);
                            setPinned(pin);
                          }
                        }}
                        onToggle={() => {
                          cancelClose();
                          if (isOpen && pinned) {
                            close();
                          } else {
                            setOpenName(skill.name);
                            setPinned(true);
                          }
                        }}
                        onClose={close}
                        onPointerInside={cancelClose}
                        onPointerOutside={() => {
                          if (pinned && isOpen) return;
                          cancelClose();
                          closeTimer.current = window.setTimeout(() => {
                            closeTimer.current = null;
                            setOpenName((current) => (current === skill.name ? null : current));
                          }, CLOSE_DELAY);
                        }}
                      />
                    );
                  })}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
