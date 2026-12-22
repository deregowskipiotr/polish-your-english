export interface TextSegment {
  text: string
  matched: boolean
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function normalizeUniquePhrases(phrases: ReadonlyArray<string>): string[] {
  const seen = new Set<string>()
  const unique: string[] = []

  for (const raw of phrases) {
    const trimmed = raw.trim()
    if (!trimmed) continue
    const key = trimmed.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(trimmed)
  }

  // Prefer longest matches first when phrases overlap
  return unique.sort((a, b) => b.length - a.length)
}

export function matchPinnedPhrases(
  text: string,
  pinnedPhrases: ReadonlyArray<string>,
): TextSegment[] {
  if (!text) {
    return []
  }

  const phrases = normalizeUniquePhrases(pinnedPhrases)
  if (phrases.length === 0) {
    return [{ text, matched: false }]
  }

  const pattern = new RegExp(phrases.map(escapeRegExp).join('|'), 'gi')
  const segments: TextSegment[] = []
  let cursor = 0

  for (const match of text.matchAll(pattern)) {
    const matchIndex = match.index ?? 0
    const matchedText = match[0]
    if (!matchedText) continue

    if (matchIndex > cursor) {
      segments.push({
        text: text.slice(cursor, matchIndex),
        matched: false,
      })
    }

    segments.push({
      text: matchedText,
      matched: true,
    })

    cursor = matchIndex + matchedText.length
  }

  if (cursor < text.length) {
    segments.push({
      text: text.slice(cursor),
      matched: false,
    })
  }

  return segments
}

export function getMatchedPinnedPhrases(
  text: string,
  pinnedPhrases: ReadonlyArray<string>,
): string[] {
  const lowerText = text.toLowerCase()
  return pinnedPhrases.filter((phrase) => {
    const trimmed = phrase.trim()
    return trimmed.length > 0 && lowerText.includes(trimmed.toLowerCase())
  })
}
