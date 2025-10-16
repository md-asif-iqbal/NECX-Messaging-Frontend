import { useEffect, useRef, useState } from 'react'
import { useChatStore } from '../stores/useChatStore'

export default function MessageInput() {
  const { send } = useChatStore()
  const [text, setText] = useState('')
  const taRef = useRef(null)

  useEffect(() => {
    const ta = taRef.current
    if (!ta) return
    const resize = () => { ta.style.height = '0px'; ta.style.height = Math.min(200, ta.scrollHeight) + 'px' }
    resize()
    const obs = new ResizeObserver(resize)
    obs.observe(ta)
    return () => obs.disconnect()
  }, [text])

  const sendNow = async () => {
    const t = text.trim()
    if (!t) return
    await send(t)
    setText('')
    taRef.current?.focus()
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendNow() }
  }

  return (
    <footer className="safe-bottom border-t" style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
      <div className="container-safe px-3 sm:px-4 py-3">
        <div className="card p-2 sm:p-3 flex items-end gap-2">
          <textarea
            ref={taRef}
            className="input flex-1 resize-none"
            placeholder="Type a message…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            rows={1}
          />
          <button className="btn btn-accent shrink-0" onClick={sendNow}>Send</button>
        </div>
      </div>
    </footer>
  )
}
