import test from 'node:test';
import assert from 'node:assert/strict';

// Core normalisation function matching src/lib/answerValidator.ts
function normaliseAnswer(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[.,!?;:()[\]{}"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function validateAnswer(input, acceptedAnswers) {
  if (!input || !input.trim()) {
    return { correct: false };
  }
  const normalised = normaliseAnswer(input);
  for (const alias of acceptedAnswers) {
    if (normalised === normaliseAnswer(alias)) {
      return { correct: true };
    }
  }
  return { correct: false };
}

test('Answer Normalisation: trims whitespace and lowercases', () => {
  assert.equal(normaliseAnswer('  Middle Earth  '), 'middle earth');
  assert.equal(normaliseAnswer('THE WITCHER'), 'the witcher');
});

test('Answer Normalisation: handles smart and curly quotes', () => {
  assert.equal(normaliseAnswer('Tolkien’s Middle-Earth'), "tolkien's middle-earth");
  assert.equal(normaliseAnswer('“Harry Potter”'), 'harry potter');
});

test('Answer Normalisation: strips punctuation without affecting words', () => {
  assert.equal(normaliseAnswer('A Song of Ice and Fire!'), 'a song of ice and fire');
  assert.equal(normaliseAnswer('Elden Ring [Game]'), 'elden ring game');
});

test('Validation: matches canonical answers and aliases for all 6 codices', () => {
  // Codex I: A Song of Ice and Fire
  const map01Accepted = ['game of thrones', 'got', 'westeros', 'a song of ice and fire', 'asoiaf'];
  assert.equal(validateAnswer('Game of Thrones', map01Accepted).correct, true);
  assert.equal(validateAnswer('westeros', map01Accepted).correct, true);
  assert.equal(validateAnswer('A Song of Ice & Fire', map01Accepted).correct, false); // requires correct syntax or known alias

  // Codex II: Middle-Earth
  const map02Accepted = ['the lord of the rings', 'lotr', 'lord of the rings', 'middle-earth', 'middle earth', 'the hobbit'];
  assert.equal(validateAnswer('LOTR', map02Accepted).correct, true);
  assert.equal(validateAnswer('Middle Earth', map02Accepted).correct, true);

  // Codex III: Panem
  const map03Accepted = ['the hunger games', 'hunger games', 'panem', 'mockingjay'];
  assert.equal(validateAnswer('Panem', map03Accepted).correct, true);
  assert.equal(validateAnswer('The Hunger Games', map03Accepted).correct, true);

  // Codex IV: The Witcher
  const map04Accepted = ['the witcher', 'witcher', 'the continent', 'witcher 3'];
  assert.equal(validateAnswer('witcher', map04Accepted).correct, true);
  assert.equal(validateAnswer('The Continent', map04Accepted).correct, true);

  // Codex V: Harry Potter
  const map05Accepted = ['harry potter', 'wizarding world', 'hogwarts', 'hp'];
  assert.equal(validateAnswer('Hogwarts', map05Accepted).correct, true);
  assert.equal(validateAnswer('Wizarding World', map05Accepted).correct, true);

  // Codex VI: Elden Ring
  const map06Accepted = ['elden ring', 'the lands between', 'lands between', 'er'];
  assert.equal(validateAnswer('The Lands Between', map06Accepted).correct, true);
  assert.equal(validateAnswer('Elden Ring', map06Accepted).correct, true);
});

test('Validation: rejects empty or incorrect answers cleanly', () => {
  const map01Accepted = ['game of thrones', 'westeros'];
  assert.equal(validateAnswer('', map01Accepted).correct, false);
  assert.equal(validateAnswer('   ', map01Accepted).correct, false);
  assert.equal(validateAnswer('Narnia', map01Accepted).correct, false);
});
