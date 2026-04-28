import { useEffect } from 'react'
import Hero from '../components/Hero'

export default function Home() {
  useEffect(() => {
    document.title = 'Poc SPA Creation'
  }, [])

  return (
    <>
      <Hero />
    </>
  )
}
