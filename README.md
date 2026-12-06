# Developer Portfolio — Mariam Okuniyi

A responsive developer portfolio built with React, TypeScript, and reusable UI components. The application showcases my software development projects, technical skills, learning resources, development environment, and professional background in software quality assurance.

The project integrates component-driven development, automated testing, code quality checks, continuous integration, and containerized production deployment.

**Student:** Mariam Okuniyi
**Institution:** Red River College Polytechnic
**Program:** Full Stack Web Development
**Course:** WEBD-3012 — Business Systems Build and Testing
**Assignment:** 14 — Final Portfolio Website

## Project Objectives

- Develop a responsive and professional developer portfolio.
- Reuse UI components developed in previous assignments.
- Implement client-side navigation using React Router.
- Document reusable components using Storybook.
- Maintain code quality through automated formatting, linting, and testing.
- Automate continuous integration using GitHub Actions.
- Deploy a production-ready React application using Docker and Nginx.

## Application Features

- Responsive dark-themed user interface.
- Five dedicated portfolio pages.
- Reusable TypeScript UI components.
- Interactive project category filtering.
- External project repository links.
- Technical skills and development tools overview.
- Curated developer learning resources.
- Interactive developer font selection.
- Automated component and application testing.
- Production deployment using Docker and Nginx.

## Portfolio Pages

| Page            | Route              | Description                                                                                |
| --------------- | ------------------ | ------------------------------------------------------------------------------------------ |
| Home            | `/`                | Professional introduction, personal background, and areas of expertise.                    |
| Work            | `/work`            | Portfolio projects, descriptions, technologies, images, and available repository links.    |
| Skills          | `/skills`          | Programming languages, frameworks, testing technologies, databases, and development tools. |
| Resources       | `/resources`       | Recommended documentation, tutorials, and developer learning platforms.                    |
| Developer Setup | `/developer-setup` | Development environment, editor, terminal, font preferences, and development commands.     |

## Technologies Used

| Technology            | Purpose                                          |
| --------------------- | ------------------------------------------------ |
| React 19              | Frontend application development                 |
| TypeScript 4.9        | Type-safe application development                |
| Create React App      | Application configuration and build management   |
| React Router 6        | Client-side navigation                           |
| Styled Components 6   | Reusable component styling                       |
| CSS3                  | Responsive application layout and styling        |
| Storybook 10          | Component documentation and isolated development |
| Jest                  | Automated testing                                |
| React Testing Library | Component and application testing                |
| ESLint                | Static code analysis                             |
| Prettier              | Consistent code formatting                       |
| Husky                 | Automated Git pre-commit checks                  |
| GitHub Actions        | Continuous integration                           |
| Docker                | Application containerization                     |
| Nginx                 | Production web server                            |
| Node.js 24            | JavaScript runtime and build environment         |
| Git and GitHub        | Version control and source code management       |

## Reusable Component Library

The portfolio incorporates nine reusable UI components developed in previous assignments. Components are implemented using React, TypeScript, and Styled Components.

| Component   | Description                                                                      |
| ----------- | -------------------------------------------------------------------------------- |
| Button      | Reusable interactive button supporting customizable styling and disabled states. |
| Card        | Reusable content container for displaying projects, skills, and resources.       |
| Dropdown    | Selectable dropdown used for project category filtering.                         |
| HeroImage   | Banner component supporting images, titles, and descriptions.                    |
| Img         | Reusable image component supporting customizable dimensions and styling.         |
| Label       | Reusable label for form controls and interface elements.                         |
| RadioButton | Interactive radio selection component used for developer font preferences.       |
| Table       | Structured presentation of technical skills and development tools.               |
| Text        | Reusable text component supporting configurable typography and colours.          |

Each component has an associated TypeScript implementation, type definitions, Storybook stories, and automated test files.

## Project Structure

```text
okuniyi_mariam_final_site/
├── .github/
│   └── workflows/
│       └── ci.yml
├── .husky/
├── .storybook/
├── .vscode/
├── public/
│   ├── images/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Dropdown/
│   │   ├── HeroImage/
│   │   ├── Img/
│   │   ├── Label/
│   │   ├── RadioButton/
│   │   ├── Table/
│   │   └── Text/
│   ├── data/
│   │   └── projects.ts
│   ├── layouts/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── pages/
│   │   ├── DeveloperSetup.tsx
│   │   ├── Home.tsx
│   │   ├── Resources.tsx
│   │   ├── Skills.tsx
│   │   └── Work.tsx
│   ├── stories/
│   ├── App.css
│   ├── App.test.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── index.tsx
│   └── setupTests.ts
├── .dockerignore
├── .gitignore
├── .prettierignore
├── .prettierrc.json
├── Dockerfile
├── nginx.conf
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Prerequisites

- Node.js 24
- npm
- Git
- Docker
- Visual Studio Code or another compatible code editor

The application was developed using Visual Studio Code and Ubuntu through Windows Subsystem for Linux (WSL).

## Installation and Local Development

Clone the repository:

```bash
git clone https://github.com/MariamOkuniyi/okuniyi_mariam_final_site.git
```

Navigate to the project directory:

```bash
cd okuniyi_mariam_final_site
```

Install project dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

The default development URL is:

http://localhost:3000

During development, port 3002 was used because the default port was occupied by another application.

## Available npm Scripts

| Command                   | Description                                |
| ------------------------- | ------------------------------------------ |
| `npm start`               | Starts the React development server.       |
| `npm run build`           | Creates an optimized production build.     |
| `npm test`                | Runs automated tests in interactive mode.  |
| `npm run storybook`       | Starts the Storybook development server.   |
| `npm run build-storybook` | Generates static Storybook documentation.  |
| `npm run format`          | Formats project files using Prettier.      |
| `npm run format:check`    | Checks formatting without modifying files. |
| `npm run lint`            | Runs ESLint with zero warnings permitted.  |
| `npm run prepare`         | Initializes Husky Git hooks.               |

## Storybook Documentation

Storybook provides an isolated environment for developing, documenting, and reviewing reusable UI components.

Start Storybook:

```bash
npm run storybook
```

Default Storybook URL:

http://localhost:6006

During development, Storybook was accessed on port 6007 because port 6006 was occupied.

The component library contains stories for all nine reusable UI components. Storybook also includes documentation and accessibility addons.

Generate the static Storybook build:

```bash
npm run build-storybook
```

The generated documentation is stored in the `storybook-static` directory.

The Storybook production build completed successfully.

## Automated Testing

Automated testing is implemented using Jest and React Testing Library.

Tests cover reusable UI components, application rendering, and navigation between portfolio pages.

Run the automated test suite:

```bash
npm test -- --watchAll=false
```

### Test Results

| Test Metric  | Result    |
| ------------ | --------- |
| Test suites  | 10 passed |
| Total tests  | 25        |
| Passed tests | 25        |
| Failed tests | 0         |
| Success rate | 100%      |

Application tests verify the homepage, navigation links, project exploration button, Skills page, Resources page, and Developer Setup page.

Button tests verify component rendering, click handling, and disabled behaviour.

Manual functional testing was also performed to verify portfolio navigation, project filtering, resource links, and interactive font selection.

## Code Quality and Formatting

### Prettier

Prettier maintains consistent formatting throughout the project.

Format project files:

```bash
npm run format
```

Verify formatting:

```bash
npm run format:check
```

### ESLint

ESLint identifies potential code quality issues and enforces consistent coding standards.

```bash
npm run lint
```

The linting configuration extends React App, React App Jest, and Storybook recommended rules.

The application successfully passed formatting and linting checks.

### Husky

Husky integrates automated quality checks into the Git development workflow.

The pre-commit hook executes:

```bash
npm run format:check
npm run lint
npm test -- --watch=false --passWithNoTests=false
```

These checks prevent commits from being completed when formatting, linting, or automated tests fail.

## Continuous Integration Pipeline

The GitHub Actions workflow is defined in:

```text
.github/workflows/ci.yml
```

The workflow is named **Portfolio CI/CD Pipeline** and runs automatically on push and pull request events.

The pipeline performs the following operations:

1. Checks out the repository.
2. Configures Node.js 24.
3. Installs dependencies using `npm ci`.
4. Verifies formatting using Prettier.
5. Performs static code analysis using ESLint.
6. Executes automated tests.
7. Generates the production React build.

The automated testing command used by the pipeline is:

```bash
CI=true npm test -- --watch=false --passWithNoTests=false
```

GitHub Actions workflow runs for the portfolio implementation and Docker deployment commits completed successfully.

The pipeline automates application validation and production build generation. Production deployment is performed separately using Docker.

## Docker Production Deployment

The application uses a multi-stage Docker build to create and serve an optimized React production application.

### Docker Configuration

| Configuration           | Value                                |
| ----------------------- | ------------------------------------ |
| Build image             | `node:24-alpine`                     |
| Production image        | `nginx:alpine`                       |
| Build working directory | `/okuniyi_mariam_final_site`         |
| Docker image name       | `okuniyi_mariam_final_site`          |
| Container name          | `okuniyi_mariam_coding_assignment14` |
| Host port               | `5575`                               |
| Container port          | `80`                                 |
| Production server       | Nginx                                |

### Docker Build Architecture

The first stage installs project dependencies and compiles the React application using Node.js.

The second stage copies the compiled production files into Nginx and serves the application without requiring the React development server.

This separates the application build environment from the production runtime.

### Build the Docker Image

```bash
docker build -t okuniyi_mariam_final_site .
```

### Create and Run the Docker Container

```bash
docker run -d --name okuniyi_mariam_coding_assignment14 -p 5575:80 okuniyi_mariam_final_site
```

### Verify the Running Container

```bash
docker ps
```

### Production Application URL

http://localhost:5575

The Docker image was built successfully, the required container was created, and the production homepage was verified on port 5575.

### Container Management

Stop the container:

```bash
docker stop okuniyi_mariam_coding_assignment14
```

Restart the existing container:

```bash
docker start okuniyi_mariam_coding_assignment14
```

Remove the stopped container:

```bash
docker rm okuniyi_mariam_coding_assignment14
```

### Nginx Configuration

The custom `nginx.conf` file supports React Router client-side navigation.

```nginx
server {
    listen 80;
    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

The fallback configuration allows React Router to handle application routes when users directly access or refresh portfolio pages.

### Docker Ignore Configuration

The `.dockerignore` file excludes unnecessary files and generated directories from the Docker build context, including:

- `node_modules`
- `build`
- `storybook-static`
- `coverage`
- `.git`
- Environment files
- Log files
- Editor configuration files

## Version Control and Git Workflow

Git and GitHub were used to manage source code, track implementation changes, and trigger automated continuous integration checks.

The project was initialized from the Assignment 13 component library and extended with additional reusable components from Assignment 12.

### Initial Repository Setup

```bash
mkdir -p ~/WEBD-3012/Assignment14

cd ~/WEBD-3012/Assignment14

git clone https://github.com/MariamOkuniyi/okuniyi-ui-garden-assignment13.git okuniyi_mariam_final_site

cd okuniyi_mariam_final_site

git remote remove origin

git remote add origin https://github.com/MariamOkuniyi/okuniyi_mariam_final_site.git
```

### Portfolio Implementation Commit

```bash
git add .

git diff --cached --stat

git commit -m "feat: implement developer portfolio with reusable components and automated tests"

git push -u origin main
```

### Docker Deployment Commit

```bash
git add Dockerfile nginx.conf .dockerignore

git commit -m "feat: configure production Docker deployment on port 5575"

git push
```

### CI Workflow Update Commit

```bash
git add .github/workflows/ci.yml

git commit -m "chore: rename CI workflow for final portfolio"

git push
```

### Repository Status Verification

```bash
git status
```

### Development Milestones

| Commit ID | Description                                                                |
| --------- | -------------------------------------------------------------------------- |
| `6212ad3` | Implemented developer portfolio, reusable components, and automated tests. |
| `6d84397` | Configured production Docker deployment on port 5575.                      |
| `4405298` | Updated the GitHub Actions workflow name.                                  |
| `ca3423a` | Completed project screenshots and updated repository links.                |     |

## Project Validation

| Validation Activity              | Result                   |
| -------------------------------- | ------------------------ |
| React development server         | Successful               |
| Local application navigation     | Successful               |
| Interactive project filtering    | Successful               |
| Developer font selection         | Successful               |
| Automated testing                | 25 tests passed          |
| Prettier formatting checks       | Passed                   |
| ESLint code quality checks       | Passed                   |
| Husky pre-commit checks          | Verified                 |
| Storybook development server     | Successful               |
| Storybook production build       | Successful               |
| GitHub Actions quality checks    | Passed for verified runs |
| Docker image build               | Successful               |
| Docker container creation        | Successful               |
| Production homepage on port 5575 | Verified                 |

## Future Improvements

- Add a repository link for the Flask and Dash project.
- Expand automated test coverage for interactive portfolio features.
- Improve accessibility through additional accessibility testing.
- Review and address dependency security advisories.
- Expand the portfolio with additional software development and software testing projects.

## GitHub Repository

Source code:

https://github.com/MariamOkuniyi/okuniyi_mariam_final_site

GitHub Actions:

https://github.com/MariamOkuniyi/okuniyi_mariam_final_site/actions

## Author

**Mariam Okuniyi**

Full Stack Web Developer and Software QA Engineer

Full Stack Web Development — Red River College Polytechnic

GitHub: https://github.com/MariamOkuniyi

## Acknowledgements

This project was developed as part of the WEBD-3012 Business Systems Build and Testing course at Red River College Polytechnic.

The application builds upon reusable component development, automated testing, code quality management, continuous integration, and Docker deployment practices implemented throughout the course.
