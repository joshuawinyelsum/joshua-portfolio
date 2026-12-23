import { Hero } from '../sections/Hero';
import { Story } from '../sections/Story';
import { About } from '../sections/About';
import { EngineeringStack } from '../sections/EngineeringStack';
import { FeaturedProjects } from '../sections/FeaturedProjects';
import { Research } from '../sections/Research';
import { Experience } from '../sections/Experience';
import { LeadershipCommunity } from '../sections/LeadershipCommunity';
import { CurrentlyBuilding } from '../sections/CurrentlyBuilding';
import { Philosophy } from '../sections/Philosophy';
import { Education } from '../sections/Education';
import { Credentials } from '../sections/Credentials';
import { CareerDirection } from '../sections/CareerDirection';
import { Contact } from '../sections/Contact';
import { Footer } from '../sections/Footer';
import { usePageMeta } from '../hooks/usePageMeta';

export function Home() {
  usePageMeta('/');

  return (
    <>
      <main>
        <Hero />
        <Story />
        <FeaturedProjects />
        <About />
        <EngineeringStack />
        <Research />
        <Experience />
        <LeadershipCommunity />
        <CurrentlyBuilding />
        <Philosophy />
        <Education />
        <Credentials />
        <CareerDirection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
