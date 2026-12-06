import { Card } from '../components/Card/Card';
import { Text } from '../components/Text/Text';
import { Table } from '../components/Table/Table';

// Technical skills grouped by specialization.
const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'JavaScript, TypeScript, Python, Ruby, PHP, SQL, HTML and CSS.',
  },
  {
    title: 'Frontend Development',
    description:
      'React, Styled Components, Bootstrap, responsive design and reusable UI components.',
  },
  {
    title: 'Backend Development',
    description: 'Node.js, Express.js, Ruby on Rails, Flask, PHP and REST APIs.',
  },
  {
    title: 'Database Management',
    description: 'MySQL, PostgreSQL, SQLite, ActiveRecord and database design.',
  },
  {
    title: 'Software Quality Assurance',
    description:
      'Manual testing, automated testing, regression testing, smoke testing, API testing and mobile application testing.',
  },
  {
    title: 'DevOps & CI/CD',
    description:
      'Docker, GitHub Actions, Git, continuous integration, automated code quality checks and production builds.',
  },
];

// Development and testing tools.
const toolRows = [
  {
    cells: ['Development', 'Visual Studio Code, WSL, npm, Git'],
  },
  {
    cells: ['Version Control', 'GitHub, Git'],
  },
  {
    cells: ['Test Automation', 'Selenium, Playwright, Cypress, Appium'],
  },
  {
    cells: ['Unit Testing', 'Jest, React Testing Library'],
  },
  {
    cells: ['Code Quality', 'ESLint, Prettier, Husky'],
  },
  {
    cells: ['UI Development', 'Storybook, Styled Components'],
  },
  {
    cells: ['Deployment', 'Docker, Nginx, GitHub Actions'],
  },
  {
    cells: ['Project Management', 'Jira'],
  },
  {
    cells: ['Security Testing', 'OWASP ZAP, Kali Linux'],
  },
];

// Skills page displaying technical knowledge and development tools.
const Skills = () => {
  return (
    <main className="skills-page">
      {/* Page introduction */}
      <section className="page-heading">
        <span className="eyebrow">MY TECHNICAL EXPERTISE</span>

        <h1>Skills & Technologies</h1>

        <Text textColor="#cbd5e1" fontSize="18px">
          My technical skills combine full stack web development with professional software quality
          assurance experience. I enjoy building reliable applications, improving software quality,
          and continuously learning new technologies.
        </Text>
      </section>

      {/* Languages and frameworks */}
      <section className="skills-section">
        <h2>Languages, Frameworks & Technical Skills</h2>

        <div className="skills-grid">
          {skillGroups.map((skill) => (
            <Card
              key={skill.title}
              title={skill.title}
              description={skill.description}
              backgroundColor="#1e293b"
              textColor="#f8fafc"
              width="100%"
              borderRadius="10px"
            />
          ))}
        </div>
      </section>

      {/* Development tools */}
      <section className="tools-section">
        <h2>Development & Testing Tools</h2>

        <Text textColor="#cbd5e1" fontSize="16px">
          These are some of the tools I have used throughout my professional experience and academic
          projects.
        </Text>

        <div className="table-wrapper">
          <Table
            headers={['Category', 'Tools']}
            rows={toolRows}
            backgroundColor="#1e293b"
            textColor="#f8fafc"
            headerColor="#134e4a"
          />
        </div>
      </section>
    </main>
  );
};

export default Skills;
