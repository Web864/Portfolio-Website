import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ProjectGrid from '../components/ProjectGrid';

export default function Projects() {
  return (
    <div className="space-y-10">
      <Seo path="/projects" />
      <PageHeader
        eyebrow="Projects"
        title={
          <>
            Things I’ve <span className="gradient-text">built</span>
          </>
        }
      >
        <p>Live products and apps in development. Select a screenshot to enlarge it, or open the live site and code.</p>
      </PageHeader>
      <ProjectGrid />
    </div>
  );
}
