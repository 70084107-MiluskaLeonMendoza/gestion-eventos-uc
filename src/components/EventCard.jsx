export default function EventCard({ event, onEdit, onDelete }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <span className="badge bg-info text-dark mb-2">{event.tipo}</span>
        <h5 className="card-title">{event.titulo}</h5>
        <p className="card-text mb-1"><strong>Fecha:</strong> {event.fecha}</p>
        <p className="card-text mb-1"><strong>Lugar:</strong> {event.lugar}</p>
        <p className="card-text"><strong>Capacidad:</strong> {event.capacidad} personas</p>
      </div>
      <div className="card-footer bg-white border-top-0 d-flex justify-content-end gap-2">
        <button className="btn btn-sm btn-outline-warning" onClick={() => onEdit(event)}>
          Editar
        </button>
        <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(event.id)}>
          Eliminar
        </button>
      </div>
    </div>
  );
}
