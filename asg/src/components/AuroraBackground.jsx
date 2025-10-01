// src/components/AuroraBackground.jsx
import './AuroraBackground.css';

function AuroraBackground() {
  return (
    <div className="aurora-background" aria-hidden="true">
      <div className="aurora-layer layer-1" />
      <div className="aurora-layer layer-2" />
      <div className="aurora-layer layer-3" />
      <div className="aurora-noise" />
    </div>
  );
}

export default AuroraBackground;
