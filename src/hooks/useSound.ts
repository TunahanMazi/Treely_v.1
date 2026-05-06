'use client'

import { useCallback, useRef, useEffect } from 'react'

export type SoundType = 'water' | 'prune' | 'levelup' | 'success'

export function useSound() {
  const audioCtxRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    // Initialize AudioContext on first interaction to avoid browser autoplay blocks
    const handleInteraction = () => {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      }
    }
    window.addEventListener('click', handleInteraction, { once: true })
    window.addEventListener('touchstart', handleInteraction, { once: true })
    return () => {
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
    }
  }, [])

  const playSound = useCallback((type: SoundType) => {
    if (!audioCtxRef.current) return
    const ctx = audioCtxRef.current
    if (ctx.state === 'suspended') ctx.resume()

    const t = ctx.currentTime

    if (type === 'water') {
      // Play a bloop sound
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.type = 'sine'
      osc.frequency.setValueAtTime(400, t)
      osc.frequency.exponentialRampToValueAtTime(600, t + 0.1)
      
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.5, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.2)

      osc.start(t)
      osc.stop(t + 0.2)
    } 
    else if (type === 'prune') {
      // Play a snip sound
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(800, t)
      osc.frequency.exponentialRampToValueAtTime(1200, t + 0.05)
      
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.3, t + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1)

      osc.start(t)
      osc.stop(t + 0.1)
    }
    else if (type === 'levelup') {
      // Play a cheerful arpeggio
      const notes = [440, 554.37, 659.25, 880] // A4, C#5, E5, A5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.type = 'sine'
        osc.frequency.value = freq

        const noteTime = t + i * 0.15
        gain.gain.setValueAtTime(0, noteTime)
        gain.gain.linearRampToValueAtTime(0.3, noteTime + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.01, noteTime + 0.4)

        osc.start(noteTime)
        osc.stop(noteTime + 0.4)
      })
    }
    else if (type === 'success') {
      // Play a quick ping
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.type = 'sine'
      osc.frequency.setValueAtTime(600, t)
      osc.frequency.exponentialRampToValueAtTime(1200, t + 0.1)
      
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.2, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.2)

      osc.start(t)
      osc.stop(t + 0.2)
    }
  }, [])

  return { playSound }
}
