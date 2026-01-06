import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <h1>Mi Página</h1>
      <nav>
        <a href="#inicio">Inicio</a> | <a href="#sobre-mi">Sobre mí</a>
      </nav>
      <div>
        <Link to="/randart">
          <button>Ir a RandArt</button>
        </Link>
      </div>
    </header>
  )
}

export default Header