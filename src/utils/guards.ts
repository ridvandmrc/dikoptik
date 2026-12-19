export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isOneOf<T extends string>(options: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && (options as readonly string[]).includes(value)
}

export function isString(value: unknown): value is string {
  return typeof value === 'string'
}

export function isOneOfNumbers<T extends number>(options: readonly T[], value: unknown): value is T {
  return typeof value === 'number' && (options as readonly number[]).includes(value)
}
