import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'

export default function Home() {
  useEffect(() => {
    document.title = 'Poc SPA Creation'
  }, [])

  return (
    <>
      <Hero />
      <div style={{ maxWidth: 640, margin: '20px auto', textAlign: 'center' }}>
        <Link to="/leads/new" style={{ display: 'inline-block', padding: '8px 16px', background: '#0078d4', color: '#fff', borderRadius: 4, textDecoration: 'none' }}>
          Add New Lead
        </Link>
      </div>
    </>
  )
}
