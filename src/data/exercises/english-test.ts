import type { Topic } from '../../lib/types'
import { scene, SKIN, bodyPic, monsterPic, weatherPic } from '../../lib/pictures'

// ----------------------------------------------------------------------------
// ENGLISH - Lernpfad fuer den Englisch-Test (Buchseiten 4-14).
// Pro Station: erst zuordnen/lesen, dann selbst schreiben (Rechtschreibung!).
// Eigene IDs ("etest-..."), damit der Fortschritt unabhaengig von den
// normalen Englisch-Missionen gezaehlt wird.
// ----------------------------------------------------------------------------

const PATH = 'Englisch-Test: Lernpfad'

const C = {
  red: '#e53935',
  blue: '#4a90e2',
  green: '#43a047',
  yellow: '#fdd835',
  orange: '#fb8c00',
  pink: '#ec407a',
  purple: '#8e44ad',
  white: '#ffffff',
  black: '#222222',
  grey: '#9e9e9e',
  brown: '#8d6e63'
}

// Punkte-Bild wie im Buch (Fuenfer-Gruppen)
function dots(n: number): string {
  const full = '●●●●●'
  const parts: string[] = []
  let rest = n
  while (rest > 0) {
    parts.push(full.slice(0, Math.min(5, rest)))
    rest -= 5
  }
  return parts.join(' ')
}

// Schreib-Hilfe: zeigt hinter dem Feld, wie viele Buchstaben das Wort hat.
function letters(word: string): string {
  return `{}  (${word.replace(/\s/g, '').length} Buchstaben)`
}

export const englishTestTopics: Topic[] = [
  // --------------------------------------------------------------------------
  // Station 1 - Buch S. 4: Numbers 1-12
  // --------------------------------------------------------------------------
  {
    id: 'etest-1',
    subject: 'english',
    path: PATH,
    index: 1,
    title: 'Numbers 1–12',
    subtitle: 'Buch S. 4 · one bis twelve',
    emoji: '🔢',
    exercises: [
      {
        id: 'etest-1-a',
        type: 'connect',
        instruction: 'Read and match: Zähle die Punkte und verbinde mit der Zahl!',
        left: [
          { id: 'l1', group: '7', label: dots(7) },
          { id: 'l2', group: '3', label: dots(3) },
          { id: 'l3', group: '11', label: dots(11) },
          { id: 'l4', group: '9', label: dots(9) },
          { id: 'l5', group: '12', label: dots(12) }
        ],
        right: [
          { id: 'r1', group: '7', label: '7' },
          { id: 'r2', group: '3', label: '3' },
          { id: 'r3', group: '11', label: '11' },
          { id: 'r4', group: '9', label: '9' },
          { id: 'r5', group: '12', label: '12' }
        ]
      },
      {
        id: 'etest-1-b',
        type: 'connect',
        instruction: 'Verbinde die Zahl mit dem englischen Wort!',
        left: [
          { id: 'l1', group: '1', label: '1' },
          { id: 'l2', group: '5', label: '5' },
          { id: 'l3', group: '2', label: '2' },
          { id: 'l4', group: '7', label: '7' },
          { id: 'l5', group: '3', label: '3' },
          { id: 'l6', group: '11', label: '11' }
        ],
        right: [
          { id: 'r1', group: '1', label: 'one' },
          { id: 'r2', group: '5', label: 'five' },
          { id: 'r3', group: '2', label: 'two' },
          { id: 'r4', group: '7', label: 'seven' },
          { id: 'r5', group: '3', label: 'three' },
          { id: 'r6', group: '11', label: 'eleven' }
        ]
      },
      {
        id: 'etest-1-c',
        type: 'connect',
        instruction: 'Runde 2: Zahl und englisches Wort verbinden!',
        left: [
          { id: 'l1', group: '4', label: '4' },
          { id: 'l2', group: '9', label: '9' },
          { id: 'l3', group: '12', label: '12' },
          { id: 'l4', group: '8', label: '8' },
          { id: 'l5', group: '10', label: '10' },
          { id: 'l6', group: '6', label: '6' }
        ],
        right: [
          { id: 'r1', group: '4', label: 'four' },
          { id: 'r2', group: '9', label: 'nine' },
          { id: 'r3', group: '12', label: 'twelve' },
          { id: 'r4', group: '8', label: 'eight' },
          { id: 'r5', group: '10', label: 'ten' },
          { id: 'r6', group: '6', label: 'six' }
        ]
      },
      {
        id: 'etest-1-d',
        type: 'choice',
        instruction: 'Lesen: Welche Zahl ist das?',
        questions: [
          { id: 'q1', text: 'eleven → {}', options: ['11', '7', '12'], answer: '11' },
          { id: 'q2', text: 'twelve → {}', options: ['2', '12', '10'], answer: '12' },
          { id: 'q3', text: 'eight → {}', options: ['8', '3', '11'], answer: '8' },
          { id: 'q4', text: 'nine → {}', options: ['5', '9', '1'], answer: '9' },
          { id: 'q5', text: 'three → {}', options: ['3', '12', '13'], answer: '3' },
          { id: 'q6', text: 'seven → {}', options: ['11', '6', '7'], answer: '7' }
        ]
      },
      {
        id: 'etest-1-e',
        type: 'fillText',
        instruction: 'Write: Schreibe die Zahl auf Englisch!',
        problems: [
          { id: 'p1', text: '1 → {}', answer: 'one' },
          { id: 'p2', text: '3 → {}', answer: 'three' },
          { id: 'p3', text: '5 → {}', answer: 'five' },
          { id: 'p4', text: '8 → {}', answer: 'eight' },
          { id: 'p5', text: '11 → {}', answer: 'eleven' },
          { id: 'p6', text: '12 → {}', answer: 'twelve' }
        ]
      },
      {
        id: 'etest-1-f',
        type: 'fillText',
        instruction: 'Profi – Write: Zähle die Punkte und schreibe das Wort!',
        problems: [
          { id: 'p1', text: `${dots(2)} → {}`, answer: 'two' },
          { id: 'p2', text: `${dots(4)} → {}`, answer: 'four' },
          { id: 'p3', text: `${dots(6)} → {}`, answer: 'six' },
          { id: 'p4', text: `${dots(7)} → {}`, answer: 'seven' },
          { id: 'p5', text: `${dots(9)} → {}`, answer: 'nine' },
          { id: 'p6', text: `${dots(10)} → {}`, answer: 'ten' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 2 - Buch S. 5: Colours (mit purple!)
  // --------------------------------------------------------------------------
  {
    id: 'etest-2',
    subject: 'english',
    path: PATH,
    index: 2,
    title: 'Colours',
    subtitle: 'Buch S. 5 · Farben + „The muffin is brown.“',
    emoji: '🎨',
    exercises: [
      {
        id: 'etest-2-a',
        type: 'connect',
        instruction: 'Verbinde die Farbe mit dem englischen Wort!',
        left: [
          { id: 'l1', group: 'blue', color: C.blue },
          { id: 'l2', group: 'yellow', color: C.yellow },
          { id: 'l3', group: 'green', color: C.green },
          { id: 'l4', group: 'red', color: C.red },
          { id: 'l5', group: 'black', color: C.black },
          { id: 'l6', group: 'orange', color: C.orange }
        ],
        right: [
          { id: 'r1', group: 'blue', label: 'blue' },
          { id: 'r2', group: 'yellow', label: 'yellow' },
          { id: 'r3', group: 'green', label: 'green' },
          { id: 'r4', group: 'red', label: 'red' },
          { id: 'r5', group: 'black', label: 'black' },
          { id: 'r6', group: 'orange', label: 'orange' }
        ]
      },
      {
        id: 'etest-2-b',
        type: 'connect',
        instruction: 'Runde 2: white, brown, pink, purple, grey',
        left: [
          { id: 'l1', group: 'white', color: C.white },
          { id: 'l2', group: 'brown', color: C.brown },
          { id: 'l3', group: 'pink', color: C.pink },
          { id: 'l4', group: 'purple', color: C.purple },
          { id: 'l5', group: 'grey', color: C.grey }
        ],
        right: [
          { id: 'r1', group: 'white', label: 'white' },
          { id: 'r2', group: 'brown', label: 'brown' },
          { id: 'r3', group: 'pink', label: 'pink' },
          { id: 'r4', group: 'purple', label: 'purple' },
          { id: 'r5', group: 'grey', label: 'grey' }
        ]
      },
      {
        id: 'etest-2-c',
        type: 'choice',
        instruction: 'Read and tick: Welches Wort passt zur Farbe?',
        questions: [
          { id: 'q1', text: '{}', swatch: C.blue, options: ['pink', 'blue', 'green'], answer: 'blue' },
          { id: 'q2', text: '{}', swatch: C.yellow, options: ['white', 'purple', 'yellow'], answer: 'yellow' },
          { id: 'q3', text: '{}', swatch: C.green, options: ['green', 'black', 'orange'], answer: 'green' },
          { id: 'q4', text: '{}', swatch: C.red, options: ['black', 'red', 'blue'], answer: 'red' },
          { id: 'q5', text: '{}', swatch: C.black, options: ['green', 'yellow', 'black'], answer: 'black' },
          { id: 'q6', text: '{}', swatch: C.orange, options: ['blue', 'grey', 'orange'], answer: 'orange' },
          { id: 'q7', text: '{}', swatch: C.purple, options: ['purple', 'pink', 'brown'], answer: 'purple' },
          { id: 'q8', text: '{}', swatch: C.grey, options: ['green', 'grey', 'white'], answer: 'grey' }
        ]
      },
      {
        id: 'etest-2-d',
        type: 'fillText',
        instruction: 'Write: Schreibe die Farbe – achte genau auf die Buchstaben!',
        problems: [
          { id: 'p1', text: '{}', swatch: C.green, answer: 'green' },
          { id: 'p2', text: '{}', swatch: C.brown, answer: 'brown' },
          { id: 'p3', text: '{}', swatch: C.grey, answer: ['grey', 'gray'] },
          { id: 'p4', text: '{}', swatch: C.purple, answer: 'purple' },
          { id: 'p5', text: '{}', swatch: C.white, answer: 'white' },
          { id: 'p6', text: '{}', swatch: C.yellow, answer: 'yellow' }
        ]
      },
      {
        id: 'etest-2-e',
        type: 'fillText',
        instruction: 'Write: Welche Farbe hat das Ding? Schreibe den Satz fertig!',
        problems: [
          { id: 'p1', text: '💻 The computer is {}.', swatch: C.grey, answer: ['grey', 'gray'] },
          { id: 'p2', text: '🧁 The muffin is {}.', swatch: C.brown, answer: 'brown' },
          { id: 'p3', text: '👻 The monster is {}.', swatch: C.white, answer: 'white' },
          { id: 'p4', text: '🍇 The grapes are {}.', swatch: C.purple, answer: 'purple' },
          { id: 'p5', text: '🐷 The pig is {}.', swatch: C.pink, answer: 'pink' },
          { id: 'p6', text: '🍊 The orange is {}.', swatch: C.orange, answer: 'orange' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 3 - Buch S. 6: Numbers 11-20 + Read and colour
  // --------------------------------------------------------------------------
  {
    id: 'etest-3',
    subject: 'english',
    path: PATH,
    index: 3,
    title: 'Numbers 11–20',
    subtitle: 'Buch S. 6 · eleven bis twenty',
    emoji: '🔟',
    exercises: [
      {
        id: 'etest-3-a',
        type: 'connect',
        instruction: 'Read and match: eleven bis fifteen',
        left: [
          { id: 'l1', group: '11', label: 'eleven' },
          { id: 'l2', group: '12', label: 'twelve' },
          { id: 'l3', group: '13', label: 'thirteen' },
          { id: 'l4', group: '14', label: 'fourteen' },
          { id: 'l5', group: '15', label: 'fifteen' }
        ],
        right: [
          { id: 'r1', group: '11', label: '11' },
          { id: 'r2', group: '12', label: '12' },
          { id: 'r3', group: '13', label: '13' },
          { id: 'r4', group: '14', label: '14' },
          { id: 'r5', group: '15', label: '15' }
        ]
      },
      {
        id: 'etest-3-b',
        type: 'connect',
        instruction: 'Read and match: sixteen bis twenty',
        left: [
          { id: 'l1', group: '16', label: '16' },
          { id: 'l2', group: '17', label: '17' },
          { id: 'l3', group: '18', label: '18' },
          { id: 'l4', group: '19', label: '19' },
          { id: 'l5', group: '20', label: '20' }
        ],
        right: [
          { id: 'r1', group: '16', label: 'sixteen' },
          { id: 'r2', group: '17', label: 'seventeen' },
          { id: 'r3', group: '18', label: 'eighteen' },
          { id: 'r4', group: '19', label: 'nineteen' },
          { id: 'r5', group: '20', label: 'twenty' }
        ]
      },
      {
        id: 'etest-3-c',
        type: 'choice',
        instruction: 'Read and colour: Welche Zahl bekommt die Farbe?',
        questions: [
          { id: 'q1', text: 'Number thirteen is yellow. → {}', swatch: C.yellow, options: ['13', '30', '3'], answer: '13' },
          { id: 'q2', text: 'Number seventeen is red. → {}', swatch: C.red, options: ['7', '17', '70'], answer: '17' },
          { id: 'q3', text: 'Number twenty is blue. → {}', swatch: C.blue, options: ['12', '2', '20'], answer: '20' },
          { id: 'q4', text: 'Number fifteen is grey. → {}', swatch: C.grey, options: ['15', '50', '5'], answer: '15' },
          { id: 'q5', text: 'Number twelve is orange. → {}', swatch: C.orange, options: ['20', '12', '11'], answer: '12' },
          { id: 'q6', text: 'Number sixteen is purple. → {}', swatch: C.purple, options: ['16', '60', '6'], answer: '16' },
          { id: 'q7', text: 'Number nineteen is brown. → {}', swatch: C.brown, options: ['9', '19', '90'], answer: '19' },
          { id: 'q8', text: 'Number eleven is pink. → {}', swatch: C.pink, options: ['11', '1', '12'], answer: '11' },
          { id: 'q9', text: 'Number fourteen is green. → {}', swatch: C.green, options: ['40', '4', '14'], answer: '14' },
          { id: 'q10', text: 'Number eighteen is black. → {}', swatch: C.black, options: ['18', '8', '80'], answer: '18' }
        ]
      },
      {
        id: 'etest-3-d',
        type: 'choice',
        instruction: 'Read and colour – andersrum: Welche Farbe bekommt die Zahl?',
        questions: [
          { id: 'q1', text: 'Number thirteen is {}.', options: ['yellow', 'red', 'blue'], answer: 'yellow' },
          { id: 'q2', text: 'Number seventeen is {}.', options: ['grey', 'red', 'pink'], answer: 'red' },
          { id: 'q3', text: 'Number twenty is {}.', options: ['blue', 'black', 'brown'], answer: 'blue' },
          { id: 'q4', text: 'Number sixteen is {}.', options: ['pink', 'purple', 'orange'], answer: 'purple' },
          { id: 'q5', text: 'Number eighteen is {}.', options: ['white', 'green', 'black'], answer: 'black' },
          { id: 'q6', text: 'Number fourteen is {}.', options: ['green', 'grey', 'yellow'], answer: 'green' }
        ]
      },
      {
        id: 'etest-3-e',
        type: 'fillText',
        instruction: 'Write: Schreibe die Zahl auf Englisch (Tipp: …teen)!',
        problems: [
          { id: 'p1', text: '13 → {}', answer: 'thirteen' },
          { id: 'p2', text: '15 → {}', answer: 'fifteen' },
          { id: 'p3', text: '14 → {}', answer: 'fourteen' },
          { id: 'p4', text: '16 → {}', answer: 'sixteen' },
          { id: 'p5', text: '18 → {}', answer: 'eighteen' },
          { id: 'p6', text: '20 → {}', answer: 'twenty' }
        ]
      },
      {
        id: 'etest-3-f',
        type: 'fillText',
        instruction: 'Profi – Write: Noch mehr Zahlen!',
        problems: [
          { id: 'p1', text: '11 → {}', answer: 'eleven' },
          { id: 'p2', text: '12 → {}', answer: 'twelve' },
          { id: 'p3', text: '17 → {}', answer: 'seventeen' },
          { id: 'p4', text: '19 → {}', answer: 'nineteen' },
          { id: 'p5', text: '20 → {}', answer: 'twenty' },
          { id: 'p6', text: '13 → {}', answer: 'thirteen' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 4 - Buch S. 7: There are seven red balls / favourite colour
  // --------------------------------------------------------------------------
  {
    id: 'etest-4',
    subject: 'english',
    path: PATH,
    index: 4,
    title: 'There are … balls',
    subtitle: 'Buch S. 7 · Bälle zählen & Lieblingsfarbe',
    emoji: '🔴',
    exercises: [
      {
        id: 'etest-4-a',
        type: 'choice',
        instruction: 'Read and count: Wie viele Bälle sind es?',
        questions: [
          { id: 'q1', text: '🔴🔴🔴🔴🔴🔴🔴 There are {} red balls.', options: ['six', 'seven', 'eight'], answer: 'seven' },
          { id: 'q2', text: '🟢🟢🟢🟢🟢🟢 There are {} green balls.', options: ['six', 'five', 'sixteen'], answer: 'six' },
          { id: 'q3', text: '🟡🟡🟡🟡🟡 There are {} yellow balls.', options: ['four', 'nine', 'five'], answer: 'five' },
          { id: 'q4', text: '🟣🟣🟣🟣 There are {} purple balls.', options: ['four', 'fourteen', 'three'], answer: 'four' },
          { id: 'q5', text: '🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵 There are {} blue balls.', options: ['three', 'thirteen', 'twelve'], answer: 'thirteen' },
          { id: 'q6', text: '🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠 There are {} orange balls.', options: ['eight', 'eighteen', 'twenty'], answer: 'eighteen' }
        ]
      },
      {
        id: 'etest-4-b',
        type: 'choice',
        instruction: 'Read: Welche Farbe haben die Bälle?',
        questions: [
          { id: 'q1', text: '🔴🔴🔴 There are three {} balls.', options: ['red', 'pink', 'orange'], answer: 'red' },
          { id: 'q2', text: '🟢🟢 There are two {} balls.', options: ['grey', 'green', 'blue'], answer: 'green' },
          { id: 'q3', text: '🟤🟤🟤🟤 There are four {} balls.', options: ['black', 'brown', 'purple'], answer: 'brown' },
          { id: 'q4', text: '⚫⚫⚫⚫⚫ There are five {} balls.', options: ['black', 'blue', 'white'], answer: 'black' },
          { id: 'q5', text: '⚪⚪⚪⚪⚪⚪ There are six {} balls.', options: ['grey', 'yellow', 'white'], answer: 'white' },
          { id: 'q6', text: '🟣🟣 There are two {} balls.', options: ['pink', 'purple', 'blue'], answer: 'purple' }
        ]
      },
      {
        id: 'etest-4-c',
        type: 'choice',
        instruction: 'Was bedeutet der Satz? Tippe die richtige Übersetzung!',
        questions: [
          { id: 'q1', text: 'There are seven red balls. = {}', options: ['Es gibt sieben rote Bälle.', 'Es gibt elf rote Bälle.', 'Es gibt sieben grüne Bälle.'], answer: 'Es gibt sieben rote Bälle.' },
          { id: 'q2', text: 'There are four grey and five yellow balls. = {}', options: ['4 graue und 5 gelbe Bälle', '4 grüne und 5 gelbe Bälle', '5 graue und 4 gelbe Bälle'], answer: '4 graue und 5 gelbe Bälle' },
          { id: 'q3', text: 'My favourite colour is purple. = {}', options: ['Meine Lieblingsfarbe ist lila.', 'Meine Lieblingszahl ist vier.', 'Mein Ball ist lila.'], answer: 'Meine Lieblingsfarbe ist lila.' },
          { id: 'q4', text: 'My favourite number is four. = {}', options: ['Meine Lieblingsfarbe ist vier.', 'Meine Lieblingszahl ist vier.', 'Ich habe vier Bälle.'], answer: 'Meine Lieblingszahl ist vier.' }
        ]
      },
      {
        id: 'etest-4-d',
        type: 'fillText',
        instruction: 'Write: Zähle und schreibe die Zahl als Wort!',
        problems: [
          { id: 'p1', text: '🔴🔴🔴🔴🔴🔴🔴 There are {} red balls.', answer: 'seven' },
          { id: 'p2', text: '🟢🟢🟢🟢🟢🟢 There are {} green balls.', answer: 'six' },
          { id: 'p3', text: '🟡🟡🟡🟡🟡 There are {} yellow balls.', answer: 'five' },
          { id: 'p4', text: '🩷🩷 There are {} pink balls.', answer: 'two' }
        ]
      },
      {
        id: 'etest-4-e',
        type: 'fillText',
        instruction: 'Funny and me: Schreibe die Sätze fertig!',
        problems: [
          { id: 'p1', text: '💜 Funny’s favourite {} is purple.', answer: 'colour' },
          { id: 'p2', text: '4️⃣ Funny’s favourite {} is four.', answer: 'number' },
          { id: 'p3', text: 'My favourite colour is {}.', swatch: C.purple, answer: 'purple' },
          { id: 'p4', text: 'My favourite number is {}. (4)', answer: 'four' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 5 - Buch S. 8: At school
  // --------------------------------------------------------------------------
  {
    id: 'etest-5',
    subject: 'english',
    path: PATH,
    index: 5,
    title: 'At school',
    subtitle: 'Buch S. 8 · rubber, pencil, glue …',
    emoji: '🏫',
    exercises: [
      {
        id: 'etest-5-a',
        type: 'connect',
        instruction: 'Read and match: Verbinde Bild und englisches Wort!',
        left: [
          { id: 'l1', group: 'pen', label: '🖊️ Füller' },
          { id: 'l2', group: 'pencil', label: '✏️ Bleistift' },
          { id: 'l3', group: 'scissors', label: '✂️ Schere' },
          { id: 'l4', group: 'board', label: '🟩 Tafel' },
          { id: 'l5', group: 'rubber', label: '🧽 Radiergummi' }
        ],
        right: [
          { id: 'r1', group: 'pen', label: 'pen' },
          { id: 'r2', group: 'pencil', label: 'pencil' },
          { id: 'r3', group: 'scissors', label: 'scissors' },
          { id: 'r4', group: 'board', label: 'board' },
          { id: 'r5', group: 'rubber', label: 'rubber' }
        ]
      },
      {
        id: 'etest-5-b',
        type: 'connect',
        instruction: 'Runde 2: Noch mehr Schulsachen!',
        left: [
          { id: 'l1', group: 'school', label: '🏫 Schule' },
          { id: 'l2', group: 'book', label: '📕 Buch' },
          { id: 'l3', group: 'ruler', label: '📏 Lineal' },
          { id: 'l4', group: 'shelf', label: '🗄️ Regal' },
          { id: 'l5', group: 'glue', label: '🧴 Kleber' },
          { id: 'l6', group: 'folder', label: '📁 Mappe' }
        ],
        right: [
          { id: 'r1', group: 'school', label: 'school' },
          { id: 'r2', group: 'book', label: 'book' },
          { id: 'r3', group: 'ruler', label: 'ruler' },
          { id: 'r4', group: 'shelf', label: 'shelf' },
          { id: 'r5', group: 'glue', label: 'glue' },
          { id: 'r6', group: 'folder', label: 'folder' }
        ]
      },
      {
        id: 'etest-5-c',
        type: 'choice',
        instruction: 'Read and tick: Was ist auf dem Bild?',
        questions: [
          { id: 'q1', text: '🏫 → {}', options: ['glue', 'book', 'school'], answer: 'school' },
          { id: 'q2', text: '📕 → {}', options: ['book', 'folder', 'table'], answer: 'book' },
          { id: 'q3', text: '📏 → {}', options: ['board', 'ruler', 'rubber'], answer: 'ruler' },
          { id: 'q4', text: '🗄️ Regal → {}', options: ['pencil', 'chair', 'shelf'], answer: 'shelf' },
          { id: 'q5', text: '🪑 → {}', options: ['chair', 'table', 'shelf'], answer: 'chair' },
          { id: 'q6', text: '🪵 Tisch → {}', options: ['table', 'chair', 'board'], answer: 'table' }
        ]
      },
      {
        id: 'etest-5-d',
        type: 'fillText',
        instruction: 'Write: Schreibe das englische Wort!',
        problems: [
          { id: 'p1', text: '🖊️ Füller → {}', answer: 'pen' },
          { id: 'p2', text: '✏️ Bleistift → {}', answer: 'pencil' },
          { id: 'p3', text: '✂️ Schere → {}', answer: 'scissors' },
          { id: 'p4', text: '🟩 Tafel → {}', answer: 'board' },
          { id: 'p5', text: '🧽 Radiergummi → {}', answer: 'rubber' },
          { id: 'p6', text: '🧴 Kleber → {}', answer: 'glue' }
        ]
      },
      {
        id: 'etest-5-e',
        type: 'fillText',
        instruction: 'Profi – Write: Schreibe das englische Wort!',
        problems: [
          { id: 'p1', text: '🏫 Schule → {}', answer: 'school' },
          { id: 'p2', text: '📕 Buch → {}', answer: 'book' },
          { id: 'p3', text: '📏 Lineal → {}', answer: 'ruler' },
          { id: 'p4', text: '📁 Mappe → {}', answer: 'folder' },
          { id: 'p5', text: '🪑 Stuhl → {}', answer: 'chair' },
          { id: 'p6', text: '🪵 Tisch → {}', answer: 'table' },
          { id: 'p7', text: '🗄️ Regal → {}', answer: 'shelf' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 6 - Buch S. 9: has got / have got, true or false
  // --------------------------------------------------------------------------
  {
    id: 'etest-6',
    subject: 'english',
    path: PATH,
    index: 6,
    title: 'True or false?',
    subtitle: 'Buch S. 9 · „Mia has got a red sharpener.“',
    emoji: '✅',
    exercises: [
      {
        id: 'etest-6-a',
        type: 'connect',
        instruction: 'Neue Wörter: Verbinde Deutsch und Englisch!',
        left: [
          { id: 'l1', group: 'sharpener', label: 'Anspitzer' },
          { id: 'l2', group: 'pencilcase', label: 'Federmäppchen' },
          { id: 'l3', group: 'schoolbag', label: '🎒 Schultasche' },
          { id: 'l4', group: 'teacher', label: '👩‍🏫 Lehrerin' },
          { id: 'l5', group: 'true', label: '✅ richtig' },
          { id: 'l6', group: 'false', label: '❌ falsch' }
        ],
        right: [
          { id: 'r1', group: 'sharpener', label: 'sharpener' },
          { id: 'r2', group: 'pencilcase', label: 'pencil case' },
          { id: 'r3', group: 'schoolbag', label: 'schoolbag' },
          { id: 'r4', group: 'teacher', label: 'teacher' },
          { id: 'r5', group: 'true', label: 'true' },
          { id: 'r6', group: 'false', label: 'false' }
        ]
      },
      {
        id: 'etest-6-b',
        type: 'choice',
        instruction: 'Read and tick: Schau dir das Bild genau an! Stimmt der Satz – true or false?',
        questions: [
          {
            id: 'q1', text: 'The teacher has got a white table. {}', options: ['true', 'false'], answer: 'true',
            pic: scene({ skin: SKIN.light, hair: '#5a2d14', style: 'bun', glasses: true, shirt: C.red }, 'table', C.white),
            explain: 'Der Tisch ist weiß.'
          },
          {
            id: 'q2', text: 'Tom has got yellow glue. {}', options: ['true', 'false'], answer: 'false',
            pic: scene({ skin: SKIN.light, hair: '#e0a040', style: 'short', glasses: true, shirt: '#f0f0f0' }, 'glue', '#2f5bb7'),
            explain: 'Der Kleber ist blau – nicht gelb!'
          },
          {
            id: 'q3', text: 'Mia has got a red sharpener. {}', options: ['true', 'false'], answer: 'true',
            pic: scene({ skin: SKIN.dark, hair: '#1d120c', style: 'curly', shirt: C.orange }, 'sharpener', C.red),
            explain: 'Der Anspitzer ist rot.'
          },
          {
            id: 'q4', text: 'Emma has got a purple chair. {}', options: ['true', 'false'], answer: 'false',
            pic: scene({ skin: SKIN.light, hair: '#e8b04a', style: 'pigtails', shirt: C.pink }, 'chair', C.red),
            explain: 'Der Stuhl ist rot – nicht lila!'
          },
          {
            id: 'q5', text: 'Finn has got a green ruler. {}', options: ['true', 'false'], answer: 'true',
            pic: scene({ skin: SKIN.light, hair: '#8a4b22', style: 'short', cap: C.red, shirt: C.yellow }, 'ruler', C.green),
            explain: 'Das Lineal ist grün.'
          },
          {
            id: 'q6', text: 'Funny has got a green and yellow pencil case. {}', options: ['true', 'false'], answer: 'true',
            pic: scene({ skin: '#ff8a3d', hair: '#ff6a1a', style: 'curly', shirt: '#ff8a3d' }, 'pencilcase', C.green, C.yellow),
            explain: 'Das Mäppchen ist grün und gelb.'
          },
          {
            id: 'q7', text: 'Lisa has got a blue schoolbag. {}', options: ['true', 'false'], answer: 'false',
            pic: scene({ skin: SKIN.light, hair: '#7a4a24', style: 'pigtails', shirt: C.purple }, 'schoolbag', C.red),
            explain: 'Die Schultasche ist rot – nicht blau!'
          }
        ]
      },
      {
        id: 'etest-6-c',
        type: 'choice',
        instruction: 'has got oder have got? (I → have, er/sie → has)',
        questions: [
          { id: 'q1', text: 'I {} got a red schoolbag.', options: ['have', 'has'], answer: 'have' },
          { id: 'q2', text: 'Mia {} got a sharpener.', options: ['have', 'has'], answer: 'has' },
          { id: 'q3', text: 'The teacher {} got a white table.', options: ['have', 'has'], answer: 'has' },
          { id: 'q4', text: 'I {} got a green pencil case.', options: ['have', 'has'], answer: 'have' },
          { id: 'q5', text: 'Tom {} got blue glue.', options: ['have', 'has'], answer: 'has' },
          { id: 'q6', text: 'Funny {} got a red schoolbag.', options: ['have', 'has'], answer: 'has' }
        ]
      },
      {
        id: 'etest-6-d',
        type: 'choice',
        instruction: 'Welcher Satz ist richtig?',
        questions: [
          { id: 'q1', text: 'Ich habe eine rote Schultasche. → {}', options: ['I have got a red schoolbag.', 'I have got a schoolbag red.', 'I has got a red schoolbag.'], answer: 'I have got a red schoolbag.' },
          { id: 'q2', text: 'Finn hat ein grünes Lineal. → {}', options: ['Finn have got a green ruler.', 'Finn has got a green ruler.', 'Finn has got a ruler green.'], answer: 'Finn has got a green ruler.' },
          { id: 'q3', text: 'Ich habe ein gelbes Federmäppchen. → {}', options: ['I have got a pencil case yellow.', 'I have got a yellow pencil case.', 'I has got a yellow pencil case.'], answer: 'I have got a yellow pencil case.' }
        ]
      },
      {
        id: 'etest-6-e',
        type: 'fillText',
        instruction: 'Funny and me: Schreibe das fehlende Wort!',
        problems: [
          { id: 'p1', text: 'I have got a {} pencil case.', swatch: C.green, answer: 'green' },
          { id: 'p2', text: 'and a red {}. 🎒', answer: ['schoolbag', 'school bag'] },
          { id: 'p3', text: 'Mia has got a red {}. (Anspitzer)', answer: 'sharpener' },
          { id: 'p4', text: 'I have got a yellow {}. (Federmäppchen)', answer: ['pencil case', 'pencilcase'] },
          { id: 'p5', text: 'Emma has got a red {}. 🪑', answer: 'chair' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 7 - Buch S. 12: Body (15 Woerter)
  // --------------------------------------------------------------------------
  {
    id: 'etest-7',
    subject: 'english',
    path: PATH,
    index: 7,
    title: 'Body',
    subtitle: 'Buch S. 12 · hand, leg, tummy … (15 Wörter)',
    emoji: '🧍',
    exercises: [
      {
        id: 'etest-7-a',
        type: 'connect',
        instruction: 'Read and match: Teil 1',
        left: [
          { id: 'l1', group: 'hand', label: '✋ Hand' },
          { id: 'l2', group: 'leg', label: '🦵 Bein' },
          { id: 'l3', group: 'tummy', label: 'Bauch' },
          { id: 'l4', group: 'arm', label: '💪 Arm' },
          { id: 'l5', group: 'nose', label: '👃 Nase' }
        ],
        right: [
          { id: 'r1', group: 'hand', label: 'hand' },
          { id: 'r2', group: 'leg', label: 'leg' },
          { id: 'r3', group: 'tummy', label: 'tummy' },
          { id: 'r4', group: 'arm', label: 'arm' },
          { id: 'r5', group: 'nose', label: 'nose' }
        ]
      },
      {
        id: 'etest-7-b',
        type: 'connect',
        instruction: 'Read and match: Teil 2',
        left: [
          { id: 'l1', group: 'knee', label: 'Knie' },
          { id: 'l2', group: 'eye', label: '👁️ Auge' },
          { id: 'l3', group: 'finger', label: '☝️ Finger' },
          { id: 'l4', group: 'ear', label: '👂 Ohr' },
          { id: 'l5', group: 'head', label: '🙂 Kopf' }
        ],
        right: [
          { id: 'r1', group: 'knee', label: 'knee' },
          { id: 'r2', group: 'eye', label: 'eye' },
          { id: 'r3', group: 'finger', label: 'finger' },
          { id: 'r4', group: 'ear', label: 'ear' },
          { id: 'r5', group: 'head', label: 'head' }
        ]
      },
      {
        id: 'etest-7-c',
        type: 'connect',
        instruction: 'Read and match: Teil 3',
        left: [
          { id: 'l1', group: 'tooth', label: '🦷 Zahn' },
          { id: 'l2', group: 'foot', label: '🦶 Fuß' },
          { id: 'l3', group: 'shoulder', label: 'Schulter' },
          { id: 'l4', group: 'toe', label: 'Zeh' },
          { id: 'l5', group: 'mouth', label: '👄 Mund' }
        ],
        right: [
          { id: 'r1', group: 'tooth', label: 'tooth' },
          { id: 'r2', group: 'foot', label: 'foot' },
          { id: 'r3', group: 'shoulder', label: 'shoulder' },
          { id: 'r4', group: 'toe', label: 'toe' },
          { id: 'r5', group: 'mouth', label: 'mouth' }
        ]
      },
      {
        id: 'etest-7-d',
        type: 'choice',
        instruction: 'Read and number: Worauf zeigt der rote Pfeil?',
        questions: [
          { id: 'q1', text: 'This is the {}.', pic: bodyPic('leg'), options: ['leg', 'arm', 'knee'], answer: 'leg' },
          { id: 'q2', text: 'This is the {}.', pic: bodyPic('ear'), options: ['eye', 'ear', 'nose'], answer: 'ear' },
          { id: 'q3', text: 'This is the {}.', pic: bodyPic('hand'), options: ['hand', 'head', 'foot'], answer: 'hand' },
          { id: 'q4', text: 'This is the {}.', pic: bodyPic('knee'), options: ['knee', 'nose', 'toe'], answer: 'knee' },
          { id: 'q5', text: 'This is the {}.', pic: bodyPic('tummy'), options: ['tooth', 'tummy', 'toe'], answer: 'tummy' },
          { id: 'q6', text: 'This is the {}.', pic: bodyPic('shoulder'), options: ['shoulder', 'finger', 'arm'], answer: 'shoulder' },
          { id: 'q7', text: 'This is the {}.', pic: bodyPic('toe'), options: ['tooth', 'toe', 'finger'], answer: 'toe' },
          { id: 'q8', text: 'This is the {}.', pic: bodyPic('foot'), options: ['foot', 'finger', 'leg'], answer: 'foot' }
        ]
      },
      {
        id: 'etest-7-g',
        type: 'choice',
        instruction: 'Read and number – Runde 2: Worauf zeigt der Pfeil?',
        questions: [
          { id: 'q1', text: 'This is the {}.', pic: bodyPic('head'), options: ['head', 'hand', 'ear'], answer: 'head' },
          { id: 'q2', text: 'This is the {}.', pic: bodyPic('eye'), options: ['ear', 'eye', 'mouth'], answer: 'eye' },
          { id: 'q3', text: 'This is the {}.', pic: bodyPic('nose'), options: ['mouth', 'nose', 'knee'], answer: 'nose' },
          { id: 'q4', text: 'This is the {}.', pic: bodyPic('mouth'), options: ['mouth', 'nose', 'shoulder'], answer: 'mouth' },
          { id: 'q5', text: 'This is the {}.', pic: bodyPic('tooth'), options: ['toe', 'tummy', 'tooth'], answer: 'tooth' },
          { id: 'q6', text: 'This is the {}.', pic: bodyPic('arm'), options: ['arm', 'leg', 'hand'], answer: 'arm' },
          { id: 'q7', text: 'This is the {}.', pic: bodyPic('finger'), options: ['foot', 'finger', 'toe'], answer: 'finger' }
        ]
      },
      {
        id: 'etest-7-e',
        type: 'fillText',
        instruction: 'Write: Schreibe das englische Wort! (Teil 1)',
        problems: [
          { id: 'p1', text: '✋ Hand → {}', answer: 'hand' },
          { id: 'p2', text: '🦵 Bein → {}', answer: 'leg' },
          { id: 'p3', text: 'Bauch → {}', answer: 'tummy' },
          { id: 'p4', text: '💪 Arm → {}', answer: 'arm' },
          { id: 'p5', text: '👃 Nase → {}', answer: 'nose' },
          { id: 'p6', text: 'Knie → {}', answer: 'knee' },
          { id: 'p7', text: '👁️ Auge → {}', answer: 'eye' },
          { id: 'p8', text: '☝️ Finger → {}', answer: 'finger' }
        ]
      },
      {
        id: 'etest-7-f',
        type: 'fillText',
        instruction: 'Write: Schreibe das englische Wort! (Teil 2)',
        problems: [
          { id: 'p1', text: '👂 Ohr → {}', answer: 'ear' },
          { id: 'p2', text: '🙂 Kopf → {}', answer: 'head' },
          { id: 'p3', text: '🦷 Zahn → {}', answer: 'tooth' },
          { id: 'p4', text: '🦶 Fuß → {}', answer: 'foot' },
          { id: 'p5', text: 'Schulter → {}', answer: 'shoulder' },
          { id: 'p6', text: 'Zeh → {}', answer: 'toe' },
          { id: 'p7', text: '👄 Mund → {}', answer: 'mouth' }
        ]
      },
      {
        id: 'etest-7-h',
        type: 'fillText',
        instruction: 'Profi – Write: Nur mit Bild! Wie heißt der Körperteil?',
        problems: [
          { id: 'p1', pic: bodyPic('shoulder'), text: '{}', answer: 'shoulder' },
          { id: 'p2', pic: bodyPic('knee'), text: '{}', answer: 'knee' },
          { id: 'p3', pic: bodyPic('tummy'), text: '{}', answer: 'tummy' },
          { id: 'p4', pic: bodyPic('toe'), text: '{}', answer: 'toe' },
          { id: 'p5', pic: bodyPic('finger'), text: '{}', answer: 'finger' },
          { id: 'p6', pic: bodyPic('mouth'), text: '{}', answer: 'mouth' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 8 - Buch S. 13: The monster has got ... (Mehrzahl)
  // --------------------------------------------------------------------------
  {
    id: 'etest-8',
    subject: 'english',
    path: PATH,
    index: 8,
    title: 'Monsters',
    subtitle: 'Buch S. 13 · „The monster has got three ears …“',
    emoji: '👾',
    exercises: [
      {
        id: 'etest-8-a',
        type: 'connect',
        instruction: 'Eins oder viele? Verbinde!',
        left: [
          { id: 'l1', group: 'eyes', label: '👁️👁️' },
          { id: 'l2', group: 'ears', label: '👂👂👂' },
          { id: 'l3', group: 'teeth', label: '🦷🦷' },
          { id: 'l4', group: 'hands', label: '✋✋' },
          { id: 'l5', group: 'nose', label: '👃' },
          { id: 'l6', group: 'feet', label: '🦶🦶' }
        ],
        right: [
          { id: 'r1', group: 'eyes', label: 'two eyes' },
          { id: 'r2', group: 'ears', label: 'three ears' },
          { id: 'r3', group: 'teeth', label: 'two teeth' },
          { id: 'r4', group: 'hands', label: 'two hands' },
          { id: 'r5', group: 'nose', label: 'one nose' },
          { id: 'r6', group: 'feet', label: 'two feet' }
        ]
      },
      {
        id: 'etest-8-f',
        type: 'choice',
        instruction: 'Look and count: Wie viele hat das Monster?',
        questions: [
          { id: 'q1', text: 'The monster has got {} ears.', pic: monsterPic({ ears: 3, arms: 2, legs: 4, color: '#f5f5f5' }), options: ['two', 'three', 'four'], answer: 'three' },
          { id: 'q2', text: 'The monster has got {} legs.', pic: monsterPic({ ears: 3, arms: 2, legs: 4, color: '#f5f5f5' }), options: ['four', 'fourteen', 'five'], answer: 'four' },
          { id: 'q3', text: 'The monster has got {} eyes.', pic: monsterPic({ eyes: 5, ears: 1, teeth: 4, legs: 3, color: '#c39bff' }), options: ['five', 'four', 'nine'], answer: 'five' },
          { id: 'q4', text: 'The monster has got {} teeth.', pic: monsterPic({ eyes: 5, ears: 1, teeth: 4, legs: 3, color: '#c39bff' }), options: ['three', 'four', 'two'], answer: 'four' },
          { id: 'q5', text: 'The monster has got {} arms.', pic: monsterPic({ eyes: 2, legs: 2, arms: 4, color: '#ffd23f' }), options: ['two', 'six', 'four'], answer: 'four' },
          { id: 'q6', text: 'The monster has got {} legs.', pic: monsterPic({ teeth: 2, arms: 2, fingers: 3, legs: 0, color: '#7ec8ff' }), options: ['no', 'one', 'two'], answer: 'no' }
        ]
      },
      {
        id: 'etest-8-b',
        type: 'choice',
        instruction: 'Read and match: Welches Monster ist gemeint?',
        questions: [
          { id: 'q1', text: 'The monster has got three ears, two arms and four legs. = {}', options: ['3 Ohren, 2 Arme, 4 Beine', '2 Ohren, 3 Arme, 4 Beine', '3 Augen, 2 Arme, 4 Beine'], answer: '3 Ohren, 2 Arme, 4 Beine' },
          { id: 'q2', text: 'The monster has got two hands, two eyes and one nose. = {}', options: ['2 Hände, 2 Ohren, 1 Mund', '2 Hände, 2 Augen, 1 Nase', '2 Füße, 2 Augen, 1 Nase'], answer: '2 Hände, 2 Augen, 1 Nase' },
          { id: 'q3', text: 'The monster has got two teeth, six fingers and no legs. = {}', options: ['2 Zehen, 6 Finger, 0 Beine', '2 Zähne, 6 Finger, 0 Beine', '2 Zähne, 6 Finger, 2 Beine'], answer: '2 Zähne, 6 Finger, 0 Beine' },
          { id: 'q4', text: 'Funny’s monster has got two eyes, two legs and four arms. = {}', options: ['2 Augen, 2 Beine, 4 Arme', '2 Ohren, 2 Beine, 4 Arme', '4 Augen, 2 Beine, 2 Arme'], answer: '2 Augen, 2 Beine, 4 Arme' }
        ]
      },
      {
        id: 'etest-8-g',
        type: 'choice',
        instruction: 'Read and match: Passt der Satz zum Monster? true or false?',
        questions: [
          { id: 'q1', text: 'The monster has got three ears, two arms and four legs. {}', pic: monsterPic({ ears: 3, arms: 2, legs: 4, color: '#f5f5f5' }), options: ['true', 'false'], answer: 'true', explain: 'Drei Ohren, zwei Arme, vier Beine – passt!' },
          { id: 'q2', text: 'The monster has got two teeth, six fingers and no legs. {}', pic: monsterPic({ teeth: 2, arms: 2, fingers: 3, legs: 0, color: '#7ec8ff' }), options: ['true', 'false'], answer: 'true', explain: '2 Hände × 3 Finger = six fingers, keine Beine.' },
          { id: 'q3', text: 'The monster has got two eyes, two legs and four arms. {}', pic: monsterPic({ eyes: 3, legs: 2, arms: 4, color: '#ffd23f' }), options: ['true', 'false'], answer: 'false', explain: 'Das Monster hat drei Augen – nicht zwei!' },
          { id: 'q4', text: 'The monster has got two hands, two eyes and one nose. {}', pic: monsterPic({ eyes: 2, noses: 1, arms: 2, fingers: 5, legs: 4, color: '#ff9aa2' }), options: ['true', 'false'], answer: 'true', explain: 'Zwei Hände, zwei Augen, eine Nase.' },
          { id: 'q5', text: 'The monster has got one ear and four legs. {}', pic: monsterPic({ eyes: 5, ears: 1, teeth: 4, legs: 3, color: '#c39bff' }), options: ['true', 'false'], answer: 'false', explain: 'Es hat drei Beine – nicht vier!' }
        ]
      },
      {
        id: 'etest-8-c',
        type: 'choice',
        instruction: 'Ein „s“ oder nicht? Tippe die richtige Form!',
        questions: [
          { id: 'q1', text: 'The monster has got two {}.', options: ['eye', 'eyes'], answer: 'eyes' },
          { id: 'q2', text: 'The monster has got one {}.', options: ['nose', 'noses'], answer: 'nose' },
          { id: 'q3', text: 'The monster has got four {}.', options: ['leg', 'legs'], answer: 'legs' },
          { id: 'q4', text: 'The monster has got six {}.', options: ['finger', 'fingers'], answer: 'fingers' },
          { id: 'q5', text: 'Achtung! 🦷🦷 two {}', options: ['tooths', 'teeth', 'tooth'], answer: 'teeth' },
          { id: 'q6', text: 'Achtung! 🦶🦶 two {}', options: ['foots', 'feet', 'foot'], answer: 'feet' }
        ]
      },
      {
        id: 'etest-8-d',
        type: 'fillText',
        instruction: 'Write: Schreibe den Körperteil (mit s, wenn es viele sind)!',
        problems: [
          { id: 'p1', text: '👂👂👂 The monster has got three {}.', answer: 'ears' },
          { id: 'p2', text: '💪💪 The monster has got two {}.', answer: 'arms' },
          { id: 'p3', text: '🦵🦵🦵🦵 The monster has got four {}.', answer: 'legs' },
          { id: 'p4', text: '✋✋ The monster has got two {}.', answer: 'hands' },
          { id: 'p5', text: '👃 The monster has got one {}.', answer: 'nose' },
          { id: 'p6', text: '🦷🦷 The monster has got two {}.', answer: 'teeth' }
        ]
      },
      {
        id: 'etest-8-e',
        type: 'fillText',
        instruction: 'Funny and me: Zähle und schreibe die Zahl als Wort!',
        problems: [
          { id: 'p1', pic: monsterPic({ eyes: 3, ears: 2, legs: 2, color: '#8bd17c' }), text: 'My monster has got {} eyes.', answer: 'three' },
          { id: 'p2', pic: monsterPic({ eyes: 2, arms: 2, fingers: 3, legs: 2, color: '#ffb36b' }), text: 'My monster has got {} fingers.', answer: 'six' },
          { id: 'p3', pic: monsterPic({ eyes: 2, legs: 4, color: '#ff9aa2' }), text: 'and {} legs.', answer: 'four' },
          { id: 'p4', text: 'My monster has got {} teeth. (12)', answer: 'twelve' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 9 - Buch S. 14: Weather
  // --------------------------------------------------------------------------
  {
    id: 'etest-9',
    subject: 'english',
    path: PATH,
    index: 9,
    title: 'Weather',
    subtitle: 'Buch S. 14 · „It’s sunny, windy and warm.“',
    emoji: '🌦️',
    exercises: [
      {
        id: 'etest-9-a',
        type: 'connect',
        instruction: 'Wetter-Wörter: Teil 1',
        left: [
          { id: 'l1', group: 'sunny', label: '☀️ sonnig' },
          { id: 'l2', group: 'cloudy', label: '☁️ wolkig' },
          { id: 'l3', group: 'rainy', label: '🌧️ regnerisch' },
          { id: 'l4', group: 'snowy', label: '🌨️ verschneit' },
          { id: 'l5', group: 'windy', label: '💨 windig' },
          { id: 'l6', group: 'foggy', label: '🌫️ neblig' }
        ],
        right: [
          { id: 'r1', group: 'sunny', label: 'sunny' },
          { id: 'r2', group: 'cloudy', label: 'cloudy' },
          { id: 'r3', group: 'rainy', label: 'rainy' },
          { id: 'r4', group: 'snowy', label: 'snowy' },
          { id: 'r5', group: 'windy', label: 'windy' },
          { id: 'r6', group: 'foggy', label: 'foggy' }
        ]
      },
      {
        id: 'etest-9-b',
        type: 'connect',
        instruction: 'Wetter-Wörter: Teil 2',
        left: [
          { id: 'l1', group: 'stormy', label: '⛈️ stürmisch' },
          { id: 'l2', group: 'frosty', label: '🧊 frostig' },
          { id: 'l3', group: 'hot', label: '🥵 heiß' },
          { id: 'l4', group: 'warm', label: '🌡️ warm' },
          { id: 'l5', group: 'cold', label: '🥶 kalt' }
        ],
        right: [
          { id: 'r1', group: 'stormy', label: 'stormy' },
          { id: 'r2', group: 'frosty', label: 'frosty' },
          { id: 'r3', group: 'hot', label: 'hot' },
          { id: 'r4', group: 'warm', label: 'warm' },
          { id: 'r5', group: 'cold', label: 'cold' }
        ]
      },
      {
        id: 'etest-9-d',
        type: 'choice',
        instruction: 'What’s the weather like today? Schau aufs Bild!',
        questions: [
          { id: 'q1', text: 'Today it’s {}.', pic: weatherPic(['sunny']), options: ['sunny', 'snowy', 'stormy'], answer: 'sunny' },
          { id: 'q2', text: 'Today it’s {}.', pic: weatherPic(['foggy']), options: ['frosty', 'foggy', 'windy'], answer: 'foggy' },
          { id: 'q3', text: 'Today it’s {}.', pic: weatherPic(['stormy']), options: ['stormy', 'sunny', 'warm'], answer: 'stormy' },
          { id: 'q4', text: 'Today it’s {}.', pic: weatherPic(['cold']), options: ['hot', 'cold', 'cloudy'], answer: 'cold' },
          { id: 'q5', text: 'Today it’s {}.', pic: weatherPic(['sunny', 'hot']), options: ['hot', 'cold', 'foggy'], answer: 'hot' },
          { id: 'q6', text: 'Today it’s {}.', pic: weatherPic(['frosty']), options: ['frosty', 'rainy', 'sunny'], answer: 'frosty' },
          { id: 'q7', text: 'Wie fragt man nach dem Wetter? {}', options: ['What’s the weather like today?', 'How old are you?', 'What’s your name?'], answer: 'What’s the weather like today?' }
        ]
      },
      {
        id: 'etest-9-c',
        type: 'connect',
        instruction: 'Read and match: Welcher Satz passt zum Bild?',
        left: [
          { id: 'l1', group: 's1', label: '🌨️☁️🧊' },
          { id: 'l2', group: 's2', label: '🌫️🌧️🥵' },
          { id: 'l3', group: 's3', label: '⛈️🥶' },
          { id: 'l4', group: 's4', label: '☀️💨🌡️' }
        ],
        right: [
          { id: 'r1', group: 's1', label: 'It’s snowy, cloudy and frosty.' },
          { id: 'r2', group: 's2', label: 'It’s foggy, rainy and hot.' },
          { id: 'r3', group: 's3', label: 'It’s stormy and cold.' },
          { id: 'r4', group: 's4', label: 'It’s sunny, windy and warm.' }
        ]
      },
      {
        id: 'etest-9-g',
        type: 'choice',
        instruction: 'Read and match: Welcher Satz passt zum Bild?',
        questions: [
          { id: 'q1', text: '{}', pic: weatherPic(['sunny', 'windy', 'warm']), options: ['It’s sunny, windy and warm.', 'It’s stormy and cold.', 'It’s foggy, rainy and hot.'], answer: 'It’s sunny, windy and warm.' },
          { id: 'q2', text: '{}', pic: weatherPic(['stormy', 'cold']), options: ['It’s snowy, cloudy and frosty.', 'It’s stormy and cold.', 'It’s sunny, windy and warm.'], answer: 'It’s stormy and cold.' },
          { id: 'q3', text: '{}', pic: weatherPic(['snowy', 'cloudy', 'frosty']), options: ['It’s foggy, rainy and hot.', 'It’s sunny, windy and warm.', 'It’s snowy, cloudy and frosty.'], answer: 'It’s snowy, cloudy and frosty.' },
          { id: 'q4', text: '{}', pic: weatherPic(['foggy', 'rainy', 'hot']), options: ['It’s foggy, rainy and hot.', 'It’s stormy and cold.', 'It’s snowy, cloudy and frosty.'], answer: 'It’s foggy, rainy and hot.' }
        ]
      },
      {
        id: 'etest-9-h',
        type: 'choice',
        instruction: 'true or false? Passt der Satz zum Bild?',
        questions: [
          { id: 'q1', text: 'It’s rainy and cold. {}', pic: weatherPic(['rainy', 'cold']), options: ['true', 'false'], answer: 'true', explain: 'Regen und das Thermometer zeigt kalt.' },
          { id: 'q2', text: 'It’s sunny and cold. {}', pic: weatherPic(['sunny', 'hot']), options: ['true', 'false'], answer: 'false', explain: 'Das Thermometer zeigt heiß – it’s hot!' },
          { id: 'q3', text: 'It’s cloudy and windy. {}', pic: weatherPic(['cloudy', 'windy']), options: ['true', 'false'], answer: 'true', explain: 'Wolken und Wind.' },
          { id: 'q4', text: 'It’s snowy. {}', pic: weatherPic(['foggy']), options: ['true', 'false'], answer: 'false', explain: 'Das ist Nebel – it’s foggy!' },
          { id: 'q5', text: 'It’s stormy and warm. {}', pic: weatherPic(['stormy', 'warm']), options: ['true', 'false'], answer: 'true', explain: 'Gewitter, Thermometer in der Mitte: warm.' }
        ]
      },
      {
        id: 'etest-9-e',
        type: 'fillText',
        instruction: 'Write: Schreibe das Wetter-Wort!',
        problems: [
          { id: 'p1', pic: weatherPic(['sunny']), text: 'It’s {}.', answer: 'sunny' },
          { id: 'p2', pic: weatherPic(['cloudy']), text: 'It’s {}.', answer: 'cloudy' },
          { id: 'p3', pic: weatherPic(['rainy']), text: 'It’s {}.', answer: 'rainy' },
          { id: 'p4', pic: weatherPic(['snowy']), text: 'It’s {}.', answer: 'snowy' },
          { id: 'p5', pic: weatherPic(['windy']), text: 'It’s {}.', answer: 'windy' },
          { id: 'p6', pic: weatherPic(['foggy']), text: 'It’s {}.', answer: 'foggy' }
        ]
      },
      {
        id: 'etest-9-f',
        type: 'fillText',
        instruction: 'Profi – Write: Schreibe das Wetter-Wort!',
        problems: [
          { id: 'p1', pic: weatherPic(['stormy']), text: 'It’s {}.', answer: 'stormy' },
          { id: 'p2', pic: weatherPic(['frosty']), text: 'It’s {}.', answer: 'frosty' },
          { id: 'p3', pic: weatherPic(['hot']), text: 'It’s {}.', answer: 'hot' },
          { id: 'p4', pic: weatherPic(['warm']), text: 'It’s {}.', answer: 'warm' },
          { id: 'p5', pic: weatherPic(['cold']), text: 'It’s {}.', answer: 'cold' },
          { id: 'p6', pic: weatherPic(['sunny', 'windy']), text: 'Today it’s sunny and {}.', answer: 'windy' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 10 - Schreib-Training: alle Woerter der Seiten 4-14 selbst schreiben
  // --------------------------------------------------------------------------
  {
    id: 'etest-11',
    subject: 'english',
    path: PATH,
    index: 10,
    title: 'Schreib-Training',
    subtitle: 'Alle Wörter selbst schreiben – Buchstabe für Buchstabe',
    emoji: '✍️',
    exercises: [
      {
        id: 'etest-11-a',
        type: 'fillText',
        instruction: 'Write: Schreibe die Zahl als englisches Wort!',
        problems: [
          { id: 'p1', text: '3 → ' + letters('three'), answer: 'three' },
          { id: 'p2', text: '8 → ' + letters('eight'), answer: 'eight' },
          { id: 'p3', text: '11 → ' + letters('eleven'), answer: 'eleven' },
          { id: 'p4', text: '12 → ' + letters('twelve'), answer: 'twelve' },
          { id: 'p5', text: '13 → ' + letters('thirteen'), answer: 'thirteen' },
          { id: 'p6', text: '15 → ' + letters('fifteen'), answer: 'fifteen' },
          { id: 'p7', text: '18 → ' + letters('eighteen'), answer: 'eighteen' },
          { id: 'p8', text: '20 → ' + letters('twenty'), answer: 'twenty' }
        ]
      },
      {
        id: 'etest-11-b',
        type: 'fillText',
        instruction: 'Write: Welche Farbe ist das?',
        problems: [
          { id: 'p1', swatch: C.green, text: letters('green'), answer: 'green' },
          { id: 'p2', swatch: C.brown, text: letters('brown'), answer: 'brown' },
          { id: 'p3', swatch: C.grey, text: letters('grey'), answer: ['grey', 'gray'] },
          { id: 'p4', swatch: C.purple, text: letters('purple'), answer: 'purple' },
          { id: 'p5', swatch: C.yellow, text: letters('yellow'), answer: 'yellow' },
          { id: 'p6', swatch: C.orange, text: letters('orange'), answer: 'orange' },
          { id: 'p7', swatch: C.white, text: letters('white'), answer: 'white' },
          { id: 'p8', swatch: C.black, text: letters('black'), answer: 'black' }
        ]
      },
      {
        id: 'etest-11-c',
        type: 'fillText',
        instruction: 'Write: Wie heißt das Schulding auf Englisch?',
        problems: [
          { id: 'p1', text: '✏️ ' + letters('pencil'), answer: 'pencil' },
          { id: 'p2', text: '✂️ ' + letters('scissors'), answer: 'scissors' },
          { id: 'p3', text: '📏 ' + letters('ruler'), answer: 'ruler' },
          { id: 'p4', text: '📕 ' + letters('book'), answer: 'book' },
          { id: 'p5', text: '🪑 ' + letters('chair'), answer: 'chair' },
          { id: 'p6', text: '🏫 ' + letters('school'), answer: 'school' },
          { id: 'p7', text: '🎒 ' + letters('schoolbag'), answer: ['schoolbag', 'school bag'] },
          { id: 'p8', text: '📁 ' + letters('folder'), answer: 'folder' }
        ]
      },
      {
        id: 'etest-11-d',
        type: 'fillText',
        instruction: 'Write: Auch diese Schulsachen!',
        problems: [
          { id: 'p1', pic: scene({ skin: SKIN.light, hair: '#5a2d14', style: 'bun', glasses: true, shirt: C.red }, 'table', C.white), text: letters('table'), answer: 'table' },
          { id: 'p2', pic: scene({ skin: SKIN.light, hair: '#e0a040', style: 'short', glasses: true, shirt: '#f0f0f0' }, 'glue', '#2f5bb7'), text: letters('glue'), answer: 'glue' },
          { id: 'p3', pic: scene({ skin: SKIN.dark, hair: '#1d120c', style: 'curly', shirt: C.orange }, 'sharpener', C.red), text: letters('sharpener'), answer: 'sharpener' },
          { id: 'p4', pic: scene({ skin: '#ff8a3d', hair: '#ff6a1a', style: 'curly', shirt: '#ff8a3d' }, 'pencilcase', C.green, C.yellow), text: letters('pencil case'), answer: ['pencil case', 'pencilcase'] }
        ]
      },
      {
        id: 'etest-11-e',
        type: 'fillText',
        instruction: 'Write: Worauf zeigt der Pfeil? Schreibe das Wort!',
        problems: [
          { id: 'p1', pic: bodyPic('head'), text: letters('head'), answer: 'head' },
          { id: 'p2', pic: bodyPic('ear'), text: letters('ear'), answer: 'ear' },
          { id: 'p3', pic: bodyPic('arm'), text: letters('arm'), answer: 'arm' },
          { id: 'p4', pic: bodyPic('hand'), text: letters('hand'), answer: 'hand' },
          { id: 'p5', pic: bodyPic('leg'), text: letters('leg'), answer: 'leg' },
          { id: 'p6', pic: bodyPic('foot'), text: letters('foot'), answer: 'foot' },
          { id: 'p7', pic: bodyPic('nose'), text: letters('nose'), answer: 'nose' },
          { id: 'p8', pic: bodyPic('tooth'), text: letters('tooth'), answer: 'tooth' }
        ]
      },
      {
        id: 'etest-11-f',
        type: 'fillText',
        instruction: 'Write: Wie ist das Wetter?',
        problems: [
          { id: 'p1', pic: weatherPic(['sunny']), text: 'It’s ' + letters('sunny'), answer: 'sunny' },
          { id: 'p2', pic: weatherPic(['rainy']), text: 'It’s ' + letters('rainy'), answer: 'rainy' },
          { id: 'p3', pic: weatherPic(['snowy']), text: 'It’s ' + letters('snowy'), answer: 'snowy' },
          { id: 'p4', pic: weatherPic(['foggy']), text: 'It’s ' + letters('foggy'), answer: 'foggy' },
          { id: 'p5', pic: weatherPic(['stormy']), text: 'It’s ' + letters('stormy'), answer: 'stormy' },
          { id: 'p6', pic: weatherPic(['cold']), text: 'It’s ' + letters('cold'), answer: 'cold' }
        ]
      },
      {
        id: 'etest-11-g',
        type: 'fillText',
        instruction: 'Profi – Sätze aus dem Buch: Schreibe das fehlende Wort (ohne Hilfe)!',
        problems: [
          { id: 'p1', text: '🧁 The muffin is {}.', swatch: C.brown, answer: 'brown' },
          { id: 'p2', text: '🔴🔴🔴🔴🔴🔴🔴 There are {} red balls.', answer: 'seven' },
          { id: 'p3', text: 'Number {} is yellow. (13)', answer: 'thirteen' },
          { id: 'p4', text: 'Mia has got a red {}. (Anspitzer)', answer: 'sharpener' },
          { id: 'p5', pic: monsterPic({ ears: 3, arms: 2, legs: 4, color: '#f5f5f5' }), text: 'The monster has got three {}.', answer: 'ears' },
          { id: 'p6', pic: monsterPic({ teeth: 2, arms: 2, fingers: 3, legs: 0, color: '#7ec8ff' }), text: 'The monster has got two {}.', answer: 'teeth' },
          { id: 'p7', pic: weatherPic(['sunny', 'windy', 'warm']), text: 'It’s sunny, windy and {}.', answer: 'warm' },
          { id: 'p8', text: 'What’s the {} like today? 🌦️', answer: 'weather' }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // Station 10 - Generalprobe: alles gemischt
  // --------------------------------------------------------------------------
  {
    id: 'etest-10',
    subject: 'english',
    path: PATH,
    index: 11,
    title: 'Generalprobe',
    subtitle: 'Alles gemischt – wie im Test!',
    emoji: '🏆',
    exercises: [
      {
        id: 'etest-10-a',
        type: 'choice',
        instruction: 'Gemischt: Tippe die richtige Antwort!',
        questions: [
          { id: 'q1', text: 'fifteen → {}', options: ['5', '15', '50'], answer: '15' },
          { id: 'q2', text: '{}', swatch: C.purple, options: ['pink', 'purple', 'brown'], answer: 'purple' },
          { id: 'q3', text: '✂️ → {}', options: ['scissors', 'sharpener', 'shelf'], answer: 'scissors' },
          { id: 'q4', text: 'Knie → {}', options: ['knee', 'nose', 'toe'], answer: 'knee' },
          { id: 'q5', text: '🌫️ It’s {}.', options: ['foggy', 'frosty', 'cloudy'], answer: 'foggy' },
          { id: 'q6', text: 'Tom {} got a ruler.', options: ['have', 'has'], answer: 'has' },
          { id: 'q7', text: '🦷🦷 two {}', options: ['tooths', 'teeth'], answer: 'teeth' },
          { id: 'q8', text: 'Number eighteen is black. → {}', swatch: C.black, options: ['8', '18', '80'], answer: '18' }
        ]
      },
      {
        id: 'etest-10-e',
        type: 'fillText',
        instruction: 'Lückenwörter: Welche Buchstaben fehlen? Tippe nur die fehlenden!',
        problems: [
          { id: 'p1', swatch: C.green, text: 'gr{}n', answer: 'ee', width: 64 },
          { id: 'p2', swatch: C.yellow, text: 'y{}llow', answer: 'e', width: 46 },
          { id: 'p3', swatch: C.purple, text: 'pur{}le', answer: 'p', width: 46 },
          { id: 'p4', text: '13 → th{}teen', answer: 'ir', width: 64 },
          { id: 'p5', text: '12 → tw{}lve', answer: 'e', width: 46 },
          { id: 'p6', text: '✂️ sciss{}rs', answer: 'o', width: 46 },
          { id: 'p7', text: '📏 r{}ler', answer: 'u', width: 46 },
          { id: 'p8', pic: bodyPic('tummy'), text: 't{}my', answer: 'um', width: 64 }
        ]
      },
      {
        id: 'etest-10-f',
        type: 'fillText',
        instruction: 'Lückenwörter – Runde 2: Jetzt fehlen mehr Buchstaben!',
        problems: [
          { id: 'p1', swatch: C.brown, text: 'br{}', answer: 'own', width: 80 },
          { id: 'p2', text: '18 → {}ghteen', answer: 'ei', width: 64 },
          { id: 'p3', text: '15 → fi{}een', answer: 'ft', width: 64 },
          { id: 'p4', pic: bodyPic('shoulder'), text: 'sh{}der', answer: 'oul', width: 80 },
          { id: 'p5', pic: weatherPic(['cloudy']), text: 'cl{}dy', answer: 'ou', width: 64 },
          { id: 'p6', pic: weatherPic(['sunny', 'windy', 'warm']), text: 'It’s sunny, w{} and warm.', answer: 'indy', width: 90 },
          { id: 'p7', text: 'What’s the w{}ther like today?', answer: 'ea', width: 64 },
          { id: 'p8', pic: scene({ skin: SKIN.dark, hair: '#1d120c', style: 'curly', shirt: C.orange }, 'sharpener', C.red), text: 'sharp{}er', answer: 'en', width: 64 }
        ]
      },
      {
        id: 'etest-10-b',
        type: 'fillText',
        instruction: 'Write: Zahlen und Farben',
        problems: [
          { id: 'p1', text: '12 → {}', answer: 'twelve' },
          { id: 'p2', text: '14 → {}', answer: 'fourteen' },
          { id: 'p3', text: '20 → {}', answer: 'twenty' },
          { id: 'p4', text: '{}', swatch: C.green, answer: 'green' },
          { id: 'p5', text: '{}', swatch: C.brown, answer: 'brown' },
          { id: 'p6', text: '{}', swatch: C.grey, answer: ['grey', 'gray'] }
        ]
      },
      {
        id: 'etest-10-c',
        type: 'fillText',
        instruction: 'Write: Schule und Körper',
        problems: [
          { id: 'p1', text: '✏️ Bleistift → {}', answer: 'pencil' },
          { id: 'p2', text: '🧽 Radiergummi → {}', answer: 'rubber' },
          { id: 'p3', text: '🪑 Stuhl → {}', answer: 'chair' },
          { id: 'p4', text: 'Bauch → {}', answer: 'tummy' },
          { id: 'p5', text: 'Schulter → {}', answer: 'shoulder' },
          { id: 'p6', text: '🦶 Fuß → {}', answer: 'foot' }
        ]
      },
      {
        id: 'etest-10-d',
        type: 'fillText',
        instruction: 'Write: Ganze Sätze – schreibe das fehlende Wort!',
        problems: [
          { id: 'p1', text: '🔴🔴🔴🔴🔴🔴🔴 There are {} red balls.', answer: 'seven' },
          { id: 'p2', text: '🧁 The muffin is {}.', swatch: C.brown, answer: 'brown' },
          { id: 'p3', text: '👂👂👂 The monster has got three {}.', answer: 'ears' },
          { id: 'p4', text: '⛈️🥶 It’s stormy and {}.', answer: 'cold' },
          { id: 'p5', text: 'I have got a red {}. 🎒', answer: ['schoolbag', 'school bag'] },
          { id: 'p6', text: 'My favourite {} is purple. 💜', answer: 'colour' }
        ]
      },
      {
        id: 'etest-10-g',
        type: 'fillText',
        instruction: 'Profi: Schreibe das ganze Wort!',
        problems: [
          { id: 'p1', pic: bodyPic('knee'), text: '{}', answer: 'knee' },
          { id: 'p2', pic: bodyPic('toe'), text: '{}', answer: 'toe' },
          { id: 'p3', pic: weatherPic(['frosty']), text: 'It’s {}.', answer: 'frosty' },
          { id: 'p4', swatch: C.pink, text: '{}', answer: 'pink' },
          { id: 'p5', text: '19 → {}', answer: 'nineteen' },
          { id: 'p6', text: '🗄️ Regal → {}', answer: 'shelf' }
        ]
      }
    ]
  }
]
