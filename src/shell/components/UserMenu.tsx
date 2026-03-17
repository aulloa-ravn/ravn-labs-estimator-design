import { LogOut, ChevronUp } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

interface UserMenuProps {
  user: {
    name: string
    email?: string
    role?: string
    avatarUrl?: string
  }
  collapsed: boolean
  onLogout?: () => void
}

const roleLabels: Record<string, string> = {
  partner: 'Partner',
  senior_engineer: 'Senior Engineer',
  engineer: 'Engineer',
  viewer: 'Viewer',
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function UserMenu({ user, collapsed, onLogout }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={menuRef} className="relative px-3 pb-3">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2.5 rounded-lg w-full transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 ${
          collapsed ? 'justify-center px-2 py-2' : 'px-3 py-2'
        }`}
      >
        {/* Avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-7 h-7 rounded-full shrink-0 object-cover"
          />
        ) : (
          <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
            <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              {getInitials(user.name)}
            </span>
          </div>
        )}

        {!collapsed && (
          <>
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                {user.name}
              </p>
              {user.role && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {roleLabels[user.role] || user.role}
                </p>
              )}
            </div>
            <ChevronUp
              className={`w-4 h-4 text-slate-400 transition-transform ${
                open ? 'rotate-0' : 'rotate-180'
              }`}
              strokeWidth={1.5}
            />
          </>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute bottom-full left-3 right-3 mb-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden z-50">
          {!collapsed && user.email && (
            <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {user.email}
              </p>
            </div>
          )}
          <button
            onClick={() => {
              setOpen(false)
              onLogout?.()
            }}
            className="flex items-center gap-2 px-3 py-2 w-full text-left text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
