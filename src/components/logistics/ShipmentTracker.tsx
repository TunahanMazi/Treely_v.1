'use client'

import { motion } from 'framer-motion'
import type { ShipmentStatus } from '@/lib/types'

interface ShipmentTrackerProps {
  status: ShipmentStatus
  trackingNumber?: string | null
  estimatedDelivery?: string | null
}

const steps: { key: ShipmentStatus; label: string; icon: string }[] = [
  { key: 'harvested', label: 'Hasat Edildi', icon: '🌿' },
  { key: 'packaged', label: 'Paketlendi', icon: '📦' },
  { key: 'shipped', label: 'Kargoya Verildi', icon: '🚚' },
  { key: 'delivered', label: 'Teslim Edildi', icon: '✅' },
]

const statusOrder: ShipmentStatus[] = ['pending', 'harvested', 'packaged', 'shipped', 'delivered']

export default function ShipmentTracker({ status, trackingNumber, estimatedDelivery }: ShipmentTrackerProps) {
  const currentIndex = statusOrder.indexOf(status)

  if (status === 'pending') {
    return (
      <div className="bg-white rounded-2xl p-5 border border-line shadow-sm">
        <h3 className="font-serif text-lg font-bold text-navy mb-3">📦 Kargo Takip</h3>
        <div className="text-center py-6">
          <span className="text-4xl mb-3 block">🕐</span>
          <p className="text-sm text-hint">Hasat zamanı geldiğinde kargo takip burada görünecek.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-line shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif text-lg font-bold text-navy">📦 Kargo Takip</h3>
        {estimatedDelivery && (
          <span className="text-xs text-hint">Tahmini: {new Date(estimatedDelivery).toLocaleDateString('tr-TR')}</span>
        )}
      </div>

      <div className="flex items-center gap-2 mb-5">
        {steps.map((step, i) => {
          const stepIndex = statusOrder.indexOf(step.key)
          const isActive = stepIndex <= currentIndex
          const isCurrent = step.key === status

          return (
            <div key={step.key} className="flex items-center flex-1">
              <motion.div
                initial={false}
                animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1.5, repeat: isCurrent ? Infinity : 0 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 transition-all ${
                  isActive
                    ? 'bg-gradient-to-br from-forest to-forest-light text-white shadow-md'
                    : 'bg-off text-hint'
                }`}
              >
                {step.icon}
              </motion.div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-1 rounded-full mx-1 transition-colors ${
                  statusOrder.indexOf(steps[i + 1].key) <= currentIndex ? 'bg-forest-light' : 'bg-line'
                }`} />
              )}
            </div>
          )
        })}
      </div>

      <div className="flex justify-between text-[0.6rem] text-hint mb-4">
        {steps.map((step) => (
          <span key={step.key} className="flex-1 text-center">{step.label}</span>
        ))}
      </div>

      {trackingNumber && (
        <div className="flex items-center gap-2 bg-off rounded-xl px-4 py-2.5">
          <span className="text-xs text-hint">Takip No:</span>
          <span className="text-sm font-bold text-navy">{trackingNumber}</span>
        </div>
      )}
    </div>
  )
}
