import { useState, useEffect } from 'react';

const initialState = {
  titulo: '',
  tipo: 'Conferencia',
  fecha: '',
  lugar: '',
  capacidad: 50,
};

export default function EventForm({ onSave, editingEvent, onCancel }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingEvent) {
      setForm(editingEvent);
    } else {
      setForm(initialState);
    }
  }, [editingEvent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === 'capacidad' ? Number(value) : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titulo.trim() || !form.fecha || !form.lugar.trim()) return;
    onSave(form);
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm">
      <h5 className="mb-3">{editingEvent ? 'Editar Evento' : 'Registrar Nuevo Evento'}</h5>
      <div className="row g-2">
        <div className="col-md-4">
          <input
            type="text"
            name="titulo"
            className="form-control"
            placeholder="Título del evento"
            value={form.titulo}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-2">
          <select name="tipo" className="form-select" value={form.tipo} onChange={handleChange}>
            <option value="Conferencia">Conferencia</option>
            <option value="Taller">Taller</option>
            <option value="Seminario">Seminario</option>
          </select>
        </div>
        <div className="col-md-2">
          <input
            type="date"
            name="fecha"
            className="form-control"
            value={form.fecha}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            type="text"
            name="lugar"
            className="form-control"
            placeholder="Lugar / Aula"
            value={form.lugar}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            name="capacidad"
            className="form-control"
            min="1"
            value={form.capacidad}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="mt-3 d-flex gap-2">
        <button type="submit" className="btn btn-success">
          {editingEvent ? 'Actualizar' : 'Guardar Evento'}
        </button>
        {editingEvent && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
