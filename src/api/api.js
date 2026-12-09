import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const getEvents = () => axios.get(`${API_URL}/events`);
export const createEvent = (event) => axios.post(`${API_URL}/events`, event);
export const updateEvent = (id, event) => axios.put(`${API_URL}/events/${id}`, event);
export const deleteEvent = (id) => axios.delete(`${API_URL}/events/${id}`);

export const getParticipants = () => axios.get(`${API_URL}/participants`);
export const createParticipant = (participant) => axios.post(`${API_URL}/participants`, participant);
