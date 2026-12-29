// Renders the notex mark for next/og ImageResponse (Satori subset of CSS).
export function BrandMark({ size, padded = false }: { size: number; padded?: boolean }) {
  const inner = padded ? size * 0.62 : size * 0.78
  const sun = inner * 0.56
  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#03211c',
        borderRadius: padded ? 0 : size * 0.22,
        position: 'relative',
      }}
    >
      <div
        style={{
          width: sun,
          height: sun,
          borderRadius: '50%',
          background: 'linear-gradient(180deg, #ffb41c 0%, #f2542d 100%)',
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: inner,
          height: inner * 0.34,
          left: (size - inner) / 2,
          top: (size - inner * 0.34) / 2,
          borderRadius: '50%',
          border: `${Math.max(2, size * 0.035)}px solid #2fc79d`,
          transform: 'rotate(-14deg)',
          display: 'flex',
        }}
      />
    </div>
  )
}
