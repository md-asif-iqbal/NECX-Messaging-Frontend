import { useMemo, useState } from 'react'
import { useChatStore } from '../stores/useChatStore'
import { fmtTime } from '../utils/format'

export default function MessageBubble({ msg }) {
  const { edit, remove, sender } = useChatStore()
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(msg.text)
  const isMine = useMemo(() => (msg.sender || msg.userId) === sender, [msg.sender, msg.userId, sender])

  const onSave = async () => {
    const t = text.trim()
    if (!t) return
    await edit(msg.id, t)
    setIsEditing(false)
  }

  const onKey = (e) => {
    if (e.key === 'Escape') { setIsEditing(false); setText(msg.text) }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') onSave()
  }

  return (
    <div>
      {isEditing ? (
        <div className="space-y-2">
          <textarea
            className="input w-full min-h-20"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKey}
            autoFocus
          />
          <div className="flex gap-2 justify-end">
            <button className="btn btn-ghost" onClick={() => { setIsEditing(false); setText(msg.text) }}>Cancel</button>
            <button className="btn btn-accent" onClick={onSave}>Save ⌘⏎</button>
          </div>
        </div>
      ) : (
        <>
          <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
          <div className="mt-2 flex items-center gap-3 text-[11px] sm:text-xs" style={{ color: 'var(--muted)' }}>
            <span>{msg.sender || 'me'} · {fmtTime(msg.createdAt)}</span>
            {msg._optimistic && <span className="badge">sending…</span>}
            {isMine && (
              <div className="ml-auto flex gap-1 sm:gap-2">
                <button className="badge hover:opacity-80" onClick={() => setIsEditing(true)}>Edit</button>
                <button className="badge hover:opacity-80" onClick={() => remove(msg.id)} style={{ color: 'var(--danger)' }}>Delete</button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
