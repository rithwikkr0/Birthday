import { useState, useEffect } from 'react'
import { BIRTHDAY } from '@/data/family'

interface CountdownState {
  days: number
  hours: number
  minutes: number
  seconds: number
  isBirthday: boolean
  isPast: boolean
}

export function useCountdown(): CountdownState {
  const [state, setState] = useState<CountdownState>({
    days: 0, hours: 0, minutes: 0, seconds: 0,
    isBirthday: false, isPast: false,
  })

  useEffect(() => {
    function calculate() {
      const now = new Date()
      const target = BIRTHDAY.birthdayDate
      const todayStr = now.toDateString()
      const targetStr = target.toDateString()
      const isBirthday = todayStr === targetStr
      const diff = target.getTime() - now.getTime()
      if (isBirthday) {
        setState({ days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: true, isPast: false })
        return
      }
      if (diff < 0) {
        setState({ days: 0, hours: 0, minutes: 0, seconds: 0, isBirthday: false, isPast: true })
        return
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      setState({ days, hours, minutes, seconds, isBirthday: false, isPast: false })
    }
    calculate()
    const interval = setInterval(calculate, 1000)
    return () => clearInterval(interval)
  }, [])

  return state
}
