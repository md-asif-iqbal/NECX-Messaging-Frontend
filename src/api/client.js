const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'


async function http(path, { method = 'GET', body } = {}) {
const res = await fetch(`${BASE}${path}`, {
method,
headers: { 'Content-Type': 'application/json' },
body: body ? JSON.stringify(body) : undefined,
})
if (!res.ok) {
let message = `HTTP ${res.status}`
try { message = (await res.json()).message || message } catch {}
throw new Error(message)
}
return res.status === 204 ? null : res.json()
}


export const Api = {
health: () => http('/health'),
listMessages: ({ q = '' } = {}) => http(`/messages${q ? `?q=${encodeURIComponent(q)}` : ''}`),
createMessage: (payload) => http('/messages', { method: 'POST', body: payload }),
updateMessage: (id, patch) => http(`/messages/${id}`, { method: 'PATCH', body: patch }),
deleteMessage: (id) => http(`/messages/${id}`, { method: 'DELETE' }),
}