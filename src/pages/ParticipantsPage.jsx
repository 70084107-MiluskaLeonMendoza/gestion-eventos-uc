import { useState, useEffect } from 'react';
import { getEvents, getParticipants, createParticipant } from '../api/api';

export default function ParticipantsPage() {
  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [eventId, setEventId] = useState('');
  const [filterEventId, setFilterEventId] = useState('');

  const loadData = async () => {
    const [evRes, partRes] = await Promise.all([getEvents(), getParticipants()]);
    setEvents(evRes.data);
    setParticipants(partRes.data);
    if (evRes.data.length > 0 && !eventId) {
      setEventId(evRes.data[0].id);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim() || !eventId) return;
    await createParticipant({
      id: String(Date.now()),
      nombre,
      correo,
      eventId,
    });
    setNombre('');
    setCorreo('');
    loadData();
  };

  const getEventTitle = (id) => {
    const ev = events.find((item) => item.id === id);
    return ev ? ev.titulo : 'Evento no encontrado';
  };

  const visibleParticipants = filterEventId
    ? participants.filter((p) => p.eventId === filterEventId)
    : participants;

  return (
    <div className="container">
      <h2 className="mb-3">Registro e Inscripción de Participantes</h2>

      <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm">
        <div className="row g-2">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre completo del participante"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="email"
              className="form-control"
              placeholder="Correo institucional (@continental.edu.pe)"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              required
            >
              <option value="">Seleccione un evento</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.titulo}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-1 d-grid">
            <button type="submit" className="btn btn-primary">
              Inscribir
            </button>
          </div>
        </div>
      </form>

      <div className="mb-3 d-flex align-items-center gap-2">
        <label className="fw-bold">Filtrar inscritos por evento:</label>
        <select
          className="form-select w-auto"
          value={filterEventId}
          onChange={(e) => setFilterEventId(e.target.value)}
        >
          <option value="">Todos los eventos</option>
          {events.map((ev) => (
            <option key={ev.id} value={ev.id}>
              {ev.titulo}
            </option>
          ))}
        </select>
      </div>

      <table className="table table-striped table-bordered shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Participante</th>
            <th>Correo</th>
            <th>Evento Inscrito</th>
          </tr>
        </thead>
        <tbody>
          {visibleParticipants.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.correo}</td>
              <td>{getEventTitle(p.eventId)}</td>
            </tr>
          ))}
          {visibleParticipants.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center text-muted">
                No hay participantes inscritos aún.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
