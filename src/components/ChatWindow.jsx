import { useEffect, useMemo, useRef } from 'react'
import { useChatStore } from '../stores/useChatStore'
import MessageBubble from './MessageBubble'


export default function ChatWindow() {
const { messages, sender } = useChatStore()
const bottomRef = useRef(null)
useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [messages.length])

const decorated = useMemo(() => messages.map(m => ({ ...m, isMine: (m.sender || m.userId) === sender })), [messages, sender])

return (
  <main className="flex-1 overflow-y-auto">
    <div className="container-safe px-3 sm:px-4 py-4">
      <div className="card p-3 sm:p-5" style={{ minHeight: '60vh' }}>
        <div className="space-y-3">
          {decorated.map(m => (
            <div key={m.id} className={m.isMine ? 'flex justify-end' : 'flex justify-start'}>
              <div className={`max-w-[100%] sm:max-w-[70%] ${m.isMine ? 'bubble--me' : 'bubble--you'} rounded-2xl p-3 md:p-4 shadow-md`}>
                <MessageBubble msg={m} />
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  </main>
)
}