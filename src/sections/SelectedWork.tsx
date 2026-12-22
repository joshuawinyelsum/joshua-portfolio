import { SectionHeader } from '../components/SectionHeader';
import { ProjectCollection } from '../components/projects/ProjectCollection';
import { WorkRow } from '../components/projects/WorkRow';
import { selectedWork } from '../data/projects';

export function SelectedWork() {
  return (
    <section id="work" className="section">
      <div className="container-content">
        <SectionHeader
          title="Selected Work"
          subtitle="Field data systems, computer vision and the infrastructure between them."
          accent="computer vision"
        />

        <div>
          {selectedWork.map((project, index) => (
            <WorkRow key={project.id} project={project} index={index} />
          ))}
        </div>

        <ProjectCollection />
      </div>
    </section>
  );
}
