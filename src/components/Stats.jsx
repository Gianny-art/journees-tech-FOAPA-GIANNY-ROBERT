import { calculerStatistiques } from '../utils/statistiques'

export default function Stats() {
  const {
    nombreActivites,
    totalPlaces,
    placesRestantes,
    nombreCompletes,
    tauxRemplissage,
  } = calculerStatistiques()

  const chiffres = [
    { valeur: nombreActivites, label: 'Activités' },
    { valeur: totalPlaces, label: 'Places totales' },
    { valeur: placesRestantes, label: 'Places restantes' },
    { valeur: nombreCompletes, label: 'Activités complètes' },
    { valeur: `${tauxRemplissage} %`, label: 'Taux de remplissage' },
  ]

  return (
    <section className="stats" aria-label="Chiffres clés">
      {chiffres.map(({ valeur, label }) => (
        <article className="stat" key={label}>
          <strong>{valeur}</strong>
          <span>{label}</span>
        </article>
      ))}
    </section>
  )
}
