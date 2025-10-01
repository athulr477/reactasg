// src/components/Card.jsx

function Card({ title, text, icon, className = '', children, onClick }) {
  return (
    <div 
      className={`card ${className}`}
      onClick={onClick}
      style={{
        cursor: onClick ? 'pointer' : 'default'
      }}
    >
      {icon && <div className="card-icon">{icon}</div>}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{text}</p>
        {children}
      </div>
    </div>
  );
}

export default Card;
