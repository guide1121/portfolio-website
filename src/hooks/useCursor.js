import { useState, useCallback } from 'react'

export function useCursor() {
  const [cursorState, setCursorState] = useState('default')

  const onMouseOver = useCallback((e) => {
    const el = e.target.closest('[data-cursor]')
    setCursorState(el ? el.dataset.cursor : 'default')
  }, [])

  return { cursorState, onMouseOver }
}
