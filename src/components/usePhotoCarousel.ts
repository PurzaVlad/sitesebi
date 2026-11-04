'use client'

import { useState } from 'react'

export function usePhotoCarousel(count: number) {
  const [selection, setSelection] = useState({
    index: 0,
    visibleIndex: 0,
    ready: new Set<number>(),
  })
  const { index, visibleIndex } = selection
  const positions = photoPositions(index, visibleIndex, count)

  function select(getIndex: (current: number) => number) {
    setSelection((current) => {
      const index = getIndex(current.index)
      const visibleIndex = current.ready.has(index) ? index : current.visibleIndex
      const ready = new Set(photoPositions(index, visibleIndex, count).filter((position) => current.ready.has(position)))
      return { index, visibleIndex, ready }
    })
  }

  function markReady(position: number) {
    setSelection((current) => {
      if (current.ready.has(position)) return current
      // Keep the previous image visible until the requested image has decoded.
      const visibleIndex = current.index === position ? position : current.visibleIndex
      const ready = new Set(photoPositions(current.index, visibleIndex, count).filter((item) => item === position || current.ready.has(item)))
      return { ...current, visibleIndex, ready }
    })
  }

  return {
    index,
    visibleIndex,
    positions,
    markReady,
    goTo: (position: number) => select(() => position),
    step: (delta: number) => select((current) => (current + delta + count) % count),
  }
}

function photoPositions(index: number, visibleIndex: number, count: number) {
  if (!count) return []
  return [...new Set([index, (index + 1) % count, (index + count - 1) % count, visibleIndex])]
}
