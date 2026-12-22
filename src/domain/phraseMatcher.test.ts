import { describe, expect, it } from 'vitest'
import { getMatchedPinnedPhrases, matchPinnedPhrases } from './phraseMatcher'

describe('phraseMatcher', () => {
  it('matches exact substrings case-insensitively without breaking on punctuation', () => {
    const text =
      'MY MAIN CONCERN IS THAT scope creeps. We can revisit this once we ship, or hold off on extras.'
    const pinned = [
      'my main concern is that',
      'revisit this once we ship',
      'I would hold off on',
    ]

    const segments = matchPinnedPhrases(text, pinned)
    const matchedTexts = segments
      .filter((segment) => segment.matched)
      .map((segment) => segment.text)

    expect(matchedTexts).toEqual([
      'MY MAIN CONCERN IS THAT',
      'revisit this once we ship',
    ])
    expect(segments.map((segment) => segment.text).join('')).toBe(text)
    expect(getMatchedPinnedPhrases(text, pinned)).toEqual([
      'my main concern is that',
      'revisit this once we ship',
    ])
  })

  it('escapes regex metacharacters and punctuation safely inside phrases', () => {
    const text = 'Wait — is that the best-case scenario (really)? Yes!'
    const segments = matchPinnedPhrases(text, ['best-case scenario (really)?'])

    expect(segments).toEqual([
      { text: 'Wait — is that the ', matched: false },
      { text: 'best-case scenario (really)?', matched: true },
      { text: ' Yes!', matched: false },
    ])
  })

  it('prefers the longest matching phrase and handles empty inputs', () => {
    expect(matchPinnedPhrases('', ['hello'])).toEqual([])
    expect(matchPinnedPhrases('Keep the scope tight.', [])).toEqual([
      { text: 'Keep the scope tight.', matched: false },
    ])

    const segments = matchPinnedPhrases('To keep the scope tight.', [
      'scope tight',
      'keep the scope tight',
    ])
    expect(segments).toEqual([
      { text: 'To ', matched: false },
      { text: 'keep the scope tight', matched: true },
      { text: '.', matched: false },
    ])
  })
})
