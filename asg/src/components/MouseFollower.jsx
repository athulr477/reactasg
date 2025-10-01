// src/components/MouseFollower.jsx
import { useEffect, useState } from 'react';
import './MouseFollower.css';

function MouseFollower({ phase = 'idle' }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = (e) => {
      if (e.target.matches('button, a, .card, .nav-link, .logo')) {
        setIsHovering(true);
      }
    };

    const handleMouseLeave = (e) => {
      if (e.target.matches('button, a, .card, .nav-link, .logo')) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
    };
  }, []);

  const isMagnetizing = phase === 'magnetizing' || phase === 'reassembling';
  const followerClasses = [
    'mouse-follower',
    isHovering ? 'hovering' : '',
    isMagnetizing ? 'magnetizing' : '',
    phase === 'exploding' ? 'exploding' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const trailClasses = [
    'mouse-follower-trail',
    isHovering ? 'hovering' : '',
    isMagnetizing ? 'magnetizing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div
        className={followerClasses}
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
      />
      {!isMagnetizing && (
        <div
          className={trailClasses}
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
          }}
        />
      )}
    </>
  );
}

export default MouseFollower;