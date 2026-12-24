// Every page's content lives here. Edit this file to change the words —
// nothing else in the app needs to change.

export const COVER = {
  title: ['A to Z', 'of why I love you'],
  subtitle: '(and our little Jo)',
  openLabel: 'Open Booklet',
  footer: ['A handmade little book,', 'made with love'],
}

export const LETTERS = [
  ['A', 'August 26, 2026', 'The day our world changed forever when Jo arrived.'],
  ['B', 'Baby boy', 'Watching you step into motherhood with so much grace.'],
  ['C', 'Courage', 'How bravely you brought our son into this world.'],
  ['D', 'Daydreaming', 'Planning little adventures and quiet futures for the three of us.'],
  ['E', 'Energy', 'The spark and liveliness you bring into even the most ordinary day.'],
  ['F', 'Family', 'How you turned “you and me” into the three of us.'],
  ['G', 'Gentleness', 'The soft, kind way you hold and care for Jo.'],
  ['H', 'Hugs', 'My favorite place to hide from a long day.'],
  ['I', 'Inside jokes', 'All the tiny things only the two of us understand.'],
  ['J', 'Jo (Joshith Reddy)', 'The greatest gift we could ever share.'],
  ['K', 'Kindness', 'Your heart is honestly the best part about you.'],
  ['L', 'Laughter', 'My favorite sound in the entire world.'],
  ['M', 'Motherhood', 'Seeing you care for me and Jo makes me love you even more.'],
  ['N', 'New chapters', 'Every sleepless night and tiny milestone feels right with you.'],
  ['O', 'Optimism', 'The way you always manage to find a bright side.'],
  ['P', 'Patience', 'For putting up with me on my stubborn days—and soothing every midnight cry.'],
  ['Q', 'Quiet comfort', 'How we don’t even need to talk to enjoy being together.'],
  ['R', 'Respect', 'Not just loving you, but truly admiring the mom and partner you are.'],
  ['S', 'Smile', 'The one thing that instantly fixes my mood (and now Jo’s too).'],
  ['T', 'Trust', 'Knowing I can be completely myself with you.'],
  ['U', 'Understanding', 'How you listen to what I say—and what I don’t.'],
  ['V', 'Voice', 'Hearing your voice is still the best part of my day.'],
  ['W', 'Warmth', 'You make our home feel lighter just by being in it.'],
  ['X', 'X-factor', 'That magic spark you have that I can’t even explain.'],
  ['Y', 'You', 'Simply everything about you.'],
  ['Z', 'Zero doubts', 'Choosing you—and building this life with you and Jo—is the easiest decision I’ll ever make.'],
].map(([letter, heading, message]) => ({ letter, heading, message }))

// index 0 = cover, 1..LETTERS.length = letter pages, last = closing dedication
export const TOTAL = LETTERS.length + 2
export const CLOSING_INDEX = TOTAL - 1

export const CLOSING = {
  script: 'With all my heart',
  note:
    'Twenty-six letters were never quite enough — there isn’t a letter for everything you are to me, or to our little Jo. Thank you for every quiet day since, and all the ones still ahead.',
  signature: '— Uday',
}
