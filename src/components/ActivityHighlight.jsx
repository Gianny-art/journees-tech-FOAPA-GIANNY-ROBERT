import { trouverActiviteALaUne } from '../utils/statistiques'

export default function ActivityHighlight() {
  const activite = trouverActiviteALaUne()
  const placesRestantes = activite.places - activite.inscrits
  const estComplete = placesRestantes <= 0

  return (
    <section className="highlight" id="activite">
      <div className="highlight-heading">
        <p className="eyebrow">Activité à la une</p>
        <h2>{activite.titre}</h2>
      </div>
      <div className="highlight-info">
        <span className={estComplete ? 'status complete' : 'status'}>
          {estComplete ? 'Complet' : 'Place disponible'}
        </span>
        <p><strong>{activite.inscrits}</strong> inscrits sur {activite.places}</p>
      </div>
    </section>
  )
}
