import Menu from './Menu'

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="#accueil" aria-label="Retour à l'accueil">
          <span>JOURNÉES</span>
          <strong>TECH FOAPA</strong>
        </a>
        <Menu />
      </div>
    </header>
  )
}
