import { useState } from 'react'
import { useChatStore } from '../stores/useChatStore'

export default function PersonaSwitcher() {
  const { personas, selectedPersonaId, setPersona, addPersona, removePersona } = useChatStore()
  const [name, setName] = useState('')

  return (
    <div className="flex items-center gap-2 w-full">
      <select
        className="input flex-1"
        value={selectedPersonaId}
        onChange={(e) => setPersona(e.target.value)}
      >
        {personas.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
      <button className="btn btn-ghost" title="Delete persona" onClick={() => removePersona(selectedPersonaId)}>Delete</button>

      <div className="flex items-center gap-2 ml-2">
        <input className="input" placeholder="New persona" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn btn-accent" onClick={() => { if (name.trim()) { addPersona(name.trim()); setName('') } }}>Add</button>
      </div>
    </div>
  )
}
