import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react'

import { cn, Heading, Radio, Select, Text } from 'yet-another-design-system'

import { useDocumentTheme } from '../../shared/theme'
import { BEZEL, bezelOf, devices, stageScale, type Device } from './devices'
import type { HostMessage } from './host'

/** Room to draw the widest phone. A real phone on its side is wide too, but not tall. */
const wide = window.matchMedia('(min-width: 560px) and (min-height: 500px)')

function subscribe(onChange: () => void) {
  wide.addEventListener('change', onChange)
  return () => wide.removeEventListener('change', onChange)
}

/** The app itself on a phone; on anything bigger, the app in a phone you can pick. */
export function DeviceStage({ children }: { children: ReactNode }) {
  const isWide = useSyncExternalStore(subscribe, () => wide.matches)
  return isWide ? <Stage /> : children
}

/** The phone is part of the address (`?device=pixel-10`), and the first one needs none. */
function deviceFromUrl(): Device {
  const id = new URLSearchParams(window.location.search).get('device')
  return devices.find((d) => d.id === id) ?? devices[0]!
}

const windowSize = () => ({ width: window.innerWidth, height: window.innerHeight })

function Stage() {
  useDocumentTheme({ storageKey: 'yet-order-theme' })
  const frame = useRef<HTMLIFrameElement>(null)
  const [device, setDevice] = useState(deviceFromUrl)
  // Set once: from then on the app inside moves itself.
  const [src] = useState(() => `?framed${window.location.hash}`)
  const [size, setSize] = useState(windowSize)

  useEffect(() => {
    const onResize = () => setSize(windowSize())
    const onMessage = (event: MessageEvent<HostMessage>) => {
      if (event.source !== frame.current?.contentWindow) return
      if (event.data?.source !== 'yet-order') return
      const { hash, title } = event.data
      if (title) document.title = title
      // Replaced, not pushed: the app's own steps are already in the browser's history.
      if (hash) window.history.replaceState(null, '', hash)
    }
    // Somebody edited the address by hand.
    const onHashChange = () => {
      const inner = frame.current?.contentWindow
      if (inner) inner.location.hash = window.location.hash
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('message', onMessage)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('message', onMessage)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const pick = (id: string) => {
    setDevice(devices.find((d) => d.id === id)!)
    const url = new URL(window.location.href)
    if (id === devices[0]!.id) url.searchParams.delete('device')
    else url.searchParams.set('device', id)
    window.history.replaceState(null, '', url)
  }

  // Under 768 the picker is a row above the phone, which takes 48px from it.
  const scale = stageScale(size.height, size.width < 768 ? 96 : 48)
  const percent = Math.round(scale * 100)
  const top = bezelOf(device)

  return (
    <div className="flex min-h-dvh items-center justify-center gap-12 bg-surface-canvas px-6 py-6 max-md:flex-col max-md:gap-4 font-sans text-base text-content-primary">
      <header className="flex shrink-0 gap-4 max-md:items-center md:w-56 md:flex-col">
        <div>
          <Heading level={1} size="2xl" weight="bold" className="max-md:sr-only">
            Yet Order
          </Heading>
          <Text color="subtle" className="max-md:hidden">
            Pick a phone to try it on.
          </Text>
        </div>
        <Select
          aria-label="Device"
          hug
          items={devices.map((d) => ({
            value: d.id,
            label: `${d.name} · ${d.width} × ${d.height}`,
          }))}
          value={device.id}
          onValueChange={(id) => pick(String(id))}
          className="md:hidden"
        >
          <Select.Group>
            {devices.map((d) => (
              <Select.Item key={d.id} value={d.id}>
                {`${d.name} · ${d.width} × ${d.height}`}
              </Select.Item>
            ))}
          </Select.Group>
        </Select>
        <Radio.Group
          aria-label="Device"
          value={device.id}
          onValueChange={pick}
          className="max-md:hidden"
        >
          {devices.map((d) => (
            <Radio
              key={d.id}
              value={d.id}
              label={d.name}
              description={`${d.width} × ${d.height}`}
              inContainer
            />
          ))}
        </Radio.Group>
        {percent < 100 ? (
          <Text size="sm" color="subtle">
            Shown at {percent}% to fit your window.
          </Text>
        ) : null}
      </header>

      {/* The scaled size, since a transform does not change the room a box takes. */}
      <main
        className="relative h-[calc(var(--phone-h)*var(--phone-scale))] w-[calc(var(--phone-w)*var(--phone-scale))] shrink-0"
        style={
          {
            '--phone-w': `${device.width + 2 * BEZEL}px`,
            '--phone-h': `${device.height + 2 * top}px`,
            '--phone-scale': scale,
            '--screen-w': `${device.width}px`,
            '--screen-h': `${device.height}px`,
            '--screen-top': `${top}px`,
            '--screen-left': `${BEZEL}px`,
            '--screen-radius': `${device.radius}px`,
            '--phone-radius': `${device.camera === 'none' ? 52 : device.radius + BEZEL}px`,
          } as CSSProperties
        }
      >
        <div className="absolute top-0 left-0 h-(--phone-h) w-(--phone-w) origin-top-left scale-(--phone-scale)">
          {/* `dark` keeps the body and camera dark in both themes; the screen is not inside it. */}
          <div
            aria-hidden
            className="dark absolute inset-0 rounded-(--phone-radius) border border-surface-border-emphasized bg-surface-background-primary shadow-high"
          >
            {device.camera === 'none' ? (
              <span className="absolute bottom-3 left-1/2 size-12 -translate-x-1/2 rounded-full border-2 border-surface-border" />
            ) : null}
          </div>
          <iframe
            ref={frame}
            src={src}
            title={`Yet Order on ${device.name}`}
            className="absolute top-(--screen-top) left-(--screen-left) h-(--screen-h) w-(--screen-w) rounded-(--screen-radius) bg-surface-canvas"
          />
          {device.camera === 'none' ? null : (
            <span
              aria-hidden
              className={cn(
                'dark pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-surface-background-primary',
                device.camera === 'island' ? 'top-5.5 h-7 w-26' : 'top-7 size-5',
              )}
            />
          )}
        </div>
      </main>
    </div>
  )
}
