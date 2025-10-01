// src/pages/About.jsx
import { FaGraduationCap, FaBriefcase, FaHeart, FaRocket, FaUsers, FaGlobe } from 'react-icons/fa';
import { motion as Motion } from 'framer-motion';
import './About.css';

function About() {
  const skills = [
    { category: "Frontend", items: ["React", "JavaScript", "HTML5", "CSS3", "TypeScript", "Tailwind CSS"] },
    { category: "Backend", items: ["Node.js", "Express", "Python", "MongoDB", "PostgreSQL", "REST APIs"] },
    { category: "Tools", items: ["Git", "VS Code", "Figma", "Docker", "AWS", "Vite"] }
  ];

  const timeline = [
    {
      year: "2025",
      title: "Current",
      description: "Building amazing projects and continuously learning new technologies"
    },
    {
      year: "2024",
      title: "Started Web Development Journey",
      description: "Discovered my passion for creating digital solutions"
    },
    {
      year: "2023",
      title: "Computer Science Studies",
      description: "Began formal education in programming and software development"
    }
  ];

  const impactStats = [
    {
      icon: <FaRocket />,
      value: '50+',
      label: 'Launches Deployed',
      detail: 'High-impact releases delivered with zero-downtime rollouts.'
    },
    {
      icon: <FaUsers />,
      value: '12',
      label: 'Teams Empowered',
      detail: 'Cross-functional squads guided to ship faster with confidence.'
    },
    {
      icon: <FaGlobe />,
      value: '4',
      label: 'Continents Collaborated',
      detail: 'Remote-first workflows aligned around shared product goals.'
    }
  ];

  const coreValues = [
    {
      title: 'Human-Centered',
      description: 'I listen first, design empathetically, and build for real people—accessibility and delight go hand in hand.'
    },
    {
      title: 'Curiosity-Led',
      description: 'I chase “how might we” questions, prototype rapidly, and treat every iteration as a learning opportunity.'
    },
    {
      title: 'Reliability Obsessed',
      description: 'From test coverage to observability, I engineer for durable systems that teams can trust.'
    }
  ];

  return (
    <div className="about-container">
      {/* About Hero */}
      <Motion.section 
        className="about-hero"
        initial={{ opacity: 0, y: 80, rotateX: -8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
  <Motion.div 
          className="about-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>About Me</h1>
          <p className="about-intro">
            I'm a passionate full-stack developer who loves creating digital experiences 
            that solve real-world problems. My journey in tech started with curiosity 
            and has evolved into a deep passion for building innovative solutions.
          </p>
          <div className="about-pillars">
            <span>Product-minded Engineering</span>
            <span>Design Systems Thinking</span>
            <span>Mentorship & Knowledge Sharing</span>
          </div>
  </Motion.div>
  <Motion.div 
          className="about-image"
          initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="profile-placeholder">
            <FaHeart size={64} />
            <span className="profile-glow" />
          </div>
        </Motion.div>
      </Motion.section>

      <section className="about-stats">
        <div className="stats-grid">
          {impactStats.map((stat, index) => (
            <Motion.article
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 32, scale: 0.88, rotateX: -6 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.85, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-value">{stat.value}</span>
              <h3>{stat.label}</h3>
              <p>{stat.detail}</p>
            </Motion.article>
          ))}
        </div>
      </section>

      {/* Skills Section */}
  <Motion.section 
        className="skills-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-120px' }}
        transition={{ staggerChildren: 0.12 }}
      >
  <Motion.h2
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 }
          }}
        >
          <FaGraduationCap /> Skills & Technologies
  </Motion.h2>
        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <Motion.div
              key={skillGroup.category}
              className="skill-group"
              variants={{
                hidden: { opacity: 0, y: 40, rotateX: -8 },
                visible: { opacity: 1, y: 0, rotateX: 0 }
              }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotateY: 4 }}
            >
              <h3>{skillGroup.category}</h3>
              <div className="skills-list">
                {skillGroup.items.map((skill) => (
                  <Motion.span
                    key={skill}
                    className="skill-tag"
                    whileHover={{ scale: 1.08, y: -2 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 12 }}
                  >
                    {skill}
                  </Motion.span>
                ))}
              </div>
            </Motion.div>
          ))}
        </div>
  </Motion.section>

      {/* Timeline Section */}
  <Motion.section 
        className="timeline-section"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2><FaBriefcase /> My Journey</h2>
        <div className="timeline">
          {timeline.map((item, index) => (
            <Motion.div
              key={item.year}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-80px' }}
            >
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Motion.div>
          ))}
        </div>
  </Motion.section>

      {/* Personal Section */}
  <Motion.section 
        className="personal-section"
        initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        viewport={{ once: true, margin: '-140px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2>Beyond Code</h2>
        <p>
          When I'm not coding, you can find me exploring new technologies, reading tech blogs,
          or working on personal projects. I believe in continuous learning and staying up-to-date
          with the latest industry trends. Creativity, empathy, and reliable engineering drive every
          experience I craft.
        </p>

        <div className="core-values">
          {coreValues.map((value) => (
            <Motion.div
              key={value.title}
              className="value-card"
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </Motion.div>
          ))}
        </div>

        <div className="interests">
          <span className="interest-tag">🎮 Gaming</span>
          <span className="interest-tag">📚 Reading</span>
          <span className="interest-tag">🏃‍♂️ Running</span>
          <span className="interest-tag">☕ Coffee</span>
          <span className="interest-tag">🎵 Music</span>
        </div>
  </Motion.section>
    </div>
  );
}

export default About;