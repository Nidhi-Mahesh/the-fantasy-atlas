/* ============================================================
   FANTASY ATLAS — ANSWER VALIDATOR
   Implements the normalisation rules from blueprint §11
   ============================================================ */

import type { MapDef } from '../data/schema';

/**
 * Normalises a submitted answer for comparison.
 * Steps per blueprint §11:
 * 1. Convert to lowercase
 * 2. Trim whitespace
 * 3. Normalise apostrophes / curly quotes
 * 4. Remove harmless punctuation (keep alphanumerics and spaces)
 * 5. Collapse multiple spaces
 */
export function normaliseAnswer(input: string): string {
  return input
    .toLowerCase()
    .trim()
    // Normalise curly/fancy apostrophes and quotes
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    // Remove punctuation that doesn't affect meaning (keep hyphens between words)
    .replace(/[.,!?;:()[\]{}"]/g, '')
    // Collapse repeated spaces
    .replace(/\s+/g, ' ')
    .trim();
}

export type ValidationResult =
  | { correct: true }
  | { correct: false; tooVague: boolean };

/**
 * Validates a player's submitted answer against a map's accepted aliases.
 * Returns whether the answer is correct, or if it's correct but too vague
 * (a future enhancement — currently returns false with tooVague: false).
 */
export function validateAnswer(
  input: string,
  map: MapDef
): ValidationResult {
  if (!input || !input.trim()) {
    return { correct: false, tooVague: false };
  }

  const normalised = normaliseAnswer(input);

  // Check exact match against all accepted aliases (also normalised)
  for (const alias of map.acceptedAnswers) {
    if (normalised === normaliseAnswer(alias)) {
      return { correct: true };
    }
  }

  return { correct: false, tooVague: false };
}

/**
 * Returns the feedback message for the answer result.
 * Per blueprint §11 and §7.
 */
export function getAnswerFeedback(result: ValidationResult): {
  message: string;
  variant: 'success' | 'incorrect';
} {
  if (result.correct) {
    return {
      message: 'The archive remembers. This world has been restored.',
      variant: 'success',
    };
  }
  return {
    message: 'That name does not match this realm. You can guess again anytime, or explore clues if you wish.',
    variant: 'incorrect',
  };
}
