import { useState } from 'react';
import { Card } from '../components/Card/Card';
import { Dropdown } from '../components/Dropdown/Dropdown';
import { Label } from '../components/Label/Label';
import { Text } from '../components/Text/Text';
import { Img } from '../components/Img/Img';
import { Button } from '../components/Button/Button';
import { projects } from '../data/projects';

// Categories available for filtering projects.
const categories = [
  { value: 'All', label: 'All Projects' },
  { value: 'Frontend', label: 'Frontend Development' },
  { value: 'Backend', label: 'Backend Development' },
  { value: 'Full Stack', label: 'Full Stack Development' },
  { value: 'DevOps', label: 'DevOps & CI/CD' },
];

// Displays coursework projects and category filtering.
const Work = () => {
  const [category, setCategory] = useState('All');

  // Filter projects based on the selected category.
  const filteredProjects =
    category === 'All' ? projects : projects.filter((project) => project.category === category);

  return (
    <main className="work-page">
      {/* Page introduction */}
      <section className="page-heading">
        <span className="eyebrow">MY COURSEWORK</span>

        <h1>Featured Projects</h1>

        <Text textColor="#cbd5e1" fontSize="18px">
          Explore the applications and technical projects I have developed throughout my Full Stack
          Web Development program at RRC Polytech.
        </Text>
      </section>

      {/* Project filtering */}
      <section className="project-filter">
        <Label htmlFor="project-category" textColor="#cbd5e1">
          Filter by category:
        </Label>

        <Dropdown
          id="project-category"
          options={categories}
          value={category}
          onChange={setCategory}
          backgroundColor="#1e293b"
          textColor="#f8fafc"
        />

        <Text textColor="#94a3b8" fontSize="14px">
          Showing {filteredProjects.length} of {projects.length} projects
        </Text>
      </section>

      {/* Project cards */}
      <section className="projects-grid" aria-label="Coursework projects">
        {filteredProjects.map((project) => (
          <article className="project-item" key={project.id}>
            <Img
              src={project.image}
              alt={`${project.title} screenshot`}
              width="100%"
              height="200px"
              borderRadius="8px"
              loading="lazy"
            />

            <Card
              title={project.title}
              description={project.description}
              backgroundColor="#1e293b"
              textColor="#f8fafc"
              width="100%"
              borderRadius="8px"
            />

            <div className="project-details">
              <span className="project-category">{project.category}</span>

              <h4>Technologies Used</h4>

              <div className="tech-list">
                {project.technologies.map((technology) => (
                  <span className="tech-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <Button
                backgroundColor="#5eead4"
                textColor="#0f172a"
                disabled={!project.link}
                onClick={() => window.open(project.link, '_blank', 'noopener,noreferrer')}
              >
                {project.link ? 'View GitHub Repository' : 'Repository Unavailable'}
              </Button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Work;
