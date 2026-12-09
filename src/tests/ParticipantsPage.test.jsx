import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ParticipantsPage from '../pages/ParticipantsPage';

vi.mock('../api/api', () => ({
  getEvents: vi.fn(() =>
    Promise.resolve({
      data: [{ id: '1', titulo: 'Taller de React' }],
    })
  ),
  getParticipants: vi.fn(() =>
    Promise.resolve({
      data: [
        {
          id: '101',
          nombre: 'Miluska León Mendoza',
          correo: '70084107@continental.edu.pe',
          eventId: '1',
        },
      ],
    })
  ),
  createParticipant: vi.fn(() => Promise.resolve({ data: {} })),
}));

describe('ParticipantsPage', () => {
  it('muestra la tabla de participantes inscritos', async () => {
    render(<ParticipantsPage />);

    const participantName = await screen.findByText('Miluska León Mendoza');
    expect(participantName).toBeInTheDocument();
  });
});
