import axios from 'axios'

const unwrap = (response) => {
  const body = response && response.data
  return body && body.code === 0 ? body.data : null
}

export const getBootstrap = () => axios.get('/api/bootstrap').then(unwrap)

export const getHome = () => axios.get('/api/home').then(unwrap)

export const getTutorials = () => axios.get('/api/tutorials').then(unwrap)

export const getTutorial = (slug) => axios.get(`/api/tutorials/${slug}`).then(unwrap)

export const getSection = (section) => axios.get(`/api/${section}`).then(unwrap)

export const getSectionPage = (section, slug) => axios.get(`/api/${section}/${slug}`).then(unwrap)

export const refreshCache = () => axios.post('/api/refresh').then(unwrap)

export default {
  getBootstrap,
  getHome,
  getTutorials,
  getTutorial,
  getSection,
  getSectionPage,
  refreshCache
}
