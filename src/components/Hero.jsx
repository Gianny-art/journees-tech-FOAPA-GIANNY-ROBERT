import { calculerJoursRestants } from '../utils/statistiques'

export default function Hero() {
  const joursRestants = calculerJoursRestants()

  return (
    <section className="hero" id="accueil">
      <div className="hero-content">
        <p className="eyebrow">ÉDITION 2027</p>
        <h1>Deux jours pour faire avancer le numérique.</h1>
        <p className="hero-lead">
          Rencontrez, apprenez et partagez autour des technologies qui
          transforment nos métiers.
        </p>
        <div className="event-meta">
          <div><span>Dates</span><strong>18–19 mars 2027</strong></div>
          <div><span>Lieu</span><strong>Campus FOAPA</strong></div>
          <div><span>Avant l'événement</span><strong>{joursRestants} jours</strong></div>
        </div>
      </div>
    </section>
  )
}
