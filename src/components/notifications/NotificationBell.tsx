'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Notification {
  id: string
  type: string
  title: string
  body: string | null
  is_read: boolean
  created_at: string
}

interface NotificationBellProps {
  notifications: Notification[]
  onMarkRead?: (id: string) => void
}

export default function NotificationBell({ notifications, onMarkRead }: NotificationBellProps) {
  const [open, setOpen] = useState(false)
  const unreadCount = notifications.filter((n) => !n.is_read).length

  const typeIcons: Record<string, string> = {
    badge: '🏅',
    level_up: '⬆️',
    harvest: '🍊',
    friend_request: '👥',
    system: '📢',
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative w-10 h-10 rounded-xl bg-white border border-line flex items-center justify-center text-lg cursor-pointer transition-all hover:shadow-md"
      >
        🔔
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-citrus text-white text-[0.6rem] font-bold rounded-full flex items-center justify-center shadow-sm"
          >
            {unreadCount}
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-12 right-0 w-80 bg-white rounded-2xl border border-line shadow-2xl overflow-hidden z-50"
          >
            <div className="px-4 py-3 border-b border-line flex items-center justify-between">
              <h4 className="font-serif text-sm font-bold text-navy">Bildirimler</h4>
              {unreadCount > 0 && (
                <span className="text-xs text-citrus font-bold">{unreadCount} yeni</span>
              )}
            </div>

            <div className="max-h-[320px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-sm text-hint">Bildirim yok 📭</div>
              ) : (
                notifications.slice(0, 10).map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => onMarkRead?.(notif.id)}
                    className={`px-4 py-3 border-b border-line/50 flex items-start gap-3 cursor-pointer transition-colors hover:bg-off ${
                      !notif.is_read ? 'bg-pale/30' : ''
                    }`}
                  >
                    <span className="text-xl mt-0.5">{typeIcons[notif.type] || '📢'}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-navy">{notif.title}</div>
                      {notif.body && <div className="text-xs text-hint mt-0.5 truncate">{notif.body}</div>}
                      <div className="text-[0.6rem] text-hint mt-1">
                        {new Date(notif.created_at).toLocaleDateString('tr-TR')}
                      </div>
                    </div>
                    {!notif.is_read && <div className="w-2 h-2 rounded-full bg-citrus mt-2 shrink-0" />}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      {open && <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />}
    </div>
  )
}
