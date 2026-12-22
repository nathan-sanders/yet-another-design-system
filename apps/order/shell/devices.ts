/** The phones on offer, by the size of screen a web page gets, in CSS pixels. */
export interface Device {
  id: string
  name: string
  width: number
  height: number
  /** The screen's corners. */
  radius: number
  camera: 'island' | 'hole' | 'none'
}

export const devices: Device[] = [
  { id: 'iphone-17', name: 'iPhone 17', width: 402, height: 874, radius: 56, camera: 'island' },
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    width: 440,
    height: 956,
    radius: 56,
    camera: 'island',
  },
  { id: 'iphone-se', name: 'iPhone SE', width: 375, height: 667, radius: 4, camera: 'none' },
  { id: 'pixel-10', name: 'Pixel 10', width: 412, height: 923, radius: 44, camera: 'hole' },
  { id: 'galaxy-s25', name: 'Galaxy S25', width: 360, height: 780, radius: 36, camera: 'hole' },
]

/** Bezel on every side, and above and below the screen on a phone with a Home button. */
export const BEZEL = 12
export const CHIN = 72

export const bezelOf = (device: Device) => (device.camera === 'none' ? CHIN : BEZEL)

/**
 * One scale for all of them, set by the tallest, so a bigger phone looks
 * bigger. Never above life size.
 */
export function stageScale(windowHeight: number, margin = 48): number {
  const tallest = Math.max(...devices.map((d) => d.height + 2 * bezelOf(d)))
  return Math.min(1, Math.max(0.5, (windowHeight - margin) / tallest))
}
