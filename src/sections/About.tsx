import { SectionHeader } from '../components/SectionHeader';
import { MetadataItem } from '../components/MetadataItem';
import { ScrollReveal } from '../components/ScrollReveal';
import { LayeredSurface } from '../components/ui/LayeredSurface';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-content">
        <SectionHeader title="About Me" />

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
          {/* Main content */}
          <div className="space-y-5">
            <ScrollReveal>
              <p className="text-title font-semibold text-ink md:text-xl md:leading-relaxed">
                I'm Joshua Winyelsum, a software engineer and independent computer vision researcher, and a BSc
                Computer Science student at the University for Development Studies in Ghana.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <p className="text-body text-ink-soft">
                I build the systems intelligent features depend on: APIs, relational data models, offline-first
                clients and the tests that hold them together. That work includes a production platform with verified
                payments and private applicant records, and an offline field-survey system tested against PostgreSQL.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={140}>
              <p className="text-body text-ink-soft">
                What I investigate is visual perception outside the lab. The photos that matter in my work are taken
                in fields and classrooms, on ordinary phones and in uneven light. In Folium I run controlled
                experiments on how a leaf classifier copes with colour and lighting shifts; in Notant I build reading
                of examination sheets from phone photographs that hands every uncertain mark to a person.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-body text-ink-soft">
                The two halves need each other. A model is only useful inside a system that measures it, knows when to
                abstain and keeps working without a connection, and that system is an engineering problem.
              </p>
            </ScrollReveal>
          </div>

          {/* Metadata */}
          <ScrollReveal delay={120}>
            <LayeredSurface tone="inverse" stack="none">
              <dl className="space-y-6">
                <MetadataItem onInverse label="From" value="Bawku, Upper East Region, Ghana" />
                <MetadataItem onInverse label="Currently" value="Tamale, Ghana" />
                <MetadataItem onInverse label="Education" value="BSc Computer Science, UDS" />
                <MetadataItem onInverse label="Research" value="Robust visual perception" />
                <MetadataItem onInverse label="Languages" value="English · Kusaal" />
              </dl>
            </LayeredSurface>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
