import { useState } from "react";
import { useChatStore } from "../stores/useChatStore";

export default function Header() {
  const { senders, sender, setSender, newSender, setNewSender, createSender } =
    useChatStore();
  const [title] = useState("NECX Messaging");

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg-soft)]">
      <div className="mx-auto w-full max-w-[1040px] px-3 sm:px-4 py-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)]">
            {title}
          </h1>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-[var(--muted)]">Sender</span>
            <select
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-2 text-sm text-[var(--text)]"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
            >
              {senders.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <input
              className="hidden sm:block w-48 rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)]"
              placeholder="Create a new user..."
              value={newSender}
              onChange={(e) => setNewSender(e.target.value)}
            />
            <button
              className="hidden sm:inline-block rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[#00140b]"
              onClick={createSender}
            >
              Create
            </button>
          </div>
        </div>

        <div className="sm:hidden mt-2 flex items-center gap-2">
          <input
            className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)]"
            placeholder="Create a new user..."
            value={newSender}
            onChange={(e) => setNewSender(e.target.value)}
          />
          <button
            className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[#00140b]"
            onClick={createSender}
          >
            Create
          </button>
        </div>
      </div>
    </header>
  );
}
