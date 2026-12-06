import { useState } from 'react';
import { Card } from '../components/Card/Card';
import { Text } from '../components/Text/Text';
import { RadioButton } from '../components/RadioButton/RadioButton';
import { HeroImage } from '../components/HeroImage/HeroImage';

// Developer environment and preferred development tools.
const setupItems = [
  {
    title: 'Visual Studio Code Setup',
    description:
      'Visual Studio Code is my primary code editor. I use extensions such as ESLint, Prettier, Docker, GitLens, and WSL to support development and maintain code quality.',
  },
  {
    title: 'Terminal Setup',
    description:
      'I use the Ubuntu terminal through Windows Subsystem for Linux (WSL). My terminal supports Git, npm, Docker, Ruby on Rails, Python, and other development commands.',
  },
  {
    title: 'Preferred Editor Font',
    description:
      'A clear monospace font helps improve code readability and makes it easier to identify programming symbols and syntax.',
  },
  {
    title: 'Version Control',
    description:
      'I use Git and GitHub for source control, feature branches, commits, repository management, and continuous integration.',
  },
  {
    title: 'Code Quality',
    description:
      'I use ESLint, Prettier, Husky, and automated unit tests to maintain consistent and reliable code.',
  },
  {
    title: 'Development Environment',
    description:
      'My development environment includes Windows, Ubuntu WSL, Node.js, npm, Docker, and Visual Studio Code.',
  },
];

// Available fonts for the interactive code preview.
const fonts = ['Consolas', 'Fira Code', 'Cascadia Code', 'Courier New'];

// Displays development environment and interactive font preview.
const DeveloperSetup = () => {
  const [selectedFont, setSelectedFont] = useState('Consolas');

  return (
    <main className="developer-setup-page">
      {/* Page introduction */}
      <section className="page-heading">
        <span className="eyebrow">MY WORKSPACE</span>

        <h1>Developer Setup</h1>

        <Text textColor="#cbd5e1" fontSize="18px">
          My development environment is configured to support productivity, code quality, software
          testing, and efficient application development.
        </Text>
      </section>

      {/* Development environment banner */}
      <section className="setup-banner">
        <HeroImage
          src="/images/developer-setup.png"
          alt="Visual Studio Code development environment"
          title="My Development Workspace"
          description="Code, test, collaborate, and deploy."
          width="100%"
          height="300px"
          backgroundColor="#1e293b"
          textColor="#f8fafc"
          borderRadius="12px"
        />
      </section>

      {/* Development environment information */}
      <section className="setup-section">
        <h2>My Development Environment</h2>

        <div className="setup-grid">
          {setupItems.map((item) => (
            <Card
              key={item.title}
              title={item.title}
              description={item.description}
              backgroundColor="#1e293b"
              textColor="#f8fafc"
              width="100%"
              borderRadius="10px"
            />
          ))}
        </div>
      </section>

      {/* Interactive editor font preview */}
      <section className="font-section">
        <h2>Editor Font Preview</h2>

        <Text textColor="#cbd5e1" fontSize="16px">
          Select a font to preview how source code appears in different monospace editor fonts.
        </Text>

        <div className="font-options">
          {fonts.map((font) => (
            <RadioButton
              key={font}
              label={font}
              value={font}
              name="editor-font"
              checked={selectedFont === font}
              onChange={setSelectedFont}
              backgroundColor="#1e293b"
              textColor="#f8fafc"
            />
          ))}
        </div>

        <div className="code-preview">
          <p>Selected font: {selectedFont}</p>

          <pre
            style={{
              fontFamily: `"${selectedFont}", monospace`,
            }}
          >
            <code>
              {`// Welcome to my portfolio

const developer = {
  name: 'Mariam Okuniyi',
  role: 'Full Stack Developer',
  passion: 'Build. Test. Deploy.',
};

console.log(developer);`}
            </code>
          </pre>
        </div>
      </section>

      {/* Frequently used terminal commands */}
      <section className="terminal-section">
        <h2>Frequently Used Terminal Commands</h2>

        <div className="terminal-preview">
          <pre>
            <code>
              {`$ code .
$ npm install
$ npm start
$ npm test
$ npm run build
$ npm run storybook
$ git status
$ git add .
$ git commit -m "Update project"
$ git push
$ docker build -t portfolio .
$ docker ps`}
            </code>
          </pre>
        </div>
      </section>
    </main>
  );
};

export default DeveloperSetup;
