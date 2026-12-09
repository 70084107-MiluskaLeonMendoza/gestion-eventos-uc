import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EventsPage from '../pages/EventsPage';
import * as api from '../api/api';

vi.mock('../api/api', () => ({
  getEvents: vi.fn(() =>
    Promise.resolve({
      data: [
        {
          id: '1',
          titulo: 'Congreso de Ingeniería de Software',
          tipo: 'Conferencia',
          fecha: '2026-12-15',
          lugar: 'Auditorio Principal UC',
          capacidad: 150,
        },
      ],
    })
  ),
  createEvent: vi.fn(() => Promise.resolve({ data: {} })),
  updateEvent: vi.fn(() => Promise.resolve({ data: {} })),
  deleteEvent: vi.fn(() => Promise.resolve({ data: {} })),
}));

describe('EventsPage', () => {
  it('renderiza la lista de eventos y permite filtrar por búsqueda', async () => {
    render(<EventsPage />);

    const eventTitle = await screen.findByText('Congreso de Ingeniería de Software');
    expect(eventTitle).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/buscar evento/i);
    fireEvent.change(searchInput, { target: { value: 'Inexistente' } });

    expect(screen.getByText('No se encontraron eventos registrados.')).toBeInTheDocument();
  });
});
