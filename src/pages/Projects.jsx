import Seo from '../components/Seo';
import SectionTitle from '../components/SectionTitle';
import ProjectGrid from '../components/ProjectGrid';

export default function Projects() {
  return (
    <div className="space-y-10">
      <Seo path="/projects" />
      <header>
        <SectionTitle
          title="Projects"
          subtitle="Selected React, Tailwind and JavaScript projects. Select a screenshot to enlarge it, or open the code on GitHub."
        />
      </header>
      <ProjectGrid />
    </div>
  );
}
