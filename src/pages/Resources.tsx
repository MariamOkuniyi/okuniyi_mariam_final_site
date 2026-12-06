import { Card } from '../components/Card/Card';
import { Text } from '../components/Text/Text';
import { Button } from '../components/Button/Button';

// Useful learning resources and technical documentation.
const resources = [
  {
    title: 'MDN Web Docs',
    icon: '🌐',
    summary:
      'Comprehensive documentation for HTML, CSS, JavaScript, and modern web development technologies.',
    link: 'https://developer.mozilla.org/',
  },
  {
    title: 'React Documentation',
    icon: '⚛️',
    summary:
      'Official React documentation covering components, hooks, state management, and modern frontend development.',
    link: 'https://react.dev/',
  },
  {
    title: 'freeCodeCamp',
    icon: '💻',
    summary:
      'Free interactive coding tutorials, certifications, and practical software development projects.',
    link: 'https://www.freecodecamp.org/',
  },
  {
    title: 'Storybook',
    icon: '📚',
    summary:
      'Documentation for developing, testing, and documenting reusable user interface components in isolation.',
    link: 'https://storybook.js.org/',
  },
  {
    title: 'Docker Documentation',
    icon: '🐳',
    summary:
      'Official guides for containerization, Docker images, containers, and application deployment.',
    link: 'https://docs.docker.com/',
  },
  {
    title: 'GitHub Documentation',
    icon: '🔧',
    summary:
      'Resources for version control, repository management, collaboration, and automated CI/CD workflows.',
    link: 'https://docs.github.com/',
  },
  {
    title: 'Playwright',
    icon: '🎭',
    summary:
      'Documentation for automated end-to-end testing of modern web applications across different browsers.',
    link: 'https://playwright.dev/',
  },
  {
    title: 'TypeScript Documentation',
    icon: '📝',
    summary:
      'Official documentation for building maintainable and type-safe JavaScript applications.',
    link: 'https://www.typescriptlang.org/docs/',
  },
  {
    title: 'Ruby on Rails Guides',
    icon: '💎',
    summary: 'Practical guides for building full stack web applications using Ruby on Rails.',
    link: 'https://guides.rubyonrails.org/',
  },
];

// Displays recommended software development resources.
const Resources = () => {
  return (
    <main className="resources-page">
      {/* Page introduction */}
      <section className="page-heading">
        <span className="eyebrow">CONTINUOUS LEARNING</span>

        <h1>Developer Resources</h1>

        <Text textColor="#cbd5e1" fontSize="18px">
          A collection of useful documentation, learning platforms, and technical resources for
          software development, testing, and continuous learning.
        </Text>
      </section>

      {/* Resource cards */}
      <section className="resources-grid" aria-label="Developer learning resources">
        {resources.map((resource) => (
          <article className="resource-item" key={resource.title}>
            <div className="resource-icon" aria-hidden="true">
              {resource.icon}
            </div>

            <Card
              title={resource.title}
              description={resource.summary}
              backgroundColor="#1e293b"
              textColor="#f8fafc"
              width="100%"
              borderRadius="10px"
            />

            <Button
              backgroundColor="#5eead4"
              textColor="#0f172a"
              onClick={() => window.open(resource.link, '_blank', 'noopener,noreferrer')}
            >
              Visit Resource
            </Button>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Resources;
