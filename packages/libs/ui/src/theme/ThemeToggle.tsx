import { useEffect, useState } from 'react'

import {
  type ThemeMode,
  ThemePickerRail,
} from './ThemePickerRail.tsx'

const getInitialMode = (): ThemeMode => {
  if (typeof window === 'undefined') {
    return 'auto'
  }

  const stored = window.localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark' || stored === 'auto') {
    return stored
  }

  return 'auto'
}

const applyThemeMode = (mode: ThemeMode) => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const resolved = mode === 'auto' ? (prefersDark ? 'dark' : 'light') : mode

  document.documentElement.classList.remove('light', 'dark')
  document.documentElement.classList.add(resolved)

  if (mode === 'auto') {
    document.documentElement.removeAttribute('data-theme')
  } else {
    document.documentElement.setAttribute('data-theme', mode)
  }

  document.documentElement.style.colorScheme = resolved
}

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>('auto')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const initialMode = getInitialMode()
    setMode(initialMode)
    applyThemeMode(initialMode)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mode !== 'auto') {
      return
    }

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyThemeMode('auto')

    media.addEventListener('change', onChange)
    return () => {
      media.removeEventListener('change', onChange)
    }
  }, [mode])

  const selectMode = (next: ThemeMode) => {
    setMode(next)
    applyThemeMode(next)
    window.localStorage.setItem('theme', next)
  }

  // Render the rail only once the saved mode is known, so it mounts already
  // positioned and never animates from the default 'auto' position on refresh.
  if (!mounted) {
    return <div className="size-8 shrink-0" aria-hidden />
  }

  return <ThemePickerRail mode={mode} onSelect={selectMode} />
}
