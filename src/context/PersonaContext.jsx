import { createContext, useContext, useState } from 'react';
import { samplePersonas } from '../data/samplePersonas';

const PersonaContext = createContext();

export function PersonaProvider({ children }) {
  const [personas, setPersonas] = useState(samplePersonas);
  const [selectedPersona, setSelectedPersona] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPersona, setEditingPersona] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const addPersona = (persona) => {
    setPersonas((prev) => [...prev, { ...persona, id: crypto.randomUUID() }]);
  };

  const updatePersona = (id, updates) => {
    setPersonas((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    if (selectedPersona?.id === id) {
      setSelectedPersona((prev) => ({ ...prev, ...updates }));
    }
  };

  const deletePersona = (id) => {
    setPersonas((prev) => prev.filter((p) => p.id !== id));
    if (selectedPersona?.id === id) setSelectedPersona(null);
  };

  const openCreateForm = () => {
    setEditingPersona(null);
    setIsFormOpen(true);
  };

  const openEditForm = (persona) => {
    setEditingPersona(persona);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setEditingPersona(null);
    setIsFormOpen(false);
  };

  const filteredPersonas = personas.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PersonaContext.Provider
      value={{
        personas: filteredPersonas,
        selectedPersona,
        setSelectedPersona,
        isFormOpen,
        editingPersona,
        searchQuery,
        setSearchQuery,
        addPersona,
        updatePersona,
        deletePersona,
        openCreateForm,
        openEditForm,
        closeForm,
      }}
    >
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersonas() {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error('usePersonas must be used within PersonaProvider');
  return ctx;
}
