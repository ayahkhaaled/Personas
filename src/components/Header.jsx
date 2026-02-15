import { FiPlus, FiSearch, FiUsers } from 'react-icons/fi';
import { usePersonas } from '../context/PersonaContext';

export default function Header() {
  const { searchQuery, setSearchQuery, openCreateForm, personas } = usePersonas();

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <FiUsers size={24} />
          <h1>Personas</h1>
        </div>
        <span className="persona-count">{personas.length} personas</span>
      </div>

      <div className="header-center">
        <div className="search-bar">
          <FiSearch size={16} />
          <input
            type="text"
            placeholder="Search personas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="header-right">
        <button className="btn-primary" onClick={openCreateForm}>
          <FiPlus size={18} />
          New Persona
        </button>
      </div>
    </header>
  );
}
