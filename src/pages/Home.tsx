import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { Text } from '../components/Text/Text';

// Homepage containing basic information and a professional introduction.
const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="home-page">
      {/* Professional introduction */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">HELLO, I'M</span>

          <h1>
            Mariam Okuniyi<span>.</span>
          </h1>

          <h2>Full Stack Web Developer & Software QA Engineer</h2>

          <Text textColor="#cbd5e1" fontSize="18px">
            I am passionate about building reliable, accessible, and user-friendly web applications
            by combining software development with software quality assurance.
          </Text>

          <div className="hero-buttons">
            <Button backgroundColor="#5eead4" textColor="#0f172a" onClick={() => navigate('/work')}>
              Explore My Work
            </Button>

            <a
              className="outline-link"
              href="https://github.com/MariamOkuniyi"
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <span className="code-symbol">{'</>'}</span>
          <h3>Build. Test. Deploy.</h3>
          <p>Turning ideas into reliable software.</p>
        </div>
      </section>

      {/* About me */}
      <section className="about-section">
        <span className="eyebrow">GET TO KNOW ME</span>

        <h2>About Me</h2>

        <Text textColor="#cbd5e1" fontSize="16px">
          I am a Full Stack Web Development student at RRC Polytech in Winnipeg, Manitoba, with a
          professional background in software quality assurance.
        </Text>

        <Text textColor="#cbd5e1" fontSize="16px">
          My experience includes manual and automated testing, frontend and backend development,
          database management, and continuous integration and deployment.
        </Text>

        <Text textColor="#cbd5e1" fontSize="16px">
          This portfolio showcases the projects, technical skills, development tools, and practical
          experience I have gained throughout my Full Stack Web Development program.
        </Text>
      </section>

      {/* Professional highlights */}
      <section className="highlights-section">
        <h2>What I Do</h2>

        <div className="highlights-grid">
          <article className="highlight-card">
            <span className="highlight-icon">{'</>'}</span>
            <h3>Web Development</h3>
            <p>Building responsive frontend interfaces and functional backend applications.</p>
          </article>

          <article className="highlight-card">
            <span className="highlight-icon">✓</span>
            <h3>Software Testing</h3>
            <p>
              Improving software reliability through manual testing, automation, and quality
              assurance.
            </p>
          </article>

          <article className="highlight-card">
            <span className="highlight-icon">⚙</span>
            <h3>DevOps & CI/CD</h3>
            <p>
              Streamlining software delivery through automated testing, Docker, and continuous
              integration.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
};

export default Home;
