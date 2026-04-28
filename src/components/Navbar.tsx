import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          Poc SPA
        </Link>
        <button className="navbar-cta">Get Started</button>
      </div>
    </nav>
  )
}
