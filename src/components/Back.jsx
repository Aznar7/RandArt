import { Link } from 'react-router-dom'

function Back() {
  return (
    <div>
      <Link to="/" style={{ position: 'absolute', top: '10px', left: '10px' }}>
        <button>Volver al Inicio</button>
      </Link>
    </div>
  )
}

export default Back