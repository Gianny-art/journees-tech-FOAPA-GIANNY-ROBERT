import InfoPratique from './InfoPratique'

export default function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="footer-wrapper">
      <div className="footer">
        <InfoPratique />
        <div className="footer-bottom">
          <p>© {annee} Journées Tech FOAPA</p>
          <a href="#accueil">Retour en haut</a>
        </div>
      </div>
    </footer>
  )
}
