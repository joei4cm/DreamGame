// Decode the same embedded meshes without constructing an array of millions
// of one-character strings. Older browsers use a fixed-length copy.
export function decodeBytes(value) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(value)
  const raw = atob(value),
    bytes = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
  return bytes
}
