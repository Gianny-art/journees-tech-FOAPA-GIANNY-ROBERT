export default function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="footer">
      <p>© {annee} Journées Tech FOAPA</p>
      <a href="#accueil">Retour en haut</a>
    </footer>
  )
}
