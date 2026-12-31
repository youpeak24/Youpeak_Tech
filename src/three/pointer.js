/** Pointer position across the whole window, from -1 to 1 on each axis. Shared by every scene. */
export const pointer = { x: 0, y: 0 }
if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = 1 - (e.clientY / window.innerHeight) * 2
  }, { passive: true })
}
