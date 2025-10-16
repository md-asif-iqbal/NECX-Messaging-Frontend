import { create } from 'zustand'
import { Api } from '../api/client'
import { toast } from 'sonner'

const defaultSenders = ['me', 'you']


export const useChatStore = create((set, get) => ({
// header UI state
senders: (() => { try { return JSON.parse(localStorage.getItem('senders')) || defaultSenders } catch { return defaultSenders } })(),
sender: (() => localStorage.getItem('sender') || 'me')(),
newSender: '',


messages: [],
loading: false,
 error: null,


toast(msg) { toast.error(msg) },


init: async () => {
set({ loading: true })
try {
    await Api.health()
    const data = await Api.listMessages()
    const normalized = data.map(m => ({
      ...m,
      id: m._id || m.id,
      sender: m.sender || m.userId || 'me',
    }))
set({ messages: normalized, loading: false })
} catch (e) {
set({ error: e.message, loading: false })
}
},


setSender: (val) => { set({ sender: val }); localStorage.setItem('sender', val) },
setNewSender: (val) => set({ newSender: val }),
 createSender: () => {
const name = get().newSender.trim()
if (!name) return
const list = Array.from(new Set([ ...get().senders, name ]))
set({ senders: list, newSender: '' })
try { localStorage.setItem('senders', JSON.stringify(list)) } catch {}
 toast.success(`User "${name}" created successfully!`)
},


send: async (text) => {
const sender = get().sender || 'me'
const optimistic = { id: `tmp-${Date.now()}`, text, sender, createdAt: new Date().toISOString(), _optimistic: true }
set(s => ({ messages: [...s.messages, optimistic] }))
try {
// send both sender and userId for backend compatibility
const created = await Api.createMessage({ text, sender, userId: sender })
const id = created._id || created.id
set(s => ({ messages: s.messages.map(m => m.id === optimistic.id ? { ...created, id } : m) }))
} catch (e) {
get().toast(e.message)
set(s => ({ messages: s.messages.filter(m => m.id !== optimistic.id) }))
}
},


remove: async (id) => {
const prev = get().messages
set({ messages: prev.filter(m => m.id !== id) })
try { await Api.deleteMessage(id) } catch (e) { set({ messages: prev }); get().toast(e.message) }
},


edit: async (id, text) => {
const prev = get().messages
set({ messages: prev.map(m => m.id === id ? { ...m, text, _editing: true } : m) })
try {
    const updated = await Api.updateMessage(id, { text })
    const uid = updated._id || updated.id
    const updatedNorm = { ...updated, id: uid, sender: updated.sender || updated.userId || 'me' }
    set({ messages: get().messages.map(m => m.id === id ? updatedNorm : m) })
} catch (e) { set({ messages: prev }); get().toast(e.message) }
},
}))
