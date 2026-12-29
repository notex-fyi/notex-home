import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export const alt = 'notex — quiet infrastructure for unfinished things'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const dots = Array.from({ length: 220 }, (_, i) => {
  const col = i % 44
  const row = Math.floor(i / 44)
  const x = col * 28 + (row % 2) * 14
  const y = 430 + row * 34 + Math.sin(col * 0.45 + row) * 22
  const hue = ['#2fc79d', '#ffb41c', '#f2542d'][(col + row * 2) % 3]
  return { x, y, hue, r: 3 + (row % 2) }
})

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#03211c',
          padding: 72,
          position: 'relative',
          color: '#f1f6ef',
          fontFamily: 'sans-serif',
        }}
      >
        {dots.map((d, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: d.x,
              top: d.y,
              width: d.r * 2,
              height: d.r * 2,
              borderRadius: '50%',
              background: d.hue,
              opacity: 0.55,
              display: 'flex',
            }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            right: 120,
            top: 90,
            width: 260,
            height: 260,
            borderRadius: '50%',
            background: 'linear-gradient(180deg, #ffb41c 0%, #f2542d 100%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 40,
            top: 175,
            width: 420,
            height: 90,
            borderRadius: '50%',
            border: '4px solid #2fc79d',
            transform: 'rotate(-14deg)',
            display: 'flex',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', fontSize: 40, fontWeight: 800 }}>
          not<span style={{ color: '#f2542d' }}>·</span>ex
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>
            Where unfinished
          </div>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3 }}>
            things&nbsp;<span style={{ color: '#ffb41c' }}>live.</span>
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, color: '#8fb4a8' }}>
            One sign-in. Scoped access. Nothing listed in public.
          </div>
          <div style={{ display: 'flex', marginTop: 36, height: 8, width: 360 }}>
            <div style={{ flex: 1, background: '#2fc79d', display: 'flex' }} />
            <div style={{ flex: 1, background: '#ffb41c', display: 'flex' }} />
            <div style={{ flex: 1, background: '#f2542d', display: 'flex' }} />
          </div>
        </div>
      </div>
    ),
    size,
  )
}
