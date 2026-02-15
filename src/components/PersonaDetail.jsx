import {
  FiEdit2,
  FiTrash2,
  FiMapPin,
  FiBriefcase,
  FiCalendar,
  FiTarget,
  FiAlertCircle,
  FiX,
} from 'react-icons/fi';
import { usePersonas } from '../context/PersonaContext';

function PersonalityBar({ label, value }) {
  return (
    <div className="personality-bar">
      <div className="bar-label">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function PersonaDetail() {
  const { selectedPersona, setSelectedPersona, openEditForm, deletePersona } =
    usePersonas();

  if (!selectedPersona) {
    return (
      <div className="persona-detail empty">
        <FiBriefcase size={48} />
        <h2>Select a Persona</h2>
        <p>Click on a persona card to view details.</p>
      </div>
    );
  }

  const p = selectedPersona;

  return (
    <div className="persona-detail">
      <div className="detail-header">
        <button
          className="close-btn"
          onClick={() => setSelectedPersona(null)}
          title="Close"
        >
          <FiX size={18} />
        </button>
        <div className="detail-avatar">
          <img src={p.avatar} alt={p.name} />
        </div>
        <h2>{p.name}</h2>
        <div className="detail-meta">
          <span><FiBriefcase size={14} /> {p.role}</span>
          <span><FiCalendar size={14} /> Age {p.age}</span>
          <span><FiMapPin size={14} /> {p.location}</span>
        </div>
        <div className="detail-actions">
          <button className="btn-icon" onClick={() => openEditForm(p)}>
            <FiEdit2 size={16} /> Edit
          </button>
          <button
            className="btn-icon danger"
            onClick={() => deletePersona(p.id)}
          >
            <FiTrash2 size={16} /> Delete
          </button>
        </div>
      </div>

      <div className="detail-body">
        <section className="detail-section">
          <h3>Bio</h3>
          <p>{p.bio}</p>
        </section>

        <section className="detail-section">
          <h3><FiTarget size={16} /> Goals</h3>
          <ul>
            {p.goals.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </section>

        <section className="detail-section">
          <h3><FiAlertCircle size={16} /> Frustrations</h3>
          <ul className="frustrations">
            {p.frustrations.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </section>

        <section className="detail-section">
          <h3>Skills</h3>
          <div className="detail-skills">
            {p.skills.map((s) => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <h3>Personality</h3>
          <div className="personality-bars">
            <PersonalityBar label="Introvert" value={p.personality.introvert} />
            <PersonalityBar label="Analytical" value={p.personality.analytical} />
            <PersonalityBar label="Creative" value={p.personality.creative} />
            <PersonalityBar label="Organized" value={p.personality.organized} />
          </div>
        </section>
      </div>
    </div>
  );
}
