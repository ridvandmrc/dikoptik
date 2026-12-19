// DEMO ONLY: this hashes passwords in the browser so plaintext is never stored.
// It is not a substitute for server-side authentication.
const ITERATIONS = 150_000
const SALT_BYTES = 16
const HASH_BITS = 256

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export function createSalt(): string {
  return toHex(crypto.getRandomValues(new Uint8Array(SALT_BYTES)))
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: ITERATIONS },
    key,
    HASH_BITS,
  )
  return toHex(new Uint8Array(bits))
}
