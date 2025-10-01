// src/pages/Projects.jsx
import { useMemo, useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaPython, FaServer, FaMobileAlt, FaCloud } from 'react-icons/fa';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

const projectsData = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with user authentication, shopping cart, payment integration, and admin dashboard. Built with modern technologies for optimal performance.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
      image: "🛒",
      github: "#",
      live: "#",
      featured: true,
      category: "Web Apps"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates, drag-and-drop functionality, team collaboration features, and progress tracking.",
      technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
      image: "📋",
      github: "#",
      live: "#",
      featured: true,
      category: "Collaboration"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Interactive weather application with beautiful data visualizations, location-based forecasts, and detailed weather analytics using modern APIs.",
      technologies: ["React", "Chart.js", "OpenWeather API", "CSS3"],
      image: "🌤️",
      github: "#",
      live: "#",
      featured: false,
      category: "Data Viz"
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "Personal portfolio website showcasing projects, skills, and experience. Built with React and modern design principles for optimal user experience.",
      technologies: ["React", "CSS3", "Vite", "React Router"],
      image: "💼",
      github: "#",
      live: "#",
      featured: false,
      category: "Web Apps"
    },
    {
      id: 5,
      title: "Recipe Finder",
      description: "Discover and save your favorite recipes with this intuitive recipe finder app. Features include ingredient search, nutritional information, and meal planning.",
      technologies: ["React", "Recipe API", "Local Storage", "CSS Grid"],
      image: "🍳",
      github: "#",
      live: "#",
      featured: false,
      category: "Lifestyle"
    },
    {
      id: 6,
      title: "Chat Application",
      description: "Real-time chat application with multiple rooms, file sharing, emoji support, and user presence indicators. Perfect for team communication.",
      technologies: ["React", "Socket.io", "Node.js", "MongoDB"],
      image: "💬",
      github: "#",
      live: "#",
      featured: false,
      category: "Collaboration"
    }
  ];

const projectHighlights = [
    {
      icon: <FaServer />,
      title: 'Robust APIs',
      description: 'Event-driven architectures and resilient services powering seamless experiences.'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Responsive by Design',
      description: 'Adaptive layouts and motion systems crafted for every screen size.'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Native Delivery',
      description: 'CI/CD pipelines, observability dashboards, and zero-downtime deploys.'
    }
  ];

function Projects() {
  const filterOptions = ['All', 'Featured', 'Web Apps', 'Collaboration', 'Data Viz', 'Lifestyle'];
  const [activeFilter, setActiveFilter] = useState('All');

  const getTechIcon = (tech) => {
    switch(tech.toLowerCase()) {
      case 'react': return <FaReact className="tech-icon react" />;
      case 'node.js': return <FaNodeJs className="tech-icon nodejs" />;
      case 'python': return <FaPython className="tech-icon python" />;
      default: return null;
    }
  };

  const featuredProjects = useMemo(
    () => projectsData.filter((project) => project.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projectsData;
    }

    if (activeFilter === 'Featured') {
      return projectsData.filter((project) => project.featured);
    }

    return projectsData.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="projects-container">
      <Motion.section
        className="projects-hero"
        initial={{ opacity: 0, y: 60, rotateX: -8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          My Projects
        </Motion.h1>
        <Motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          A collection of projects that showcase my skills and passion for development.
        </Motion.p>

        <div className="projects-highlight-grid">
          {projectHighlights.map((highlight) => (
            <Motion.article
              key={highlight.title}
              className="project-highlight-card"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <span className="highlight-icon">{highlight.icon}</span>
              <div>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            </Motion.article>
          ))}
        </div>
  </Motion.section>

      <section className="projects-controls">
        <div className="filter-bar">
          {filterOptions.map((option) => (
            <button
              key={option}
              className={`filter-chip ${activeFilter === option ? 'active' : ''}`}
              onClick={() => setActiveFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="projects-summary">
          <span className="summary-count">{filteredProjects.length}</span>
          <span className="summary-label">project{filteredProjects.length !== 1 ? 's' : ''} in view</span>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-section">
        <h2>Featured Projects</h2>
        <div className="projects-grid featured-grid">
          {featuredProjects.map(project => (
            <Motion.article
              key={project.id}
              className="project-card featured-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -12, rotateX: 2, scale: 1.01 }}
            >
              <div className="project-image">
                <div className="project-emoji">{project.image}</div>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {getTechIcon(tech)}
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} className="project-link">
                    <FaGithub /> Code
                  </a>
                  <a href={project.live} className="project-link primary">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </Motion.article>
          ))}
        </div>
      </section>

      {/* All Projects */}
      <section className="all-projects-section">
        <h2>All Projects</h2>
        <AnimatePresence mode="popLayout">
          <Motion.div 
            className="projects-grid"
            layout
          >
            {filteredProjects.map(project => (
              <Motion.article
                key={project.id}
                className="project-card"
                layout
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, rotateY: 4 }}
              >
                <div className="project-image">
                  <div className="project-emoji">{project.image}</div>
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="technologies">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">
                        {getTechIcon(tech)}
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.github} className="project-link">
                      <FaGithub /> Code
                    </a>
                    <a href={project.live} className="project-link primary">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </Motion.article>
            ))}
          </Motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}

export default Projects;