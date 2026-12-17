
export default function InfoPratique() {
  return (
    <section className="info-pratique" aria-labelledby="infos-pratiques">
      <h2 id="infos-pratiques">Infos pratiques</h2>
      <p className="lieu">
        <strong>Lieu</strong>
        Campus ISTILE, Amphi A
      </p>
      <img
        src="/favicon.svg"
        alt="Logo des Journées Tech FOAPA"
        width="44"
        height="44"
      />
      <div className="question-field">
        <label htmlFor="question">Une question ?</label>
        <input
          id="question"
          name="question"
          type="text"
          placeholder="Votre question"
        />
      </div>
    </section>
  )
}