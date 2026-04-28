import { useState } from 'react'

export default function NewLead() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const leads = JSON.parse(localStorage.getItem('leads') || '[]')
    leads.push({ id: Date.now(), name, email, notes })
    localStorage.setItem('leads', JSON.stringify(leads))
    setSaved(true)
    setName('')
    setEmail('')
    setNotes('')
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 20 }}>
      <h1>Add New Lead</h1>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <label>
          Name
          <input value={name} onChange={e => setName(e.target.value)} required style={{ width: '100%' }} />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: '100%' }} />
        </label>
        <label>
          Notes
          <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={4} style={{ width: '100%' }} />
        </label>
        <div>
          <button type="submit">Save Lead</button>
        </div>
      </form>
      {saved && <p style={{ color: 'green' }}>Lead saved to local storage.</p>}
    </div>
  )
}
