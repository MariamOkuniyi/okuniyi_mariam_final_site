// Defines the information required for each portfolio project.
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  technologies: string[];
  category: string;
}

// Coursework projects displayed on the Work page.
export const projects: Project[] = [
  {
    id: 1,
    title: 'UI Garden Component Library',
    description:
      'A reusable React component library containing nine UI components, Storybook documentation, automated unit tests, and Docker deployment.',
    image: '/images/ui-garden.png',
    link: 'https://github.com/MariamOkuniyi/okuniyi-ui-garden',
    technologies: ['React', 'TypeScript', 'Styled Components', 'Storybook', 'Docker', 'Jest'],
    category: 'Frontend',
  },
  {
    id: 2,
    title: 'Automated Code Quality Pipeline',
    description:
      'An enhanced React component library with automated code formatting, linting, unit testing, Git hooks, and continuous integration using GitHub Actions.',
    image: '/images/code-quality.png',
    link: 'https://github.com/MariamOkuniyi/okuniyi-ui-garden-assignment13',
    technologies: ['React', 'TypeScript', 'ESLint', 'Prettier', 'Husky', 'GitHub Actions'],
    category: 'DevOps',
  },
  {
    id: 3,
    title: 'Omart Modest Wear',
    description:
      'An e-commerce application for modest clothing featuring product categories, inventory management, and an administrative dashboard.',
    image: '/images/omart-modest-wear.png',
    link: 'https://github.com/MariamOkuniyi/omart_modest_wear',
    technologies: ['Ruby', 'Ruby on Rails', 'ActiveAdmin', 'Devise', 'SQL'],
    category: 'Full Stack',
  },
  {
    id: 4,
    title: 'Interactive APIs with Flask and Dash',
    description:
      'A Python application featuring REST API endpoints for image conversion and input validation, alongside an interactive data visualization dashboard.',
    image: '/images/flask-dash.png',
    link: '',
    technologies: ['Python', 'Flask', 'Dash', 'Pillow', 'REST API'],
    category: 'Backend',
  },
  {
    id: 5,
    title: 'Customer Relationship Management System',
    description:
      'A Ruby on Rails application for managing customer information using database models and an administrative interface.',
    image: '/images/crm.png',
    link: 'https://github.com/MariamOkuniyi/customer_relation_manager',
    technologies: ['Ruby', 'Ruby on Rails', 'ActiveRecord', 'ActiveAdmin'],
    category: 'Full Stack',
  },
  {
    id: 6,
    title: 'CareSpot — SQLite CRUD Application',
    description:
      'A Python database application demonstrating create, read, update, and delete operations with SQLite and Pandas.',
    image: '/images/sqlite-crud.png',
    link: 'https://github.com/MariamOkuniyi/carespot',
    technologies: ['Python', 'SQLite', 'Pandas'],
    category: 'Backend',
  },
];
