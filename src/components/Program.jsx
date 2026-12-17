import { activites } from '../data/activites'

export default function Program() {
  const creneaux = ['8h30', '10h30', '14h00']

  return (
    <section className="program" id="programme">
      <div className="section-heading">
        <p className="eyebrow">Programme</p>
        <h2>Deux journées, six rendez-vous.</h2>
      </div>
      <div className="program-table-wrapper">
        <table className="program-table">
          <thead>
            <tr>
              <th>Créneau</th>
              <th>Jour 1 · 18 mars</th>
              <th>Jour 2 · 19 mars</th>
            </tr>
          </thead>
          <tbody>
            {creneaux.map((creneau) => (
              <tr key={creneau}>
                <th scope="row">{creneau}</th>
                {[1, 2].map((jour) => {
                  const activite = activites.find(
                    (item) => item.jour === jour && item.crenau.toLowerCase() === creneau,
                  )
                  return (
                    <td key={jour}>
                      {activite ? (
                        <>
                          <strong>{activite.titre}</strong>
                          <span>{activite.type} · {activite.salle}</span>
                        </>
                      ) : <span>—</span>}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
