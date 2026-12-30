import { ImageResponse } from 'next/og'

export const alt = 'Emmanuel Dorcas Temitope | Full-Stack Developer & UI/UX Designer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#0b0b0b',
          color: '#F0F0F0',
        }}
      >
        <div style={{ fontSize: 28, color: '#888', letterSpacing: 4, textTransform: 'uppercase' }}>
          Kaduna, Nigeria
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 24, lineHeight: 1.05 }}>
          Emmanuel Dorcas Temitope
        </div>
        <div style={{ fontSize: 40, marginTop: 28, color: '#FA7055' }}>
          Full-Stack Developer & UI/UX Designer
        </div>
      </div>
    ),
    size,
  )
}
