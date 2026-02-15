import { FiMapPin, FiBriefcase } from 'react-icons/fi';
import { usePersonas } from '../context/PersonaContext';

export default function PersonaCard({ persona }) {
  const { selectedPersona, setSelectedPersona } = usePersonas();
  const isSelected = selectedPersona?.id === persona.id;

  return (
    <div
      className={`persona-card ${isSelected ? 'selected' : ''}`}
      onClick={() => setSelectedPersona(persona)}
    >
      <div className="card-avatar">
        <img src={persona.avatar} alt={persona.name} />
      </div>
      <div className="card-info">
        <h3>{persona.name}</h3>
        <div className="card-meta">
          <span><FiBriefcase size={13} /> {persona.role}</span>
          <span><FiMapPin size={13} /> {persona.location}</span>
        </div>
        <div className="card-skills">
          {persona.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="skill-tag">{skill}</span>
          ))}
          {persona.skills.length > 3 && (
            <span className="skill-tag more">+{persona.skills.length - 3}</span>
          )}
        </div>
      </div>
    </div>
  );
}
