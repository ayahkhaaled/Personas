import { usePersonas } from '../context/PersonaContext';
import PersonaCard from './PersonaCard';
import { FiUsers } from 'react-icons/fi';

export default function PersonaList() {
  const { personas, openCreateForm } = usePersonas();

  if (personas.length === 0) {
    return (
      <div className="persona-list empty-state">
        <FiUsers size={48} />
        <h2>No personas yet</h2>
        <p>Create your first persona to get started.</p>
        <button className="btn-primary" onClick={openCreateForm}>
          Create Persona
        </button>
      </div>
    );
  }

  return (
    <div className="persona-list">
      {personas.map((persona) => (
        <PersonaCard key={persona.id} persona={persona} />
      ))}
    </div>
  );
}
