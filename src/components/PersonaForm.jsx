import { useState, useEffect } from 'react';
import { FiX, FiPlus, FiTrash } from 'react-icons/fi';
import { usePersonas } from '../context/PersonaContext';

const emptyForm = {
  name: '',
  role: '',
  age: '',
  location: '',
  avatar: '',
  bio: '',
  goals: [''],
  frustrations: [''],
  skills: [''],
  personality: { introvert: 50, analytical: 50, creative: 50, organized: 50 },
};

export default function PersonaForm() {
  const { isFormOpen, editingPersona, closeForm, addPersona, updatePersona } =
    usePersonas();
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingPersona) {
      setForm({
        ...editingPersona,
        goals: [...editingPersona.goals],
        frustrations: [...editingPersona.frustrations],
        skills: [...editingPersona.skills],
        personality: { ...editingPersona.personality },
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingPersona, isFormOpen]);

  if (!isFormOpen) return null;

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const setListItem = (field, index, value) => {
    setForm((prev) => {
      const list = [...prev[field]];
      list[index] = value;
      return { ...prev, [field]: list };
    });
  };

  const addListItem = (field) => {
    setForm((prev) => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const removeListItem = (field, index) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const setPersonality = (key, value) => {
    setForm((prev) => ({
      ...prev,
      personality: { ...prev.personality, [key]: Number(value) },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = {
      ...form,
      age: Number(form.age),
      avatar:
        form.avatar ||
        `https://api.dicebear.com/7.x/personas/svg?seed=${form.name}`,
      goals: form.goals.filter((g) => g.trim()),
      frustrations: form.frustrations.filter((f) => f.trim()),
      skills: form.skills.filter((s) => s.trim()),
    };

    if (editingPersona) {
      updatePersona(editingPersona.id, cleaned);
    } else {
      addPersona(cleaned);
    }
    closeForm();
  };

  return (
    <div className="modal-overlay" onClick={closeForm}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingPersona ? 'Edit Persona' : 'New Persona'}</h2>
          <button className="close-btn" onClick={closeForm}>
            <FiX size={20} />
          </button>
        </div>

        <form className="persona-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="e.g. Sarah Chen"
                required
              />
            </div>
            <div className="form-group">
              <label>Role *</label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => set('role', e.target.value)}
                placeholder="e.g. UX Designer"
                required
              />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input
                type="number"
                value={form.age}
                onChange={(e) => set('age', e.target.value)}
                placeholder="e.g. 29"
                min="1"
                max="120"
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => set('location', e.target.value)}
                placeholder="e.g. San Francisco, CA"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Avatar URL</label>
            <input
              type="text"
              value={form.avatar}
              onChange={(e) => set('avatar', e.target.value)}
              placeholder="Leave blank for auto-generated avatar"
            />
          </div>

          <div className="form-group">
            <label>Bio</label>
            <textarea
              value={form.bio}
              onChange={(e) => set('bio', e.target.value)}
              placeholder="Describe this persona..."
              rows={3}
            />
          </div>

          {['goals', 'frustrations', 'skills'].map((field) => (
            <div className="form-group" key={field}>
              <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              {form[field].map((item, i) => (
                <div className="list-input" key={i}>
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => setListItem(field, i, e.target.value)}
                    placeholder={`Add a ${field.slice(0, -1)}...`}
                  />
                  {form[field].length > 1 && (
                    <button
                      type="button"
                      className="btn-icon small"
                      onClick={() => removeListItem(field, i)}
                    >
                      <FiTrash size={14} />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="btn-text"
                onClick={() => addListItem(field)}
              >
                <FiPlus size={14} /> Add {field.slice(0, -1)}
              </button>
            </div>
          ))}

          <div className="form-group">
            <label>Personality Traits</label>
            <div className="personality-sliders">
              {Object.entries(form.personality).map(([key, val]) => (
                <div className="slider-row" key={key}>
                  <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={val}
                    onChange={(e) => setPersonality(key, e.target.value)}
                  />
                  <span className="slider-val">{val}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={closeForm}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editingPersona ? 'Save Changes' : 'Create Persona'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
