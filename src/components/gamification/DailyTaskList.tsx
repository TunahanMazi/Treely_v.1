'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { useSound } from '@/hooks/useSound'

interface Task {
  id: string
  name: string
  description: string
  xp_reward: number
  icon: string
  completed: boolean
}

interface DailyTaskListProps {
  tasks: Task[]
  onComplete: (taskId: string) => void
}

export default function DailyTaskList({ tasks, onComplete }: DailyTaskListProps) {
  const [completingId, setCompletingId] = useState<string | null>(null)
  const completedCount = tasks.filter((t) => t.completed).length
  const allDone = completedCount === tasks.length && tasks.length > 0
  const { playSound } = useSound()

  async function handleComplete(taskId: string, icon: string) {
    setCompletingId(taskId)
    
    // Play sound based on task icon or type
    if (icon === '💧') playSound('water')
    else if (icon === '✂️') playSound('prune')
    else playSound('success')

    // Optimistic UI
    onComplete(taskId)
    toast.success('+10 XP kazandınız! 🌟')
    
    setTimeout(() => setCompletingId(null), 500)
  }

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(74,173,52,0.1),transparent_70%)] pointer-events-none" />

      <div className="flex items-center justify-between mb-5 relative z-10">
        <h3 className="font-serif text-xl font-bold text-navy flex items-center gap-2">
          📋 Günlük Görevler
        </h3>
        <span className={`text-xs font-bold px-3 py-1.5 rounded-full transition-colors ${allDone ? 'bg-forest-light text-white shadow-md shadow-forest-light/30' : 'bg-pale text-forest'}`}>
          {completedCount}/{tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3 relative z-10">
        <AnimatePresence>
          {tasks.map((task, i) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-4 p-3.5 rounded-2xl border transition-all ${
                task.completed
                  ? 'bg-pale/40 border-mint opacity-70'
                  : 'bg-white border-line/60 hover:border-citrus/40 hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              <div className={`w-12 h-12 flex items-center justify-center text-2xl rounded-xl ${task.completed ? 'bg-transparent' : 'bg-off'}`}>
                {task.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-semibold mb-0.5 transition-colors ${task.completed ? 'text-hint line-through' : 'text-navy'}`}>
                  {task.name}
                </div>
                <div className="text-xs text-hint truncate font-light">{task.description}</div>
              </div>
              {task.completed ? (
                <span className="text-[0.65rem] font-bold tracking-wider uppercase text-forest bg-mint px-3 py-1.5 rounded-full">
                  ✓ Tamam
                </span>
              ) : (
                <button
                  onClick={() => handleComplete(task.id, task.icon)}
                  disabled={completingId === task.id}
                  className="text-xs font-bold text-white bg-gradient-to-r from-citrus to-citrus2 px-4 py-2 rounded-full border-none cursor-pointer transition-all hover:shadow-lg hover:shadow-citrus/40 active:scale-95 disabled:opacity-50"
                >
                  +{task.xp_reward} XP
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {allDone && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="mt-5 p-4 bg-gradient-to-r from-citrus to-gold rounded-2xl text-center shadow-lg shadow-citrus/20"
        >
          <span className="text-sm font-bold text-white">🎉 Tüm görevler tamamlandı! +50 Bonus XP</span>
        </motion.div>
      )}
    </div>
  )
}
