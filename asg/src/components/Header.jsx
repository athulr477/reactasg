// src/components/Header.jsx
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { FaCode, FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaSkull } from 'react-icons/fa';

function Header({ isShattered, onToggleShatter, isAnimating, phase }) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: <FaHome /> },
    { path: '/about', label: 'About', icon: <FaUser /> },
    { path: '/projects', label: 'Projects', icon: <FaProjectDiagram /> },
    { path: '/contact', label: 'Contact', icon: <FaEnvelope /> }
  ];

  const tooltipMessage = (() => {
    if (isAnimating) {
      switch (phase) {
        case 'exploding':
          return 'Shattering text into orbit...';
        case 'magnetizing':
          return 'Charging magnetic field...';
        case 'reassembling':
          return 'Pulling letters back together...';
        default:
          return 'Animation in progress...';
      }
    }

    if (isShattered) {
      return 'Reassemble';
    }

    return 'Self Destruct';
  })();

  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top" className="header">
      <Container>
        <Navbar.Brand as={Link} to="/" className="logo d-flex align-items-center">
          <FaCode className="logo-icon me-2" />
          <span>Portfolio</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {navItems.map((item) => (
              <Nav.Link 
                key={item.path}
                as={Link}
                to={item.path} 
                className={`nav-link d-flex align-items-center ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.icon}
                <span className="ms-1">{item.label}</span>
              </Nav.Link>
            ))}
            <OverlayTrigger
              placement="bottom"
              overlay={
                <Tooltip id="shatter-tooltip">
                  {tooltipMessage}
                </Tooltip>
              }
            >
              <Button 
                variant={isShattered ? "danger" : "outline-warning"}
                size="sm"
                className={`shatter-toggle ms-3 position-relative ${isShattered ? 'active' : ''} ${isAnimating ? 'animating' : ''}`}
                onClick={onToggleShatter}
                disabled={isAnimating}
                aria-pressed={isShattered}
                aria-label={isShattered ? 'Reassemble text' : 'Activate shatter mode'}
                data-phase={phase}
              >
                <FaSkull />
                {isAnimating && (
                  <span className={`shatter-indicator phase-${phase || 'idle'}`}>
                    <span className="visually-hidden">Animation in progress</span>
                  </span>
                )}
              </Button>
            </OverlayTrigger>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
