import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventsPage from './pages/EventsPage';
import ParticipantsPage from './pages/ParticipantsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<EventsPage />} />
        <Route path="/participantes" element={<ParticipantsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
