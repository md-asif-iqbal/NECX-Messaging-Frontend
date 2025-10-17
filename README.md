# NECX Messaging Frontend

#Live demo: https://necx-messaging-frontend.vercel.app/

A dark-themed, single-page React app for a personal messaging experience with multi-persona support. Built with Vite, Zustand, and a minimal design system.

## Features
- Multi-persona sender switcher (create/select personas, persisted in localStorage)
- Message CRUD: send, edit (inline), delete
- Optimistic UI updates with rollback on error
- Full-text search support via API (client supports `q` param)
- Responsive layout with mobile-friendly interactions
- Keyboard shortcuts: Enter to send, Shift+Enter newline, Esc to cancel edit, Cmd/Ctrl+Enter to save edit
- Toast notifications for errors/success (sonner)

## Tech Stack
- React 18, Vite 5
- Zustand for state management
- Sonner for toasts
- Tailwind (via @tailwindcss/vite) + custom CSS tokens for dark theme

## App Structure
```
frontend/
  src/
    api/client.js           # API wrapper (GET/POST/PATCH/DELETE)
    stores/useChatStore.js  # Global app state (messages, personas)
    components/
      Header.jsx            # Title + persona management
      ChatWindow.jsx        # Message list + auto-scroll
      MessageBubble.jsx     # Inline edit/delete, timestamps
      MessageInput.jsx      # Auto-resizing composer + send
    utils/format.js         # Small formatting helpers
    App.jsx                 # App shell and composition
    index.css               # Theme tokens & global styles
    App.css                 # Legacy styles (kept minimal)
```

## State Management (Zustand)
File: `src/stores/useChatStore.js`
- State
  - `senders`: string[] (from localStorage, fallback: `['me','you']`)
  - `sender`: string (current persona, persisted to localStorage)
  - `messages`: normalized array with `id`, `text`, `sender/userId`, timestamps
  - `loading`, `error`, `newSender`
- Actions
  - `init()`: health check, fetch messages, normalize shape
  - `setSender(val)`: switch persona and persist
  - `setNewSender(val)`, `createSender()`: add persona locally and persist
  - `send(text)`: optimistic append → POST → reconcile/rollback
  - `edit(id, text)`: optimistic edit → PATCH → reconcile/rollback
  - `remove(id)`: optimistic remove → DELETE → rollback on error

Notes:
- Optimistic messages carry `_optimistic` flag; bubbles show "sending…" badge.
- Sender is mapped from `msg.sender || msg.userId` to keep compatibility with backend payloads.

## Components
- `Header.jsx`
  - App title
  - Persona selector (dropdown)
  - Create persona input + button (desktop and mobile variants)
- `ChatWindow.jsx`
  - Renders messages aligned by ownership (`isMine`)
  - Smooth auto-scroll to the latest message
- `MessageBubble.jsx`
  - Shows text, sender, formatted time
  - Own messages include Edit/Delete actions
  - Inline editing with keyboard shortcuts:
    - Esc to cancel
    - Cmd/Ctrl+Enter to save
- `MessageInput.jsx`
  - Auto-resizing textarea (max 200px)
  - Enter to send, Shift+Enter for newline
  - Restores focus after send

## API Client
File: `src/api/client.js`
- Base: `VITE_API_URL` or `http://localhost:3000/api`
- Methods:
  - `health()`
  - `listMessages({ q })`
  - `createMessage({ text, sender, userId })`
  - `updateMessage(id, patch)`
  - `deleteMessage(id)`
- Error handling: parses JSON `{ message }` when available; throws `Error(message)` for store to catch and toast.

## Styling & Theming
- `src/index.css` defines CSS variables:
  - `--bg`, `--bg-soft`, `--text`, `--muted`, `--accent`, `--danger`, `--border`
- Reusable utility classes:
  - `.card`, `.input`, `.btn`, `.btn-accent`, `.btn-ghost`, `.badge`
  - Message bubbles: `.bubble--me` (accent), `.bubble--you` (neutral)
- Tailwind is available for utilities via `@tailwindcss/vite`; custom classes provide consistent look-and-feel.

## Environment
Create a `.env` in `frontend/` if you need a custom API URL:
```
VITE_API_URL=http://localhost:3000/api
```
If omitted, the client defaults to `http://localhost:3000/api`.

## Running
```
# from repo root
npm run dev           # starts both servers (see root scripts)

# or individually
cd frontend && npm run dev
```
Visit: http://localhost:5173

## Demo Flow (what to show)
1. Load app: messages appear, health is OK (background)
2. Create a new persona in the header
3. Switch persona and send a few messages
4. Edit a message (Cmd/Ctrl+Enter to save, Esc to cancel)
5. Delete a message and show undo behavior on failure (if network is offline)
6. Refresh the page to show persona persistence

## Notes / Decisions
- Local personas: kept simple via localStorage for instant UX; backend user routes exist for future expansion.
- Message shape normalized: ensures consistent `id` and `sender` fields across API responses.
- Optimistic UX: prioritizes perceived performance and clear error recovery.
- Minimal global CSS tokens allow easy theme adjustments without refactors.

## Future Enhancements
- Connect header personas to backend `/api/users`
- Pinned messages and quick filters
- Search UI (wires into `listMessages({ q })`)
- Infinite scroll with `before` pagination
- Attachments and rich content
