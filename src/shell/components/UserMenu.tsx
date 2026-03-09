import { useState } from 'react'
import { LogOut, User } from 'lucide-react'

interface UserMenuProps {
  name: string
  role?: string
  avatarUrl?: string
  onLogout?: () => void
}

export function UserMenu({ name, role, avatarUrl, onLogout }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  const roleLabel = role
    ? role.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
    : undefined

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name}
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-medium text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
            {initials}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
            {name}
          </p>
          {roleLabel && (
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {roleLabel}
            </p>
          )}
        </div>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute bottom-full left-2 right-2 z-20 mb-1 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
            <button
              onClick={() => { setOpen(false) }}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <User className="h-3.5 w-3.5" />
              Profile
            </button>
            <div className="border-t border-slate-100 dark:border-slate-700" />
            <button
              onClick={() => { onLogout?.(); setOpen(false) }}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
            >
              <LogOut className="h-3.5 w-3.5" />
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  )
}
