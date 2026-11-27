// Stock photograph: Tima Miroshnichenko, Pexels 6169670.
// https://www.pexels.com/photo/delivery-man-carrying-boxes-6169670/
// A second photograph is used only if the primary download fails.
export const dynamic = 'force-static'

const sources = [
  'https://images.pexels.com/photos/6169670/pexels-photo-6169670.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.pexels.com/photos/5025669/pexels-photo-5025669.jpeg?auto=compress&cs=tinysrgb&w=900',
]

export async function GET() {
  for (const url of sources) {
    try {
      const response = await fetch(url, { cache: 'force-cache', signal: AbortSignal.timeout(7000) })
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/jpeg')) continue
      const bytes = await response.arrayBuffer()
      const signature = new Uint8Array(bytes)
      if (bytes.byteLength < 1000 || bytes.byteLength > 3000000 || signature[0] !== 255 || signature[1] !== 216) continue
      return new Response(bytes, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' } })
    } catch { /* try the next licensed image */ }
  }
  // An honest, local visual fallback rather than a broken image.
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="675" viewBox="0 0 900 675"><rect width="900" height="675" fill="#152726"/><rect x="95" y="235" width="480" height="245" rx="18" fill="#b9c8c8"/><path d="M575 300h100l110 110v70H575z" fill="#829f99"/><path d="M620 320h46l75 80H620z" fill="#203634"/><circle cx="220" cy="480" r="52" fill="#0b1414"/><circle cx="680" cy="480" r="52" fill="#0b1414"/><circle cx="220" cy="480" r="24" fill="#9eb1aa"/><circle cx="680" cy="480" r="24" fill="#9eb1aa"/><rect x="138" y="155" width="145" height="125" rx="8" fill="#bd925c"/><rect x="300" y="185" width="140" height="95" rx="8" fill="#d2a369"/><path d="M211 155v125M370 185v95" stroke="#f2d4a0" stroke-width="8"/><text x="450" y="590" text-anchor="middle" fill="#f4f7f5" font-size="38" font-family="sans-serif">Portes y mudanzas</text></svg>'
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=3600' } })
}
