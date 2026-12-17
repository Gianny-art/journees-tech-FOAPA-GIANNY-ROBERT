import { activites } from '../data/activites'

export default function Registration() {
  return (
    <section className="registration" id="inscription">
      <div className="registration-heading">
        <p className="eyebrow">Inscription</p>
        <h2>Réservez votre place.</h2>
      </div>
      <form className="registration-form" onSubmit={(event) => event.preventDefault()}>
        <div className="field">
          <label htmlFor="nom">Nom</label>
          <input id="nom" name="nom" type="text" placeholder="Votre nom" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="vous@example.com" />
        </div>
        <div className="field">
          <label htmlFor="activite">Activité</label>
          <select id="activite" name="activite" defaultValue="">
            <option value="" disabled>Choisissez une activité</option>
            {activites.map(({ id, titre, places, inscrits }) => (
              <option key={id} value={id} disabled={inscrits >= places}>
                {titre}{inscrits >= places ? ' — Complet' : ''}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">S'inscrire</button>
      </form>
    </section>
  )
}
