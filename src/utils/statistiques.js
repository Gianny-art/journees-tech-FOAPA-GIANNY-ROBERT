import { activites } from '../data/activites'

export function calculerStatistiques() {
  const nombreActivites = activites.length
  const totalPlaces = activites.reduce((total, { places }) => total + places, 0)
  const placesRestantes = activites.reduce(
    (total, { places, inscrits }) => total + (places - inscrits),
    0,
  )
  const activitesCompletes = activites.filter(
    ({ places, inscrits }) => inscrits >= places,
  )
  const totalInscrits = activites.reduce(
    (total, { inscrits }) => total + inscrits,
    0,
  )
  const tauxRemplissage = totalPlaces
    ? Math.round((totalInscrits / totalPlaces) * 100)
    : 0

  return {
    nombreActivites,
    totalPlaces,
    placesRestantes,
    nombreCompletes: activitesCompletes.length,
    tauxRemplissage,
  }
}

export function trouverActiviteALaUne() {
  return activites.reduce((meilleure, activite) =>
    activite.inscrits > meilleure.inscrits ? activite : meilleure,
  )
}

export function calculerJoursRestants() {
  const maintenant = new Date()
  const cible = new Date('2027-03-18T00:00:00')
  const difference = cible.getTime() - maintenant.getTime()

  return Math.max(0, Math.ceil(difference / (1000 * 60 * 60 * 24)))
}
