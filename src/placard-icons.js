// One icon for each placard, on a 100 x 100 square, drawn on the page and on the downloaded image.
// Each part is [colour, path, line width]. Without a line width the path is filled.
// Colours: main (the text), accent (the highlighted words), back (the board).
const dot = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const person = (x, y, s) => `${dot(x, y, 11 * s)}M${x - 20 * s} ${y + 50 * s}V${y + 32 * s}C${x - 20 * s} ${y + 21 * s} ${x - 12 * s} ${y + 15 * s} ${x} ${y + 15 * s}S${x + 20 * s} ${y + 21 * s} ${x + 20 * s} ${y + 32 * s}V${y + 50 * s}Z`

export const ICONS = {
  'ai-for-humans': [
    ['main', 'M31 95V81C18 71 13 57 15 42C18 20 36 7 55 8C75 9 88 24 86 44L85 49L93 63C94 66 92 67 89 67L86 68V76C86 82 82 85 76 85L67 84V95', 4],
    ['accent', 'M33 36H45L53 28H62M31 50H50L58 43H68M44 66V58H60', 3.5],
    ['accent', [[62, 28], [68, 43], [60, 58], [33, 36], [31, 50], [44, 66]].map(([x, y]) => dot(x, y, 4)).join('')],
  ],
  'my-child': [
    ['main', `${dot(34, 17, 12)}M14 94V52C14 39 21 33 33 33C44 33 50 38 56 47L69 61C73 66 67 72 62 68L48 55V94H36V68H31V94Z`],
    ['main', `${dot(77, 50, 9.5)}M63 94V74C63 66 68 62 77 62S91 66 91 74V94H81V80H75V94Z`],
    ['accent', 'M69 33L58 22C53 16 57 9 63 10C66 10 69 13 69 16C69 13 72 10 75 10C81 9 85 16 80 22Z'],
  ],
  'my-job': [
    ['main', 'M34 30V21C34 17 36 15 40 15H60C64 15 66 17 66 21V30', 6],
    ['main', 'M13 30H87C91 30 94 33 94 37V52C82 58 68 61 58 62V56H42V62C32 61 18 58 6 52V37C6 33 9 30 13 30ZM6 58C18 64 31 67 42 68V73H58V68C69 67 82 64 94 58V83C94 87 91 90 87 90H13C9 90 6 87 6 83Z'],
  ],
  'stop-deepfakes': [
    ['main', dot(50, 50, 46), 5],
    ['main', 'M50 14C37 14 32 26 32 38C25 44 21 53 20 66H80C79 53 75 44 68 38C68 26 63 14 50 14Z'],
    ['back', 'M50 24C42 24 39 32 40 39C42 45 46 48 50 48S58 45 60 39C61 32 58 24 50 24Z'],
    ['main', 'M29 54H71V80H29Z'],
    ['back', 'M29 54H71V80H29Z', 3.5],
    ['back', dot(50, 67, 3.5)],
  ],
  'know-when-ai-decides': [
    ['main', 'M50 12V84M18 26C32 20 40 26 50 26S68 20 82 26M19 27L7 58M19 27L31 58M81 27L69 58M81 27L93 58', 4],
    ['main', `${dot(50, 12, 6)}M4 58H34C33 67 27 72 19 72S5 67 4 58ZM66 58H96C95 67 89 72 81 72S67 67 66 58ZM36 82H64V87H72V93H28V87H36Z`],
  ],
  'human-before-machine': [
    ['accent', 'M62 26H90V58H62ZM69 26V16M83 26V16M69 58V68M83 58V68M90 35H99M90 49H99', 4.5],
    ['back', person(36, 26, 1.3), 7],
    ['main', person(36, 26, 1.3)],
  ],
  'ai-for-everyone': [
    ['main', person(19, 38, 0.85)],
    ['main', person(81, 38, 0.85)],
    ['back', person(50, 26, 1.25), 7],
    ['accent', person(50, 26, 1.25)],
  ],
  'my-data': [
    ['main', 'M28 46V32C28 18 37 9 50 9S72 18 72 32V46', 8],
    ['main', 'M22 44H78C82 44 85 47 85 51V85C85 89 82 92 78 92H22C18 92 15 89 15 85V51C15 47 18 44 22 44Z'],
    ['back', dot(50, 63, 7)],
    ['back', 'M47 64H53L56 80H44Z'],
  ],
  truth: [
    ['main', dot(42, 42, 31), 7],
    ['main', 'M66 66L90 90', 12],
    ['accent', 'M27 43L38 54L58 31', 7],
  ],
  'humanity-pact': [
    ['main', 'M20 8H60L78 26V92H20Z', 5],
    ['main', 'M59 9V27H77M32 40H66M32 52H66', 4.5],
    ['accent', 'M31 76C36 62 42 64 40 74C39 82 46 78 49 71C51 67 55 69 54 74C53 79 60 77 66 72', 4.5],
  ],
}

// Board, words, highlighted words and board edge for each tone. Two board colours make a gradient.
export const TONES = {
  blue: { back: ['#1b34e0', '#0b1136'], main: '#ffffff', accent: '#86a8ff' },
  white: { back: ['#ffffff'], main: '#0b1136', accent: '#d5142a' },
  paper: { back: ['#ffffff'], main: '#0b1136', accent: '#1b34e0' },
  sky: { back: ['#c7d8ff'], main: '#0b1136', accent: '#1b34e0' },
  red: { back: ['#d5142a'], main: '#ffffff', accent: '#ffe600' },
}
// The brush stroke in the lower right corner of each board, on a 100 x 100 square.
export const STROKE = 'M22 100C44 88 68 80 100 79V84C74 85 52 91 36 100Z'
