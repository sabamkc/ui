/**
 * Builds the aria-describedby value for an input: the ids of its hint and error
 * elements, in that order. Returns undefined when there is neither.
 */
export function describedBy(inputId: string, hint?: string, error?: string): string | undefined {
  const ids: string[] = []
  if (hint) ids.push(`${inputId}-hint`)
  if (error) ids.push(`${inputId}-error`)
  return ids.length > 0 ? ids.join(' ') : undefined
}
