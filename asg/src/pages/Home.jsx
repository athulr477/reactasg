// src/pages/Home.jsx
import { FaCode, FaRocket, FaLightbulb } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion as Motion } from 'framer-motion';
import Card from '../components/Card';
import './Home.css';

function Home() {
  const highlights = [
    {
      icon: <FaCode />,
      title: "Full Stack Developer",
      text: "Passionate about creating modern web applications with React, Node.js, and cutting-edge technologies."
    },
    {
      icon: <FaRocket />,
      title: "Problem Solver",
      text: "I love tackling complex challenges and turning ideas into reality through clean, efficient code."
    },
    {
      icon: <FaLightbulb />,
      title: "Continuous Learner",
      text: "Always exploring new technologies and best practices to stay at the forefront of web development."
    }
  ];

  const impactMetrics = [
    { value: '20+', label: 'Projects Delivered', detail: 'Production-ready builds crafted end-to-end' },
    { value: '15k+', label: 'Lines Refined', detail: 'Legacy code modernized for peak performance' },
    { value: '99.9%', label: 'Build Stability', detail: 'Continuous delivery pipelines running clean' }
  ];

  return (
    <Container fluid className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8} md={10} sm={12} className="text-center">
              <Motion.div 
                className="hero-content"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >Hi, I'm <span className="highlight">Athul RAJ A K</span></Motion.h1>
                <Motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >Full Stack Developer & Creative Problem Solver</Motion.h2>
                <Motion.p
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >I build exceptional digital experiences that make a difference.</Motion.p>
                <Motion.div 
                  className="hero-buttons d-flex gap-3 justify-content-center flex-wrap"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Button as={Link} to="/projects" variant="primary" size="lg">
                    View My Work
                  </Button>
                  <Button 
                    href="/resume.pdf" 
                    download 
                    variant="outline-secondary"
                    size="lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download Resume
                  </Button>
                </Motion.div>
              </Motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="metrics-section">
        <Container>
          <Row className="justify-content-center g-4">
            {impactMetrics.map((metric, index) => (
              <Col key={metric.label} lg={3} md={4} sm={6} xs={12}>
                <Motion.div
                  className="metric-card"
                  initial={{ opacity: 0, y: 32, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, margin: '-80px' }}
                >
                  <span className="metric-value">{metric.value}</span>
                  <span className="metric-label">{metric.label}</span>
                  <p>{metric.detail}</p>
                </Motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* What I Do Section */}
      <section className="what-i-do">
        <Container>
          <Row>
            <Col xs={12}>
              <h2 className="text-center mb-5">What I Do</h2>
            </Col>
          </Row>
          <Row className="g-4 justify-content-center">
            {highlights.map((item, index) => (
              <Col key={index} lg={4} md={6} sm={12}>
                <Motion.div 
                  className="highlight-card h-100"
                  style={{ '--delay': index }}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.8, 0.25, 1] }}
                  viewport={{ once: true, margin: '-80px' }}
                  whileHover={{ y: -12, rotateY: 6, scale: 1.03 }}
                >
                  <div className="icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Projects Preview */}
      <section className="featured-projects">
        <Container>
          <Row>
            <Col xs={12}>
              <h2 className="text-center mb-5">Featured Projects</h2>
            </Col>
          </Row>
          <Row className="g-4 justify-content-center">
            <Col lg={4} md={6} sm={12}>
              <Card 
                title="E-Commerce Platform" 
                text="A full-stack e-commerce solution built with React and Node.js"
              />
            </Col>
            <Col lg={4} md={6} sm={12}>
              <Card 
                title="Task Management App" 
                text="Collaborative project management tool with real-time updates"
              />
            </Col>
            <Col lg={4} md={6} sm={12}>
              <Card 
                title="Weather Dashboard" 
                text="Interactive weather app with beautiful data visualizations"
              />
            </Col>
          </Row>
          <Row className="mt-4">
            <Col xs={12} className="text-center">
              <Button as={Link} to="/projects" variant="outline-secondary" size="lg">
                View All Projects
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </Container>
  );
}

export default Home;