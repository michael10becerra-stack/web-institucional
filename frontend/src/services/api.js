import axios from 'axios'

const api = axios.create({ baseURL: 'http://127.0.0.1:8000/api' })

export const getInicio = () => api.get('/inicio').then(r => r.data)
export const getInstitucional = () => api.get('/institucional').then(r => r.data)
export const getCarreras = () => api.get('/carreras').then(r => r.data)
export const getGaleria = () => api.get('/galeria').then(r => r.data)
export const getContacto = () => api.get('/contacto').then(r => r.data)