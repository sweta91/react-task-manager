import { StrictMode } from 'react';
import { createRoot } from "react-dom/client";
import {
  Mail,
  ArrowUpRight,
  Code2,
  Sparkles
} from "lucide-react";
import './index.css';
import "./styles.css";

const projects = [
  {
    title: "Little Lemon Registration",
    type: "React Forms",
    description:
      "A responsive restaurant registration experience using controlled inputs, validation, reusable form components and accessible UI patterns.",
    tech: ["React", "JavaScript", "CSS", "Forms"],
    github: "https://github.com/your-username/little-lemon-registration"
  },
  {
    title: "React Task Manager",
    type: "State Management",
    description:
      "A clean task-management interface demonstrating component composition, props, state updates, filtering and reusable UI patterns.",
    tech: ["React", "Hooks", "JavaScript", "CSS"],
    github: "https://github.com/your-username/react-task-manager"
  },
  {
    title: "Frontend Component Lab",
    type: "UI Components",
    description:
      "A collection of practical React components built to demonstrate reusable architecture, responsive layouts and modern frontend patterns.",
    tech: ["React", "Vite", "CSS", "Responsive UI"],
    github: "https://github.com/your-username/react-component-lab"
  }
];

const skills = [
  "React", "JavaScript (ES6+)", "HTML5", "CSS3 / SCSS",
  "React Hooks", "Props & State", "Forms & Validation",
  "Responsive Design", "Git & GitHub", "REST APIs", "Component Design", "Accessibility"
];

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="#home">SWETA<span>.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="github-btn" href="https://github.com/your-username" target="_blank" rel="noreferrer">
          <span>GH</span> GitHub
        </a>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={15} /> FRONTEND DEVELOPER</p>
            <h1>Building thoughtful<br /><span>React experiences.</span></h1>
            <p className="hero-text">
              Hi, I'm Sweta — a frontend developer focused on creating clean,
              responsive and user-friendly web experiences with React and modern JavaScript.
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#projects">View my work <ArrowUpRight size={18} /></a>
              <a className="secondary-btn" href="#contact">Let's connect</a>
            </div>
          </div>

          <div className="code-card">
            <div className="window-bar"><span></span><span></span><span></span></div>
            <pre>{`const developer = {
  name: "Sweta",
  role: "React Developer",

  skills: [
    "React",
    "JavaScript",
    "CSS",
    "Git"
  ],

  mindset: "build • learn • improve"
};`}</pre>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="section-label">01 / ABOUT</div>
          <div>
            <h2>Turning ideas into<br /><em>usable interfaces.</em></h2>
            <p>
              I enjoy breaking down problems into reusable components and turning
              designs into responsive interfaces. My React work focuses on clear
              component structure, predictable state, accessible forms and maintainable code.
            </p>
            <p>
              This portfolio is intentionally built as a real React project so you
              can explore the code, architecture and Git workflow behind it.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-label">02 / TOOLKIT</div>
          <div className="skills-content">
            <h2>My frontend<br /><em>toolkit.</em></h2>
            <div className="skill-grid">
              {skills.map((skill) => <div className="skill" key={skill}><Code2 size={15} />{skill}</div>)}
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="section-label">03 / PROJECTS</div>
          <div className="projects-content">
            <div className="projects-heading">
              <h2>Selected<br /><em>work.</em></h2>
              <p>Practical projects that demonstrate React fundamentals and frontend engineering skills.</p>
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className="project-number">0{index + 1}</div>
                  <div className="project-main">
                    <p className="project-type">{project.type}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tech-list">
                      {project.tech.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
                    <span><ArrowUpRight /></span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <p className="eyebrow">04 / CONTACT</p>
          <h2>Have a project<br />in mind?</h2>
          <p>I'm always open to discussing frontend opportunities, interesting products and new ideas.</p>
          <a className="primary-btn" href="mailto:your-email@example.com">Say hello <span>✉</span></a>
        </section>
      </main>

      <footer>
        <span>© 2026 Sweta</span>
        <div>
          <a href="https://github.com/your-username" target="_blank" rel="noreferrer"><span>GH</span></a>
          <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noreferrer"><span>in</span></a>
          <a href="mailto:your-email@example.com"><span>✉</span></a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

