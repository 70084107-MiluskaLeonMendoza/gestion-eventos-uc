import { useState, useEffect } from 'react';
import { getEvents, createEvent, updateEvent, deleteEvent } from '../api/api';
import EventForm from '../components/EventForm';
import EventCard from '../components/EventCard';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [editingEvent, setEditingEvent] = useState(null);

  const loadEvents = async () => {
    const res = await getEvents();
    setEvents(res.data);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleSave = async (eventData) => {
    if (editingEvent) {
      await updateEvent(editingEvent.id, eventData);
      setEditingEvent(null);
    } else {
      await createEvent({ ...eventData, id: String(Date.now()) });
    }
    loadEvents();
  };

  const handleDelete = async (id) => {
    await deleteEvent(id);
    loadEvents();
  };

  const filteredEvents = events.filter(
    (e) =>
      e.titulo.toLowerCase().includes(search.toLowerCase()) ||
      e.tipo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2 className="mb-3">Gestión de Eventos Académicos</h2>
      <EventForm
        onSave={handleSave}
        editingEvent={editingEvent}
        onCancel={() => setEditingEvent(null)}
      />

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar evento por título o tipo (Conferencia, Taller, Seminario)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="row g-3">
        {filteredEvents.map((ev) => (
          <div className="col-md-4" key={ev.id}>
            <EventCard event={ev} onEdit={setEditingEvent} onDelete={handleDelete} />
          </div>
        ))}
        {filteredEvents.length === 0 && (
          <p className="text-muted">No se encontraron eventos registrados.</p>
        )}
      </div>
    </div>
  );
}
