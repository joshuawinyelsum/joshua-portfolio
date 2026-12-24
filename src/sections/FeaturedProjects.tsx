import { useCallback, useRef, useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { ScrollReveal } from '../components/ScrollReveal';
import { FeaturedCard } from '../components/projects/FeaturedCard';
import { ProjectCollection } from '../components/projects/ProjectCollection';
import { ProjectDetailDrawer } from '../components/projects/ProjectDetailDrawer';
import { featuredProjects } from '../data/projects';
import type { Project } from '../types';

export function FeaturedProjects() {
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const open = useCallback((project: Project, el: HTMLElement) => {
    trigger.current = el;
    setActive(project);
  }, []);

  const close = useCallback(() => {
    setActive(null);
    const el = trigger.current;
    if (el) requestAnimationFrame(() => el.isConnected && el.focus());
  }, []);

  return (
    <section id="work" className="section">
      <div className="container-content">
        <SectionHeader
          title="Featured Projects"
          subtitle="Field data systems, computer vision and the infrastructure between them."
          accent="computer vision"
        />
        <p className="-mt-6 mb-12 max-w-2xl text-body text-ink-soft md:-mt-8">
          Three systems I built. Each window shows a screenshot from the project’s current build, captured with
          demonstration data in December 2026; Open goes to the live deployment where there is one. CFSS runs on
          staging only.
        </p>

        {/* Three equal entries: CFSS and Folium on the first row, Notant in the same-sized cell below. */}
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 80} className="h-full min-w-0">
              <FeaturedCard project={project} index={index} onOpen={open} />
            </ScrollReveal>
          ))}
        </div>

        <ProjectCollection />
      </div>

      <ProjectDetailDrawer project={active} onClose={close} />
    </section>
  );
}
