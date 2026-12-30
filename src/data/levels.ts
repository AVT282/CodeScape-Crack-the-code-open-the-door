import type { LevelDef } from '../types.ts';

export const LEVELS: LevelDef[] = [
  {
    id: 1,
    title: 'The Quiet Archive',
    environment: 'Old Library',
    difficulty: 'BEGINNER',
    mode: 'DEBUG',
    timeLimitSec: 240,
    baseTokens: 25,
    storyIntro:
      'You wake up beside towering mahogany bookshelves. The oak exit door is sealed by a brass catalog keypad.',
    mysterySummary:
      'The librarian hid a 3-digit catalog sum in the desk drawer, but the index terminal script has a syntax bug.',
    doorStyle: 'WOOD',
    palette: {
      wall: '#EFE2CE',
      wallSecondary: '#DFCBB0',
      floor: '#B0855B',
      floorLine: '#8D6540',
      trim: '#6E4A2E',
      door: '#8C5832',
      doorFrame: '#5C371C',
      accent: '#D97706',
    },
    roomObjects: [
      {
        id: 'lib-drawer',
        name: 'Librarian Desk Drawer',
        kind: 'DRAWER',
        x: 16,
        y: 66,
        width: 16,
        height: 14,
        opensContainer: true,
        inspectionTitle: 'Desk Drawer',
        inspectionText:
          'You slide open the wooden drawer. Inside sits a stamped bookmark with the formula: Catalog Code = shelfA + shelfB.',
        clueTitle: 'Catalog Formula',
        clueText: 'The keypad expects the sum of two shelf numbers (a + b), not their difference.',
      },
      {
        id: 'lib-book',
        name: 'Dusty Ledger',
        kind: 'BOOK',
        x: 34,
        y: 57,
        width: 11,
        height: 8,
        inspectionTitle: 'Dusty Ledger',
        inspectionText:
          'A leather-bound ledger lies open on the reading table. Someone underlined: "Check missing semicolons and operator sign on line 3!"',
        clueTitle: 'Ledger Note',
        clueText: 'Line 3 is missing a semicolon (;) and uses subtraction (-) instead of addition (+).',
        codeSnippet: 'return a + b;',
      },
      {
        id: 'lib-terminal',
        name: 'Catalog Terminal',
        kind: 'TERMINAL',
        x: 78,
        y: 44,
        width: 12,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Brass Catalog Terminal',
        inspectionText: 'The keypad terminal waits for the repaired Java catalog decoder.',
      },
    ],
    challenge: {
      id: 'chal-1',
      levelId: 1,
      title: 'Fix the Catalog Sum',
      mode: 'DEBUG',
      difficulty: 'BEGINNER',
      category: 'Java Basics & Operators',
      bugType: 'Syntax & Arithmetic Error',
      problemStatement:
        'The Old Library catalog terminal calculates the door PIN by adding two shelf numbers `a` and `b`. Currently the code has a syntax error (missing semicolon) and subtracts instead of adding. Fix `catalogPin` so it returns `a + b`.',
      className: 'Solution',
      methodName: 'catalogPin',
      returnType: 'int',
      paramTypes: ['int', 'int'],
      starterCode: `public class Solution {
  public static int catalogPin(int a, int b) {
    int pin = a - b
    return pin;
  }
}`,
      hints: [
        'Java statements must end with a semicolon (;). Look closely at line 3.',
        'The desk drawer clue mentioned the catalog PIN is the SUM of the two shelf numbers.',
        'Change `int pin = a - b` to `int pin = a + b;` on line 3.',
      ],
      relatedTopicId: 'java-basics-structure',
      tokenReward: 25,
      testCases: [
        { id: 't1-1', label: 'Shelves 120 & 45', args: [120, 45], expected: 165, isExample: true },
        { id: 't1-2', label: 'Shelves 300 & 104', args: [300, 104], expected: 404, isExample: true },
        { id: 't1-3', label: 'Zero shelf 0 & 77', args: [0, 77], expected: 77 },
      ],
    },
  },
  {
    id: 2,
    title: 'Room 204 Detention',
    environment: 'Abandoned Classroom',
    difficulty: 'BEGINNER',
    mode: 'WRITE_CODE',
    timeLimitSec: 260,
    baseTokens: 30,
    storyIntro:
      'Chalk dust floats in afternoon sunbeams. The classroom door lock asks for the perimeter of the teacher’s rectangular chalkboard.',
    mysterySummary:
      'Measure the clues left on the chalkboard and crumpled note to write a Java method computing rectangle perimeter.',
    doorStyle: 'WOOD',
    palette: {
      wall: '#E8EBD8',
      wallSecondary: '#D5DEC2',
      floor: '#C59B6D',
      floorLine: '#A67C52',
      trim: '#526A4A',
      door: '#A46B39',
      doorFrame: '#4C3623',
      accent: '#2F855A',
    },
    roomObjects: [
      {
        id: 'cls-board',
        name: 'Chalkboard',
        kind: 'CHALKBOARD',
        x: 10,
        y: 22,
        width: 28,
        height: 22,
        inspectionTitle: 'Green Chalkboard',
        inspectionText:
          'Scrawled in white chalk: "Door Lock Rule: Perimeter = 2 * (width + height)".',
        clueTitle: 'Perimeter Formula',
        clueText: 'Return 2 * (width + height) from the `doorPerimeter` method.',
      },
      {
        id: 'cls-note',
        name: 'Crumpled Paper',
        kind: 'NOTE',
        x: 68,
        y: 78,
        width: 9,
        height: 8,
        inspectionTitle: 'Crumpled Floor Note',
        inspectionText:
          'You uncrumple the note: "Do not forget parentheses! 2 * width + height gives the wrong code."',
        clueTitle: 'Operator Precedence',
        clueText: 'Use parentheses `2 * (width + height)` so addition happens before multiplication.',
      },
      {
        id: 'cls-terminal',
        name: 'Desk Tablet',
        kind: 'TERMINAL',
        x: 45,
        y: 58,
        width: 12,
        height: 12,
        isTerminal: true,
        inspectionTitle: 'Teacher Desk Tablet',
        inspectionText: 'Write the Java perimeter calculator here to unlock the classroom keypad.',
      },
    ],
    challenge: {
      id: 'chal-2',
      levelId: 2,
      title: 'Chalkboard Perimeter Lock',
      mode: 'WRITE_CODE',
      difficulty: 'BEGINNER',
      category: 'Data Types & Operators',
      problemStatement:
        'Write a Java method `doorPerimeter(int width, int height)` that calculates and returns the perimeter of the chalkboard (`2 * (width + height)`).',
      className: 'Solution',
      methodName: 'doorPerimeter',
      returnType: 'int',
      paramTypes: ['int', 'int'],
      starterCode: `public class Solution {
  public static int doorPerimeter(int width, int height) {
    // Write your code here
    return 0;
  }
}`,
      hints: [
        'A rectangle has two widths and two heights.',
        'Remember Java multiplies before adding unless you group with parentheses.',
        'Compute `return 2 * (width + height);`.',
      ],
      relatedTopicId: 'operators-arithmetic',
      tokenReward: 30,
      testCases: [
        { id: 't2-1', label: 'Board 10 x 5', args: [10, 5], expected: 30, isExample: true },
        { id: 't2-2', label: 'Board 24 x 12', args: [24, 12], expected: 72, isExample: true },
        { id: 't2-3', label: 'Square 8 x 8', args: [8, 8], expected: 32 },
      ],
    },
  },
  {
    id: 3,
    title: 'Case File #404',
    environment: "Detective's Office",
    difficulty: 'BEGINNER',
    mode: 'DEBUG',
    timeLimitSec: 280,
    baseTokens: 35,
    storyIntro:
      'Rain taps on the frosted glass of Detective Vance’s door. The case-file lock only opens if the suspect badge check evaluates cleanly.',
    mysterySummary:
      'The badge verifier compares numbers using `=` instead of `==` and flipped its true/false branches.',
    doorStyle: 'GLASS',
    palette: {
      wall: '#DFD2C0',
      wallSecondary: '#CBB9A1',
      floor: '#8B6244',
      floorLine: '#6B4830',
      trim: '#4A3425',
      door: '#7C4D2B',
      doorFrame: '#3D2719',
      accent: '#B45309',
    },
    roomObjects: [
      {
        id: 'det-phone',
        name: 'Rotary Phone',
        kind: 'PHONE',
        x: 22,
        y: 55,
        width: 11,
        height: 11,
        inspectionTitle: 'Desk Telephone',
        inspectionText:
          'A sticky note under the receiver reads: "Clearance requires badge >= 5 AND pin == 77."',
        clueTitle: 'Clearance Rule',
        clueText: 'Return "GRANTED" only when `badge >= 5 && pin == 77`, otherwise "DENIED".',
      },
      {
        id: 'det-safe',
        name: 'Wall Safe',
        kind: 'SAFE',
        x: 78,
        y: 34,
        width: 14,
        height: 16,
        opensContainer: true,
        inspectionTitle: 'Behind the Painting Safe',
        inspectionText:
          'Inside the safe is Vance’s bug report: "Someone wrote `pin = 77` instead of `pin == 77` and swapped GRANTED/DENIED!"',
        clueTitle: 'Bug Report',
        clueText: 'Fix `=` to `==` and make sure true returns "GRANTED".',
      },
      {
        id: 'det-terminal',
        name: 'Case Computer',
        kind: 'TERMINAL',
        x: 36,
        y: 52,
        width: 13,
        height: 13,
        isTerminal: true,
        inspectionTitle: 'Detective Terminal',
        inspectionText: 'Repair the badge clearance check to release the frosted door.',
      },
    ],
    challenge: {
      id: 'chal-3',
      levelId: 3,
      title: 'Fix the Badge Clearance Check',
      mode: 'DEBUG',
      difficulty: 'BEGINNER',
      category: 'Conditional Statements',
      bugType: 'Assignment vs Equality & Logic Error',
      problemStatement:
        'Fix `checkBadge(int badge, int pin)` so it returns `"GRANTED"` when `badge >= 5` AND `pin == 77`, and `"DENIED"` otherwise.',
      className: 'Solution',
      methodName: 'checkBadge',
      returnType: 'String',
      paramTypes: ['int', 'int'],
      starterCode: `public class Solution {
  public static String checkBadge(int badge, int pin) {
    if (badge >= 5 && pin = 77) {
      return "DENIED";
    } else {
      return "GRANTED";
    }
  }
}`,
      hints: [
        'In Java, `=` assigns a value while `==` compares two values.',
        'Check the two return strings inside the `if` and `else` blocks.',
        'Use `if (badge >= 5 && pin == 77)` and return `"GRANTED"` inside the `if` block.',
      ],
      relatedTopicId: 'operators-logical',
      tokenReward: 35,
      testCases: [
        { id: 't3-1', label: 'Valid badge 6, pin 77', args: [6, 77], expected: 'GRANTED', isExample: true },
        { id: 't3-2', label: 'Low badge 3, pin 77', args: [3, 77], expected: 'DENIED', isExample: true },
        { id: 't3-3', label: 'Wrong pin 5, pin 12', args: [5, 12], expected: 'DENIED' },
      ],
    },
  },
  {
    id: 4,
    title: 'Reaction Chamber B',
    environment: 'Science Laboratory',
    difficulty: 'BEGINNER',
    mode: 'WRITE_CODE',
    timeLimitSec: 300,
    baseTokens: 35,
    storyIntro:
      'Colored beakers bubble along the lab bench. The containment blast door locks whenever reactor temperature leaves the safe zone.',
    mysterySummary:
      'Inspect the lab flasks and hazard chart to classify temperatures as FROZEN, STABLE, or OVERHEAT.',
    doorStyle: 'METAL',
    palette: {
      wall: '#E2EFF0',
      wallSecondary: '#CBE2E4',
      floor: '#94A3B8',
      floorLine: '#64748B',
      trim: '#334155',
      door: '#60A5FA',
      doorFrame: '#1E293B',
      accent: '#0284C7',
    },
    roomObjects: [
      {
        id: 'lab-flask',
        name: 'Bubbling Beakers',
        kind: 'FLASK',
        x: 20,
        y: 53,
        width: 14,
        height: 15,
        inspectionTitle: 'Chemical Beakers',
        inspectionText:
          'Label on the blue flask: "Below 0°C = FROZEN. Above 100°C = OVERHEAT. Anything 0..100 inclusive = STABLE."',
        clueTitle: 'Thermal Thresholds',
        clueText: '< 0 -> "FROZEN", > 100 -> "OVERHEAT", 0 to 100 -> "STABLE".',
      },
      {
        id: 'lab-plaque',
        name: 'Safety Chart',
        kind: 'PLAQUE',
        x: 72,
        y: 28,
        width: 16,
        height: 14,
        inspectionTitle: 'Containment Protocol',
        inspectionText:
          'Reminder: Exact boundary values 0 and 100 are considered "STABLE".',
        clueTitle: 'Boundary Check',
        clueText: 'Use `< 0` and `> 100` so 0 and 100 fall into the `else` ("STABLE") branch.',
      },
      {
        id: 'lab-terminal',
        name: 'Lab Console',
        kind: 'TERMINAL',
        x: 42,
        y: 54,
        width: 13,
        height: 13,
        isTerminal: true,
        inspectionTitle: 'Thermal Sensor Console',
        inspectionText: 'Program the thermal classifier to unseal the containment door.',
      },
    ],
    challenge: {
      id: 'chal-4',
      levelId: 4,
      title: 'Thermal Sensor Classifier',
      mode: 'WRITE_CODE',
      difficulty: 'BEGINNER',
      category: 'Conditional Statements',
      problemStatement:
        'Write `checkTemp(int temp)` returning `"FROZEN"` if `temp < 0`, `"OVERHEAT"` if `temp > 100`, and `"STABLE"` otherwise.',
      className: 'Solution',
      methodName: 'checkTemp',
      returnType: 'String',
      paramTypes: ['int'],
      starterCode: `public class Solution {
  public static String checkTemp(int temp) {
    // Classify temperature: FROZEN, OVERHEAT, or STABLE
    return "";
  }
}`,
      hints: [
        'Use an `if / else if / else` chain.',
        'Check `temp < 0` first and `temp > 100` second.',
        'Return `"STABLE"` inside the final `else` block.',
      ],
      relatedTopicId: 'conditions-if-else',
      tokenReward: 35,
      testCases: [
        { id: 't4-1', label: 'Subzero -10', args: [-10], expected: 'FROZEN', isExample: true },
        { id: 't4-2', label: 'Boiling 125', args: [125], expected: 'OVERHEAT', isExample: true },
        { id: 't4-3', label: 'Boundary 100', args: [100], expected: 'STABLE' },
        { id: 't4-4', label: 'Boundary 0', args: [0], expected: 'STABLE' },
      ],
    },
  },
  {
    id: 5,
    title: 'Hall of Sandstone',
    environment: 'Ancient Temple',
    difficulty: 'BEGINNER',
    mode: 'DEBUG',
    timeLimitSec: 300,
    baseTokens: 40,
    storyIntro:
      'Torches flicker against carved sandstone pillars. The temple slab door opens only when the sum of sacred stones 1 through N is computed.',
    mysterySummary:
      'The stone cipher tablet has an off-by-one loop bug that stops before counting stone N.',
    doorStyle: 'STONE',
    palette: {
      wall: '#E6CFA7',
      wallSecondary: '#D2B486',
      floor: '#B89566',
      floorLine: '#8E6D43',
      trim: '#73512B',
      door: '#9A7B56',
      doorFrame: '#5A4228',
      accent: '#D97706',
    },
    roomObjects: [
      {
        id: 'tmp-scroll',
        name: 'Sandstone Scroll',
        kind: 'SCROLL',
        x: 18,
        y: 62,
        width: 14,
        height: 11,
        inspectionTitle: 'Carved Scroll',
        inspectionText:
          'Ancient inscription: "Add every integer from 1 up to AND INCLUDING N."',
        clueTitle: 'Inclusive Bound',
        clueText: 'The loop condition must include `N` (`i <= n`), not stop at `i < n`.',
      },
      {
        id: 'tmp-chest',
        name: 'Relic Chest',
        kind: 'CHEST',
        x: 74,
        y: 65,
        width: 16,
        height: 14,
        opensContainer: true,
        inspectionTitle: 'Sandstone Relic Chest',
        inspectionText:
          'You lift the lid. Inside is a clay tally showing N=4 equals 1+2+3+4 = 10.',
        clueTitle: 'Verification Tally',
        clueText: 'For `n = 4`, the correct output is `10`. Currently the buggy loop returns `6`.',
      },
      {
        id: 'tmp-terminal',
        name: 'Rune Pedestal',
        kind: 'TERMINAL',
        x: 39,
        y: 50,
        width: 13,
        height: 15,
        isTerminal: true,
        inspectionTitle: 'Glowing Rune Pedestal',
        inspectionText: 'Fix the loop bound in the temple cipher.',
      },
    ],
    challenge: {
      id: 'chal-5',
      levelId: 5,
      title: 'Fix the Sacred Sum Loop',
      mode: 'DEBUG',
      difficulty: 'BEGINNER',
      category: 'Loops',
      bugType: 'Off-by-One Loop Error',
      problemStatement:
        'Fix `sumToN(int n)` so it returns the sum of all integers from `1` through `n` inclusive.',
      className: 'Solution',
      methodName: 'sumToN',
      returnType: 'int',
      paramTypes: ['int'],
      starterCode: `public class Solution {
  public static int sumToN(int n) {
    int total = 0;
    for (int i = 1; i < n; i++) {
      total += i;
    }
    return total;
  }
}`,
      hints: [
        'Trace `n = 4` with `i < n`: `i` takes values 1, 2, 3 and misses 4.',
        'Change the loop condition so `n` is included.',
        'Replace `i < n` with `i <= n` on line 4.',
      ],
      relatedTopicId: 'loops-for',
      tokenReward: 40,
      testCases: [
        { id: 't5-1', label: 'Sum 1..4', args: [4], expected: 10, isExample: true },
        { id: 't5-2', label: 'Sum 1..10', args: [10], expected: 55, isExample: true },
        { id: 't5-3', label: 'Sum 1..1', args: [1], expected: 1 },
      ],
    },
  },
  {
    id: 6,
    title: 'Mainframe Blackout',
    environment: 'Computer Laboratory',
    difficulty: 'BEGINNER',
    mode: 'WRITE_CODE',
    timeLimitSec: 320,
    baseTokens: 40,
    storyIntro:
      'Humming server racks line the room. A damaged CRT screen blinks beside a locked cabinet and a spiral notebook.',
    mysterySummary:
      'Extract the digit sum of the server boot key to bypass the computer lab exit lock.',
    doorStyle: 'METAL',
    palette: {
      wall: '#DCE6F2',
      wallSecondary: '#C5D5E8',
      floor: '#64748B',
      floorLine: '#475569',
      trim: '#1E293B',
      door: '#3B82F6',
      doorFrame: '#0F172A',
      accent: '#2563EB',
    },
    roomObjects: [
      {
        id: 'cmp-notebook',
        name: 'Spiral Notebook',
        kind: 'BOOK',
        x: 17,
        y: 59,
        width: 12,
        height: 10,
        inspectionTitle: 'Lab Notebook',
        inspectionText:
          'Handwritten tip: "Use `n % 10` to read the last digit and `n /= 10` to peel it off."',
        clueTitle: 'Digit Peeling Trick',
        clueText: 'Loop `while (n > 0)` adding `n % 10`, then divide `n = n / 10`.',
      },
      {
        id: 'cmp-cabinet',
        name: 'Server Cabinet',
        kind: 'CABINET',
        x: 78,
        y: 35,
        width: 15,
        height: 36,
        opensContainer: true,
        inspectionTitle: 'Locked Server Cabinet',
        inspectionText:
          'You pry open the latch. A sticker inside reads: "Example boot key 428 -> 4+2+8 = 14."',
        clueTitle: 'Sample Check',
        clueText: 'Input `428` must return `14`.',
      },
      {
        id: 'cmp-terminal',
        name: 'Damaged CRT Computer',
        kind: 'COMPUTER',
        x: 37,
        y: 48,
        width: 16,
        height: 16,
        isTerminal: true,
        inspectionTitle: 'Lab Mainframe Terminal',
        inspectionText: 'Write `digitSum(int n)` to compute the exit access code.',
      },
    ],
    challenge: {
      id: 'chal-6',
      levelId: 6,
      title: 'Boot Key Digit Sum',
      mode: 'WRITE_CODE',
      difficulty: 'BEGINNER',
      category: 'Loops',
      problemStatement:
        'Write `digitSum(int n)` that takes a non-negative integer `n` and returns the sum of all its digits.',
      className: 'Solution',
      methodName: 'digitSum',
      returnType: 'int',
      paramTypes: ['int'],
      starterCode: `public class Solution {
  public static int digitSum(int n) {
    int sum = 0;
    // Extract and add each digit of n
    return sum;
  }
}`,
      hints: [
        'Use a `while (n > 0)` loop.',
        'Inside the loop, `n % 10` gives the rightmost digit.',
        'Add `n % 10` to `sum`, then set `n = n / 10;` on each iteration.',
      ],
      relatedTopicId: 'loops-while',
      tokenReward: 40,
      testCases: [
        { id: 't6-1', label: 'Key 428', args: [428], expected: 14, isExample: true },
        { id: 't6-2', label: 'Key 9075', args: [9075], expected: 21, isExample: true },
        { id: 't6-3', label: 'Zero key 0', args: [0], expected: 0 },
      ],
    },
  },
  {
    id: 7,
    title: 'Crimson Manor Parlor',
    environment: 'Locked Mansion',
    difficulty: 'BEGINNER',
    mode: 'DEBUG',
    timeLimitSec: 320,
    baseTokens: 45,
    storyIntro:
      'Velvet curtains frame a grand manor door. The mantelpiece mechanism needs the highest lock pin from an array of brass tumblers.',
    mysterySummary:
      'The manor security method crashes with an ArrayIndexOutOfBoundsException because of `<=`.',
    doorStyle: 'ORNATE',
    palette: {
      wall: '#F3DFDC',
      wallSecondary: '#E3C2BE',
      floor: '#7F4F3A',
      floorLine: '#5E3828',
      trim: '#4A1D1F',
      door: '#8E3538',
      doorFrame: '#451416',
      accent: '#B91C1C',
    },
    roomObjects: [
      {
        id: 'man-clock',
        name: 'Grandfather Clock',
        kind: 'CLOCK',
        x: 13,
        y: 26,
        width: 12,
        height: 44,
        inspectionTitle: 'Grandfather Clock',
        inspectionText:
          'Tucked behind the clock pendulum is a brass tag: "Arrays start at 0 and end at length - 1!"',
        clueTitle: 'Array Bounds Clue',
        clueText: 'Change `i <= pins.length` to `i < pins.length`.',
      },
      {
        id: 'man-painting',
        name: 'Gilded Portrait',
        kind: 'PAINTING',
        x: 68,
        y: 24,
        width: 16,
        height: 16,
        inspectionTitle: 'Manor Portrait',
        inspectionText:
          'An engraving on the frame reads: "Start `max` at `pins[0]`, not `0`, in case pins are negative!"',
        clueTitle: 'Negative Safe Max',
        clueText: 'Initialize `int max = pins[0];` so negative numbers also work.',
      },
      {
        id: 'man-terminal',
        name: 'Mantelpiece Lock',
        kind: 'TERMINAL',
        x: 38,
        y: 52,
        width: 13,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Ornate Lock Panel',
        inspectionText: 'Fix the array scan bug to release the mansion door.',
      },
    ],
    challenge: {
      id: 'chal-7',
      levelId: 7,
      title: 'Fix the Tumbler Array Scan',
      mode: 'DEBUG',
      difficulty: 'BEGINNER',
      category: 'Arrays',
      bugType: 'ArrayIndexOutOfBounds & Initialization Error',
      problemStatement:
        'Fix `maxPin(int[] pins)` so it safely returns the largest integer in the non-empty array `pins`.',
      className: 'Solution',
      methodName: 'maxPin',
      returnType: 'int',
      paramTypes: ['int[]'],
      starterCode: `public class Solution {
  public static int maxPin(int[] pins) {
    int max = 0;
    for (int i = 0; i <= pins.length; i++) {
      if (pins[i] > max) {
        max = pins[i];
      }
    }
    return max;
  }
}`,
      hints: [
        'Valid array indices go from `0` to `pins.length - 1`.',
        'What happens if all elements in `pins` are negative (e.g. `{-5, -2, -9}`)?',
        'Set `int max = pins[0];` and use `i < pins.length`.',
      ],
      relatedTopicId: 'arrays-1d',
      tokenReward: 45,
      testCases: [
        { id: 't7-1', label: 'Mixed pins', args: [[3, 9, 4, 7]], expected: 9, isExample: true },
        { id: 't7-2', label: 'Negative pins', args: [[-12, -4, -19]], expected: -4, isExample: true },
        { id: 't7-3', label: 'Single pin', args: [[42]], expected: 42 },
      ],
    },
  },
  {
    id: 8,
    title: 'Sub-Level Vault 8',
    environment: 'Underground Research Facility',
    difficulty: 'INTERMEDIATE',
    mode: 'WRITE_CODE',
    timeLimitSec: 340,
    baseTokens: 50,
    storyIntro:
      'Heavy steel bulkheads seal off Sub-Level 8. A bio-monitor asks how many sensors in the array exceed the alert threshold.',
    mysterySummary:
      'Count all readings strictly greater than `limit` to stabilize the airlock.',
    doorStyle: 'METAL',
    palette: {
      wall: '#D3D9DE',
      wallSecondary: '#BCC5CD',
      floor: '#4B5563',
      floorLine: '#374151',
      trim: '#1F2937',
      door: '#6B7280',
      doorFrame: '#111827',
      accent: '#0D9488',
    },
    roomObjects: [
      {
        id: 'ug-flask',
        name: 'Cryo Canister',
        kind: 'FLASK',
        x: 16,
        y: 52,
        width: 12,
        height: 18,
        inspectionTitle: 'Cryo Sample Canister',
        inspectionText:
          'A frosty tag says: "Only readings STRICTLY greater than `limit` trigger an alert (`val > limit`)."',
        clueTitle: 'Strict Comparison',
        clueText: 'Use `>` rather than `>=` when counting readings above the limit.',
      },
      {
        id: 'ug-drawer',
        name: 'Fuse Box',
        kind: 'DRAWER',
        x: 78,
        y: 38,
        width: 13,
        height: 16,
        opensContainer: true,
        inspectionTitle: 'Bulkhead Fuse Box',
        inspectionText:
          'Inside the fuse panel: "Enhanced for-each loop `for (int v : readings)` keeps the scan clean."',
        clueTitle: 'Loop Pattern',
        clueText: 'Initialize `int count = 0;` and increment when `v > limit`.',
      },
      {
        id: 'ug-terminal',
        name: 'Biometric Console',
        kind: 'TERMINAL',
        x: 36,
        y: 49,
        width: 14,
        height: 15,
        isTerminal: true,
        inspectionTitle: 'Airlock Diagnostic Console',
        inspectionText: 'Implement `countAlerts` to cycle the steel bulkhead.',
      },
    ],
    challenge: {
      id: 'chal-8',
      levelId: 8,
      title: 'Sensor Alert Counter',
      mode: 'WRITE_CODE',
      difficulty: 'INTERMEDIATE',
      category: 'Arrays',
      problemStatement:
        'Write `countAlerts(int[] readings, int limit)` that returns how many numbers in `readings` are strictly greater than `limit`.',
      className: 'Solution',
      methodName: 'countAlerts',
      returnType: 'int',
      paramTypes: ['int[]', 'int'],
      starterCode: `public class Solution {
  public static int countAlerts(int[] readings, int limit) {
    // Count values strictly greater than limit
    return 0;
  }
}`,
      hints: [
        'Declare a counter variable starting at `0`.',
        'Loop through every value `v` in `readings`.',
        'If `v > limit`, increment `count++`, then return `count`.',
      ],
      relatedTopicId: 'arrays-enhanced-for',
      tokenReward: 50,
      testCases: [
        { id: 't8-1', label: 'Limit 50', args: [[20, 55, 50, 81, 12], 50], expected: 2, isExample: true },
        { id: 't8-2', label: 'None above', args: [[10, 20, 30], 40], expected: 0, isExample: true },
        { id: 't8-3', label: 'All above', args: [[9, 8, 7], 5], expected: 3 },
      ],
    },
  },
  {
    id: 9,
    title: 'Suite 909 Keycard',
    environment: 'Mysterious Hotel Room',
    difficulty: 'INTERMEDIATE',
    mode: 'DEBUG',
    timeLimitSec: 340,
    baseTokens: 50,
    storyIntro:
      'A vintage keycard reader blinks red beside Suite 909’s door. The concierge left an encrypted guest code on the bedside table.',
    mysterySummary:
      'The keycard checker compares Strings with `==` instead of `.equals()` and ignores uppercase/lowercase.',
    doorStyle: 'WOOD',
    palette: {
      wall: '#F6E8D7',
      wallSecondary: '#E7D1B7',
      floor: '#9F6B54',
      floorLine: '#7E4F3B',
      trim: '#5C3022',
      door: '#A64B3A',
      doorFrame: '#4D221A',
      accent: '#C2410C',
    },
    roomObjects: [
      {
        id: 'hot-lamp',
        name: 'Bedside Note',
        kind: 'NOTE',
        x: 20,
        y: 58,
        width: 12,
        height: 10,
        inspectionTitle: 'Room Service Tray Note',
        inspectionText:
          'Written in cursive: "Master passphrase is `OPEN909` regardless of capitalization!"',
        clueTitle: 'Case Insensitivity',
        clueText: 'Compare strings with `.equalsIgnoreCase("OPEN909")` or normalize with `.toUpperCase().equals("OPEN909")`.',
      },
      {
        id: 'hot-chest',
        name: 'Luggage Trunk',
        kind: 'CHEST',
        x: 72,
        y: 66,
        width: 17,
        height: 14,
        opensContainer: true,
        inspectionTitle: 'Vintage Suitcase',
        inspectionText:
          'Inside the suitcase is a Java manual page bookmarked at "Never compare Strings with == in Java!"',
        clueTitle: 'String Equality Bug',
        clueText: 'Replace `code == "OPEN909"` with `code.equalsIgnoreCase("OPEN909")`.',
      },
      {
        id: 'hot-terminal',
        name: 'Keycard Encoder',
        kind: 'TERMINAL',
        x: 39,
        y: 48,
        width: 13,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Suite Keycard Terminal',
        inspectionText: 'Fix the String comparison bug to encode the escape keycard.',
      },
    ],
    challenge: {
      id: 'chal-9',
      levelId: 9,
      title: 'Fix the Keycard Passphrase',
      mode: 'DEBUG',
      difficulty: 'INTERMEDIATE',
      category: 'Strings',
      bugType: 'String Reference Comparison (==)',
      problemStatement:
        'Fix `verifyKeycard(String input)` so it trims surrounding spaces and returns `true` if the cleaned text matches `"OPEN909"` (case-insensitive), and `false` otherwise.',
      className: 'Solution',
      methodName: 'verifyKeycard',
      returnType: 'boolean',
      paramTypes: ['String'],
      starterCode: `public class Solution {
  public static boolean verifyKeycard(String input) {
    if (input == null) return false;
    String cleaned = input.trim();
    return cleaned == "OPEN909";
  }
}`,
      hints: [
        'In Java, `==` checks object references, not text contents.',
        'Use a String method to compare text ignoring uppercase/lowercase.',
        'Replace `cleaned == "OPEN909"` with `cleaned.equalsIgnoreCase("OPEN909")`.',
      ],
      relatedTopicId: 'strings-methods',
      tokenReward: 50,
      testCases: [
        { id: 't9-1', label: 'Exact match', args: ['OPEN909'], expected: true, isExample: true },
        { id: 't9-2', label: 'Spaces & lowercase', args: ['  open909  '], expected: true, isExample: true },
        { id: 't9-3', label: 'Wrong key', args: ['CLOSE909'], expected: false },
      ],
    },
  },
  {
    id: 10,
    title: 'The Marble Gallery',
    environment: 'Forgotten Museum',
    difficulty: 'INTERMEDIATE',
    mode: 'WRITE_CODE',
    timeLimitSec: 360,
    baseTokens: 55,
    storyIntro:
      'Velvet ropes surround empty marble pedestals. A curator’s plaque reveals the gallery exit code is hidden inside a mirrored artifact name.',
    mysterySummary:
      'Reverse the artifact inscription and extract only uppercase/lowercase letters or check if it is a palindrome.',
    doorStyle: 'ORNATE',
    palette: {
      wall: '#EDEAE4',
      wallSecondary: '#DAD4C8',
      floor: '#C2B8A3',
      floorLine: '#9E937D',
      trim: '#57534E',
      door: '#78716C',
      doorFrame: '#292524',
      accent: '#B45309',
    },
    roomObjects: [
      {
        id: 'mus-plaque',
        name: 'Gallery Plaque',
        kind: 'PLAQUE',
        x: 19,
        y: 35,
        width: 15,
        height: 13,
        inspectionTitle: 'Bronze Gallery Plaque',
        inspectionText:
          'Inscription: "Artifacts that read the same forwards and backwards (ignoring case) are genuine."',
        clueTitle: 'Palindrome Check',
        clueText: 'Lowercase the string, reverse it, and compare with `.equals()`.',
      },
      {
        id: 'mus-book',
        name: 'Curator Ledger',
        kind: 'BOOK',
        x: 72,
        y: 59,
        width: 13,
        height: 11,
        inspectionTitle: 'Curator’s Ledger',
        inspectionText:
          'Margin note: "`StringBuilder(s).reverse().toString()` reverses a String in one line!"',
        clueTitle: 'StringBuilder Helper',
        clueText: 'Normalize `String s = word.toLowerCase();` before reversing.',
      },
      {
        id: 'mus-terminal',
        name: 'Security Pedestal',
        kind: 'TERMINAL',
        x: 41,
        y: 53,
        width: 13,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Museum Security Terminal',
        inspectionText: 'Implement the palindrome artifact validator.',
      },
    ],
    challenge: {
      id: 'chal-10',
      levelId: 10,
      title: 'Artifact Palindrome Lock',
      mode: 'WRITE_CODE',
      difficulty: 'INTERMEDIATE',
      category: 'Strings',
      problemStatement:
        'Write `isMirrorWord(String word)` returning `true` if `word` is a palindrome (reads the same forwards and backwards, case-insensitive), and `false` otherwise.',
      className: 'Solution',
      methodName: 'isMirrorWord',
      returnType: 'boolean',
      paramTypes: ['String'],
      starterCode: `public class Solution {
  public static boolean isMirrorWord(String word) {
    // Check if word reads the same backwards (case-insensitive)
    return false;
  }
}`,
      hints: [
        'First normalize casing with `String lower = word.toLowerCase();`.',
        'You can build the reversed string with `new StringBuilder(lower).reverse().toString()` or a two-pointer loop.',
        'Return `lower.equals(reversed);`.',
      ],
      relatedTopicId: 'strings-builder',
      tokenReward: 55,
      testCases: [
        { id: 't10-1', label: 'Level', args: ['Level'], expected: true, isExample: true },
        { id: 't10-2', label: 'Radar', args: ['Radar'], expected: true, isExample: true },
        { id: 't10-3', label: 'Museum', args: ['Museum'], expected: false },
      ],
    },
  },
  {
    id: 11,
    title: 'Drawer 11-B Dossier',
    environment: 'Secret Archive',
    difficulty: 'INTERMEDIATE',
    mode: 'DEBUG',
    timeLimitSec: 360,
    baseTokens: 55,
    storyIntro:
      'Brass card-catalog drawers stretch to the ceiling. A wax-sealed dossier hides a noisy transmission string containing the vault digits.',
    mysterySummary:
      'The digit extractor loop never appends digits because of a misplaced negation `!` and missing `.toString()`.',
    doorStyle: 'METAL',
    palette: {
      wall: '#E8DFCA',
      wallSecondary: '#D5C7AA',
      floor: '#78624D',
      floorLine: '#5B4938',
      trim: '#3E3125',
      door: '#64748B',
      doorFrame: '#1E293B',
      accent: '#CA8A04',
    },
    roomObjects: [
      {
        id: 'arc-drawer',
        name: 'Catalog Drawer 11-B',
        kind: 'DRAWER',
        x: 16,
        y: 50,
        width: 15,
        height: 17,
        opensContainer: true,
        inspectionTitle: 'Brass Catalog Drawer',
        inspectionText:
          'You pull open Drawer 11-B. A microfilm card states: "Keep ONLY digits (`Character.isDigit(c)`)."',
        clueTitle: 'Filter Condition',
        clueText: 'The code uses `!Character.isDigit(c)` by mistake—it keeps non-digits instead of digits!',
      },
      {
        id: 'arc-scroll',
        name: 'Wax-Sealed Dossier',
        kind: 'SCROLL',
        x: 73,
        y: 59,
        width: 13,
        height: 11,
        inspectionTitle: 'Classified Dossier',
        inspectionText:
          'Note stamped in red ink: "Input `A9B4C2` must return `942`."',
        clueTitle: 'Expected Output',
        clueText: 'Also check the loop bound: `i < code.length()` not `i < code.length() - 1`.',
      },
      {
        id: 'arc-terminal',
        name: 'Microfiche Reader',
        kind: 'TERMINAL',
        x: 39,
        y: 48,
        width: 14,
        height: 15,
        isTerminal: true,
        inspectionTitle: 'Archive Decoder Terminal',
        inspectionText: 'Fix both bugs in `extractDigits` to open the iron archive door.',
      },
    ],
    challenge: {
      id: 'chal-11',
      levelId: 11,
      title: 'Fix the Dossier Digit Extractor',
      mode: 'DEBUG',
      difficulty: 'INTERMEDIATE',
      category: 'Strings & Loops',
      bugType: 'Condition Negation & Loop Bound Error',
      problemStatement:
        'Fix `extractDigits(String code)` so it returns a String containing only the numeric digits from `code` in order.',
      className: 'Solution',
      methodName: 'extractDigits',
      returnType: 'String',
      paramTypes: ['String'],
      starterCode: `public class Solution {
  public static String extractDigits(String code) {
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < code.length() - 1; i++) {
      char c = code.charAt(i);
      if (!Character.isDigit(c)) {
        sb.append(c);
      }
    }
    return sb.toString();
  }
}`,
      hints: [
        'Look at the last character: `i < code.length() - 1` skips the final index!',
        'Look at the `if` condition: `!Character.isDigit(c)` appends letters instead of digits.',
        'Change the loop bound to `i < code.length()` and remove the `!` before `Character.isDigit(c)`.',
      ],
      relatedTopicId: 'strings-builder',
      tokenReward: 55,
      testCases: [
        { id: 't11-1', label: 'Code A9B4C2', args: ['A9B4C2'], expected: '942', isExample: true },
        { id: 't11-2', label: 'Code X7Y0', args: ['X7Y0'], expected: '70', isExample: true },
        { id: 't11-3', label: 'No digits', args: ['SECRET'], expected: '' },
      ],
    },
  },
  {
    id: 12,
    title: 'Platform 12 Departure',
    environment: 'Abandoned Train Station',
    difficulty: 'INTERMEDIATE',
    mode: 'WRITE_CODE',
    timeLimitSec: 360,
    baseTokens: 60,
    storyIntro:
      'A dusty departure board hangs above silent tracks. The station master’s gate unlocks once you count vowels in the destination code.',
    mysterySummary:
      'Count the vowels (`a, e, i, o, u`) in the station sign to compute the signal box code.',
    doorStyle: 'METAL',
    palette: {
      wall: '#D8DEE6',
      wallSecondary: '#C2CCD8',
      floor: '#7D746B',
      floorLine: '#5E564E',
      trim: '#3B4252',
      door: '#4C6A92',
      doorFrame: '#1F2937',
      accent: '#E11D48',
    },
    roomObjects: [
      {
        id: 'trn-clock',
        name: 'Station Clock',
        kind: 'CLOCK',
        x: 16,
        y: 23,
        width: 14,
        height: 14,
        inspectionTitle: 'Stopped Station Clock',
        inspectionText:
          'Painted on the clock rim: "Count all vowels: a, e, i, o, u (both uppercase and lowercase)."',
        clueTitle: 'Vowel List',
        clueText: 'Convert the string to lowercase first so you only check `a, e, i, o, u`.',
      },
      {
        id: 'trn-chest',
        name: 'Ticket Suitcase',
        kind: 'CHEST',
        x: 73,
        y: 66,
        width: 16,
        height: 14,
        opensContainer: true,
        inspectionTitle: 'Leather Suitcase',
        inspectionText:
          'Inside lies a punched ticket: "EXPRESS -> 2 vowels (E, E). NIGHTTRAIN -> 3 vowels (I, A, I)."',
        clueTitle: 'Ticket Examples',
        clueText: 'Iterate each char `c` and check `"aeiou".indexOf(c) >= 0`.',
      },
      {
        id: 'trn-terminal',
        name: 'Signal Box',
        kind: 'TERMINAL',
        x: 40,
        y: 50,
        width: 14,
        height: 15,
        isTerminal: true,
        inspectionTitle: 'Station Signal Terminal',
        inspectionText: 'Write `countVowels` to open the platform gate.',
      },
    ],
    challenge: {
      id: 'chal-12',
      levelId: 12,
      title: 'Signal Box Vowel Counter',
      mode: 'WRITE_CODE',
      difficulty: 'INTERMEDIATE',
      category: 'Strings & Methods',
      problemStatement:
        'Write `countVowels(String route)` that returns the total number of vowels (`a, e, i, o, u`, case-insensitive) in `route`.',
      className: 'Solution',
      methodName: 'countVowels',
      returnType: 'int',
      paramTypes: ['String'],
      starterCode: `public class Solution {
  public static int countVowels(String route) {
    // Return total vowels in route (case-insensitive)
    return 0;
  }
}`,
      hints: [
        'Convert `route` to lowercase with `route.toLowerCase()`.',
        'Loop over each character `char c = lower.charAt(i);`.',
        'Increment a counter if `c == \'a\' || c == \'e\' || c == \'i\' || c == \'o\' || c == \'u\'`.',
      ],
      relatedTopicId: 'methods-definition',
      tokenReward: 60,
      testCases: [
        { id: 't12-1', label: 'EXPRESS', args: ['EXPRESS'], expected: 2, isExample: true },
        { id: 't12-2', label: 'NightTrain', args: ['NightTrain'], expected: 3, isExample: true },
        { id: 't12-3', label: 'Rhythm', args: ['Rhythm'], expected: 0 },
      ],
    },
  },
  {
    id: 13,
    title: 'Pendulum Gear Lock',
    environment: "Clockmaker's Workshop",
    difficulty: 'INTERMEDIATE',
    mode: 'DEBUG',
    timeLimitSec: 380,
    baseTokens: 60,
    storyIntro:
      'Brass cogs tick along wooden walls. The workshop gear lock expects the factorial of the master gear teeth count.',
    mysterySummary:
      'A missing base case and wrong return multiplier break the recursive gear factorial function.',
    doorStyle: 'WOOD',
    palette: {
      wall: '#F0DEC4',
      wallSecondary: '#DFC49E',
      floor: '#8E623E',
      floorLine: '#6B472B',
      trim: '#4A2F1B',
      door: '#9A6338',
      doorFrame: '#412816',
      accent: '#B45309',
    },
    roomObjects: [
      {
        id: 'clk-clock',
        name: 'Master Pendulum',
        kind: 'CLOCK',
        x: 14,
        y: 26,
        width: 13,
        height: 36,
        inspectionTitle: 'Pendulum Case',
        inspectionText:
          'Engraved on the brass weight: "0! = 1 and 1! = 1. Every factorial stops at n <= 1."',
        clueTitle: 'Recursion Base Case',
        clueText: 'Base case must return `1` when `n <= 1`, not `0`!',
      },
      {
        id: 'clk-drawer',
        name: 'Jeweler Bench Drawer',
        kind: 'DRAWER',
        x: 72,
        y: 62,
        width: 16,
        height: 14,
        opensContainer: true,
        inspectionTitle: 'Workbench Drawer',
        inspectionText:
          'Inside sits a brass gear card: "5! = 5 * 4 * 3 * 2 * 1 = 120."',
        clueTitle: 'Multiplier Clue',
        clueText: 'Multiply `n * gearFactorial(n - 1)` instead of adding.',
      },
      {
        id: 'clk-terminal',
        name: 'Gear Controller',
        kind: 'TERMINAL',
        x: 38,
        y: 50,
        width: 14,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Clockwork Console',
        inspectionText: 'Repair the recursive gear calculator to unlock the workshop.',
      },
    ],
    challenge: {
      id: 'chal-13',
      levelId: 13,
      title: 'Fix the Recursive Gear Factorial',
      mode: 'DEBUG',
      difficulty: 'INTERMEDIATE',
      category: 'Methods & Recursion',
      bugType: 'Base Case & Operator Error',
      problemStatement:
        'Fix `gearFactorial(int n)` so it returns `n!` (e.g. `5! = 120`, `0! = 1`).',
      className: 'Solution',
      methodName: 'gearFactorial',
      returnType: 'int',
      paramTypes: ['int'],
      starterCode: `public class Solution {
  public static int gearFactorial(int n) {
    if (n <= 1) {
      return 0;
    }
    return n + gearFactorial(n - 1);
  }
}`,
      hints: [
        'Returning `0` in the base case makes the entire product `0` (or breaks addition).',
        'Factorial multiplies `n` by `(n - 1)!`.',
        'Return `1` when `n <= 1`, and `return n * gearFactorial(n - 1);`.',
      ],
      relatedTopicId: 'methods-recursion',
      tokenReward: 60,
      testCases: [
        { id: 't13-1', label: '5!', args: [5], expected: 120, isExample: true },
        { id: 't13-2', label: '0!', args: [0], expected: 1, isExample: true },
        { id: 't13-3', label: '6!', args: [6], expected: 720 },
      ],
    },
  },
  {
    id: 14,
    title: 'Starlight Astrolabe',
    environment: 'Observatory Dome',
    difficulty: 'INTERMEDIATE',
    mode: 'WRITE_CODE',
    timeLimitSec: 380,
    baseTokens: 65,
    storyIntro:
      'Through the glass dome, constellations glint above a brass telescope. The hatch door aligns only when the star-brightness array is reversed.',
    mysterySummary:
      'Reverse an array of star magnitudes in-place or into a new array to align the astrolabe.',
    doorStyle: 'METAL',
    palette: {
      wall: '#D8E1EE',
      wallSecondary: '#B9C9DF',
      floor: '#475569',
      floorLine: '#334155',
      trim: '#1E293B',
      door: '#4F6D9A',
      doorFrame: '#0F172A',
      accent: '#0284C7',
    },
    roomObjects: [
      {
        id: 'obs-scope',
        name: 'Brass Telescope',
        kind: 'TELESCOPE',
        x: 14,
        y: 35,
        width: 18,
        height: 30,
        inspectionTitle: 'Refracting Telescope',
        inspectionText:
          'You peer through the lens. Etched on the glass: "Flip the sequence from back to front: `{1, 4, 9}` -> `{9, 4, 1}`."',
        clueTitle: 'Sequence Flip',
        clueText: 'Create `int[] res = new int[arr.length];` and copy `res[i] = arr[arr.length - 1 - i]`.',
      },
      {
        id: 'obs-book',
        name: 'Star Almanac',
        kind: 'BOOK',
        x: 74,
        y: 59,
        width: 13,
        height: 11,
        inspectionTitle: 'Celestial Logbook',
        inspectionText:
          'Bookmark note: "Do not mutate unexpectedly if creating a fresh array `res` is cleaner!"',
        clueTitle: 'Index Formula',
        clueText: 'Index `0` receives `arr[len - 1]`, index `1` receives `arr[len - 2]`, etc.',
      },
      {
        id: 'obs-terminal',
        name: 'Astrolabe Console',
        kind: 'TERMINAL',
        x: 39,
        y: 50,
        width: 14,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Astrolabe Alignment Console',
        inspectionText: 'Write `reverseStars(int[] stars)` to unlock the dome hatch.',
      },
    ],
    challenge: {
      id: 'chal-14',
      levelId: 14,
      title: 'Astrolabe Array Reversal',
      mode: 'WRITE_CODE',
      difficulty: 'INTERMEDIATE',
      category: 'Arrays',
      problemStatement:
        'Write `reverseStars(int[] stars)` that returns a new `int[]` array with the elements of `stars` in reverse order.',
      className: 'Solution',
      methodName: 'reverseStars',
      returnType: 'int[]',
      paramTypes: ['int[]'],
      starterCode: `public class Solution {
  public static int[] reverseStars(int[] stars) {
    // Return a new array in reverse order
    return new int[0];
  }
}`,
      hints: [
        'Allocate `int[] rev = new int[stars.length];`.',
        'Loop `i` from `0` to `stars.length - 1`.',
        'Assign `rev[i] = stars[stars.length - 1 - i];` and return `rev`.',
      ],
      relatedTopicId: 'arrays-1d',
      tokenReward: 65,
      testCases: [
        { id: 't14-1', label: 'Three stars', args: [[1, 4, 9]], expected: [9, 4, 1], isExample: true },
        { id: 't14-2', label: 'Four stars', args: [[10, 20, 30, 40]], expected: [40, 30, 20, 10], isExample: true },
        { id: 't14-3', label: 'Single star', args: [[7]], expected: [7] },
      ],
    },
  },
  {
    id: 15,
    title: 'Greenhouse Humidity Trap',
    environment: 'Botanical Conservatory',
    difficulty: 'INTERMEDIATE',
    mode: 'DEBUG',
    timeLimitSec: 380,
    baseTokens: 65,
    storyIntro:
      'Tropical ferns surround a wrought-iron conservatory door. The mist regulator needs the average of valid humidity readings (skipping negative sensor glitches).',
    mysterySummary:
      'The average calculator divides by the total array length instead of the count of valid positive readings.',
    doorStyle: 'GLASS',
    palette: {
      wall: '#DFF0E4',
      wallSecondary: '#C4E2CE',
      floor: '#A38C71',
      floorLine: '#7E6A52',
      trim: '#2D5A3F',
      door: '#3B7A57',
      doorFrame: '#1C3F2B',
      accent: '#15803D',
    },
    roomObjects: [
      {
        id: 'bot-flask',
        name: 'Glass Terrarium',
        kind: 'FLASK',
        x: 18,
        y: 52,
        width: 14,
        height: 18,
        inspectionTitle: 'Orchid Terrarium',
        inspectionText:
          'Humidity tag: "Ignore readings < 0! Only average valid readings (>= 0)."',
        clueTitle: 'Filter Glitches',
        clueText: 'Track `validCount` separately from `readings.length`.',
      },
      {
        id: 'bot-note',
        name: 'Watering Log',
        kind: 'NOTE',
        x: 73,
        y: 58,
        width: 12,
        height: 11,
        inspectionTitle: 'Botanist’s Watering Log',
        inspectionText:
          'Reminder: "If no valid readings exist (`validCount == 0`), return 0 to avoid dividing by zero!"',
        clueTitle: 'Zero Division Guard',
        clueText: 'Return `0` if `validCount == 0`, otherwise `sum / validCount`.',
      },
      {
        id: 'bot-terminal',
        name: 'Humidity Console',
        kind: 'TERMINAL',
        x: 41,
        y: 50,
        width: 13,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Conservatory Mist Console',
        inspectionText: 'Fix the average calculation bug to unlock the conservatory door.',
      },
    ],
    challenge: {
      id: 'chal-15',
      levelId: 15,
      title: 'Fix the Humidity Average',
      mode: 'DEBUG',
      difficulty: 'INTERMEDIATE',
      category: 'Arrays & Logic',
      bugType: 'Denominator Logic & Division by Zero Error',
      problemStatement:
        'Fix `validAverage(int[] readings)` so it computes the integer average (`sum / validCount`) of all readings `>= 0`, returning `0` if none are valid.',
      className: 'Solution',
      methodName: 'validAverage',
      returnType: 'int',
      paramTypes: ['int[]'],
      starterCode: `public class Solution {
  public static int validAverage(int[] readings) {
    int sum = 0;
    for (int r : readings) {
      if (r >= 0) {
        sum += r;
      }
    }
    return sum / readings.length;
  }
}`,
      hints: [
        'Suppose `readings = {60, -1, 80}`: the valid readings are 60 and 80 (count = 2), not 3!',
        'Add an `int count = 0;` variable and increment it when `r >= 0`.',
        'Before dividing, check `if (count == 0) return 0;` then `return sum / count;`.',
      ],
      relatedTopicId: 'arrays-enhanced-for',
      tokenReward: 65,
      testCases: [
        { id: 't15-1', label: 'With glitch -1', args: [[60, -1, 80]], expected: 70, isExample: true },
        { id: 't15-2', label: 'All valid', args: [[40, 50, 60]], expected: 50, isExample: true },
        { id: 't15-3', label: 'All glitches', args: [[-5, -2]], expected: 0 },
      ],
    },
  },
  {
    id: 16,
    title: 'Frequency 104.5 MHz',
    environment: 'Radio Broadcast Booth',
    difficulty: 'INTERMEDIATE',
    mode: 'WRITE_CODE',
    timeLimitSec: 400,
    baseTokens: 70,
    storyIntro:
      'An ON AIR sign glows warmly over an analog mixing desk. A tape reel repeats a sequence of frequency bands with one unique signal.',
    mysterySummary:
      'Use a HashMap or frequency count to find the single most frequent broadcast code.',
    doorStyle: 'WOOD',
    palette: {
      wall: '#EAE0D5',
      wallSecondary: '#D8C7B4',
      floor: '#5C5552',
      floorLine: '#403B39',
      trim: '#2D2A29',
      door: '#8D493A',
      doorFrame: '#2D1A15',
      accent: '#DC2626',
    },
    roomObjects: [
      {
        id: 'rad-radio',
        name: 'Transmitter Deck',
        kind: 'RADIO',
        x: 16,
        y: 48,
        width: 17,
        height: 16,
        inspectionTitle: 'Broadcast Mixing Desk',
        inspectionText:
          'Tape label: "Find the integer that appears MOST often in the signal array."',
        clueTitle: 'Frequency Mode',
        clueText: 'Count occurrences with `HashMap<Integer, Integer>` and track the key with highest count.',
      },
      {
        id: 'rad-note',
        name: 'DJ Logsheet',
        kind: 'NOTE',
        x: 74,
        y: 59,
        width: 12,
        height: 11,
        inspectionTitle: 'Frequency Logsheet',
        inspectionText:
          'Example scribbled on the pad: `[4, 7, 4, 2, 4, 7]` -> `4` appears 3 times.',
        clueTitle: 'Map Helper',
        clueText: 'Use `map.put(n, map.getOrDefault(n, 0) + 1);`.',
      },
      {
        id: 'rad-terminal',
        name: 'Studio Terminal',
        kind: 'TERMINAL',
        x: 40,
        y: 50,
        width: 14,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Transmitter Lock Terminal',
        inspectionText: 'Write `dominantSignal(int[] bands)` to unlock the soundproof door.',
      },
    ],
    challenge: {
      id: 'chal-16',
      levelId: 16,
      title: 'Dominant Radio Frequency',
      mode: 'WRITE_CODE',
      difficulty: 'INTERMEDIATE',
      category: 'Collections (HashMap)',
      problemStatement:
        'Write `dominantSignal(int[] bands)` that returns the integer that appears most frequently in the non-empty array `bands`.',
      className: 'Solution',
      methodName: 'dominantSignal',
      returnType: 'int',
      paramTypes: ['int[]'],
      starterCode: `import java.util.HashMap;

public class Solution {
  public static int dominantSignal(int[] bands) {
    // Return the most frequent number in bands
    return -1;
  }
}`,
      hints: [
        'Use `HashMap<Integer, Integer> counts = new HashMap<>();`.',
        'For each `int b : bands`, update `counts.put(b, counts.getOrDefault(b, 0) + 1);`.',
        'Track `bestVal` and `bestCount` as you update the map.',
      ],
      relatedTopicId: 'collections-hashmap',
      tokenReward: 70,
      testCases: [
        { id: 't16-1', label: 'Band 4 dominates', args: [[2, 4, 7, 4, 4, 7]], expected: 4, isExample: true },
        { id: 't16-2', label: 'Band 10 dominates', args: [[5, 10, 10, 5, 10]], expected: 10, isExample: true },
        { id: 't16-3', label: 'Single band', args: [[99]], expected: 99 },
      ],
    },
  },
  {
    id: 17,
    title: 'Ballast Pressure Crisis',
    environment: 'Submarine Control Bay',
    difficulty: 'INTERMEDIATE',
    mode: 'DEBUG',
    timeLimitSec: 400,
    baseTokens: 70,
    storyIntro:
      'Riveted steel plates creak under ocean pressure. The ballast hatch unlocks only when a custom `ValveLock` class tracks pressure correctly.',
    mysterySummary:
      'The `ValveLock` constructor forgets `this.pressure = pressure`, leaving the field at `0`.',
    doorStyle: 'METAL',
    palette: {
      wall: '#CBD7E0',
      wallSecondary: '#B2C3D0',
      floor: '#4B5A67',
      floorLine: '#323E48',
      trim: '#1E293B',
      door: '#526577',
      doorFrame: '#0F172A',
      accent: '#0EA5E9',
    },
    roomObjects: [
      {
        id: 'sub-valve',
        name: 'Brass Valve Wheel',
        kind: 'VALVE',
        x: 17,
        y: 46,
        width: 14,
        height: 16,
        inspectionTitle: 'Main Ballast Valve',
        inspectionText:
          'Stamped on the wheel: "Constructor parameter `pressure` is shadowing the class field!"',
        clueTitle: 'Variable Shadowing',
        clueText: 'Inside the constructor, write `this.pressure = pressure;` so the field actually updates.',
      },
      {
        id: 'sub-plaque',
        name: 'Depth Gauge',
        kind: 'PLAQUE',
        x: 74,
        y: 34,
        width: 14,
        height: 14,
        inspectionTitle: 'Depth Pressure Gauge',
        inspectionText:
          'Calibration note: "Safe ballast release returns `pressure + boost` when `boost > 0`."',
        clueTitle: 'OOP Field Access',
        clueText: 'Ensure `this.pressure` is initialized in `ValveLock(int pressure)`.',
      },
      {
        id: 'sub-terminal',
        name: 'Ballast Console',
        kind: 'TERMINAL',
        x: 39,
        y: 50,
        width: 14,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Submarine Ballast Terminal',
        inspectionText: 'Fix the `ValveLock` OOP class bug to unseal the watertight hatch.',
      },
    ],
    challenge: {
      id: 'chal-17',
      levelId: 17,
      title: 'Fix the ValveLock Constructor',
      mode: 'DEBUG',
      difficulty: 'INTERMEDIATE',
      category: 'Classes and Objects',
      bugType: 'Field Shadowing Error',
      problemStatement:
        'The `ValveLock` class constructor assigns `pressure = pressure;` instead of `this.pressure = pressure;`. Fix the class so `testValve(int initial, int boost)` returns `initial + boost`.',
      className: 'Solution',
      methodName: 'testValve',
      returnType: 'int',
      paramTypes: ['int', 'int'],
      starterCode: `class ValveLock {
  int pressure;
  ValveLock(int pressure) {
    pressure = pressure;
  }
  int total(int boost) {
    return this.pressure + boost;
  }
}

public class Solution {
  public static int testValve(int initial, int boost) {
    ValveLock v = new ValveLock(initial);
    return v.total(boost);
  }
}`,
      hints: [
        'In `ValveLock(int pressure)`, the parameter name matches the field name.',
        'Without `this.`, `pressure = pressure;` only assigns the parameter to itself.',
        'Change line 4 to `this.pressure = pressure;`.',
      ],
      relatedTopicId: 'oop-classes',
      tokenReward: 70,
      testCases: [
        { id: 't17-1', label: '30 + 15', args: [30, 15], expected: 45, isExample: true },
        { id: 't17-2', label: '100 + 25', args: [100, 25], expected: 125, isExample: true },
        { id: 't17-3', label: '50 + 0', args: [50, 0], expected: 50 },
      ],
    },
  },
  {
    id: 18,
    title: 'Elixir of Caesar',
    environment: "Alchemist's Cellar",
    difficulty: 'INTERMEDIATE',
    mode: 'WRITE_CODE',
    timeLimitSec: 420,
    baseTokens: 75,
    storyIntro:
      'Stone arches shelter glowing potion racks. A parchment scroll bears a Caesar-shifted spell protecting the cellar door.',
    mysterySummary:
      'Shift every lowercase letter forward by `shift` positions wrapping around `a-z`.',
    doorStyle: 'STONE',
    palette: {
      wall: '#DCD4CB',
      wallSecondary: '#C5B9AC',
      floor: '#786D63',
      floorLine: '#574E46',
      trim: '#3D352E',
      door: '#855E42',
      doorFrame: '#3D2B1F',
      accent: '#9333EA',
    },
    roomObjects: [
      {
        id: 'alc-scroll',
        name: 'Cipher Parchment',
        kind: 'SCROLL',
        x: 18,
        y: 56,
        width: 14,
        height: 12,
        inspectionTitle: 'Alchemist’s Cipher',
        inspectionText:
          'Formula: `char shifted = (char) (\'a\' + (c - \'a\' + shift) % 26);` for lowercase letters.',
        clueTitle: 'Wrap-Around Formula',
        clueText: 'Subtract `\'a\'`, add `shift`, modulo `26`, then add `\'a\'` back.',
      },
      {
        id: 'alc-flask',
        name: 'Violet Vial',
        kind: 'FLASK',
        x: 74,
        y: 55,
        width: 12,
        height: 15,
        inspectionTitle: 'Potion Rack',
        inspectionText:
          'Tag on the cork: "Leave spaces or non-letter symbols unchanged."',
        clueTitle: 'Non-Letter Preservation',
        clueText: 'Only shift when `c >= \'a\' && c <= \'z\'`.',
      },
      {
        id: 'alc-terminal',
        name: 'Rune Dial',
        kind: 'TERMINAL',
        x: 40,
        y: 49,
        width: 14,
        height: 15,
        isTerminal: true,
        inspectionTitle: 'Cellar Rune Console',
        inspectionText: 'Write `caesarShift` to break the alchemical seal.',
      },
    ],
    challenge: {
      id: 'chal-18',
      levelId: 18,
      title: 'Alchemist Caesar Cipher',
      mode: 'WRITE_CODE',
      difficulty: 'INTERMEDIATE',
      category: 'Strings & Algorithms',
      problemStatement:
        'Write `caesarShift(String text, int shift)` that shifts every lowercase letter (`a`–`z`) forward by `shift` places (wrapping past `z` back to `a`) and leaves all other characters unchanged.',
      className: 'Solution',
      methodName: 'caesarShift',
      returnType: 'String',
      paramTypes: ['String', 'int'],
      starterCode: `public class Solution {
  public static String caesarShift(String text, int shift) {
    // Shift lowercase letters a-z by shift
    return "";
  }
}`,
      hints: [
        'Use a `StringBuilder` to collect each processed character.',
        'If `c >= \'a\' && c <= \'z\'`, wrap using `(c - \'a\' + shift) % 26`.',
        'Cast back to `(char) (\'a\' + (c - \'a\' + shift) % 26)`.',
      ],
      relatedTopicId: 'operators-arithmetic',
      tokenReward: 75,
      testCases: [
        { id: 't18-1', label: 'abc + 3', args: ['abc', 3], expected: 'def', isExample: true },
        { id: 't18-2', label: 'xyz + 2', args: ['xyz', 2], expected: 'zab', isExample: true },
        { id: 't18-3', label: 'key 9 + 1', args: ['key 9', 1], expected: 'lfz 9' },
      ],
    },
  },
  {
    id: 19,
    title: 'UV Canvas Restoration',
    environment: "Art Restorer's Studio",
    difficulty: 'INTERMEDIATE',
    mode: 'DEBUG',
    timeLimitSec: 420,
    baseTokens: 75,
    storyIntro:
      'Easels and pigment jars fill the sunlit studio. A hidden UV sketch shows a corrupt array of pigment codes with noisy text entries.',
    mysterySummary:
      'The `try/catch` parser crashes instead of skipping invalid pigment strings.',
    doorStyle: 'WOOD',
    palette: {
      wall: '#F5EFE6',
      wallSecondary: '#E6D9C5',
      floor: '#B78E67',
      floorLine: '#8F6A48',
      trim: '#5E402B',
      door: '#9B6B43',
      doorFrame: '#452C19',
      accent: '#D97706',
    },
    roomObjects: [
      {
        id: 'art-painting',
        name: 'UV Sketch Canvas',
        kind: 'PAINTING',
        x: 16,
        y: 30,
        width: 17,
        height: 22,
        inspectionTitle: 'Underpainting Sketch',
        inspectionText:
          'Under UV light, hidden text reads: "Wrap `Integer.parseInt` INSIDE the `for` loop’s `try/catch`, not outside!"',
        clueTitle: 'Try-Catch Scope',
        clueText: 'If `try` wraps the whole `for` loop, one bad string stops the rest of the array!',
      },
      {
        id: 'art-chest',
        name: 'Pigment Chest',
        kind: 'CHEST',
        x: 73,
        y: 65,
        width: 16,
        height: 14,
        opensContainer: true,
        inspectionTitle: 'Restorer’s Chest',
        inspectionText:
          'Sample card: `{"12", "XX", "8", "bad"}` should sum to `20`.',
        clueTitle: 'Expected Sum',
        clueText: 'Move `try { ... } catch (Exception e) {}` inside the `for` loop body.',
      },
      {
        id: 'art-terminal',
        name: 'Studio Tablet',
        kind: 'TERMINAL',
        x: 40,
        y: 52,
        width: 13,
        height: 13,
        isTerminal: true,
        inspectionTitle: 'Pigment Analyzer',
        inspectionText: 'Fix the exception handling scope to unseal the studio door.',
      },
    ],
    challenge: {
      id: 'chal-19',
      levelId: 19,
      title: 'Fix the Safe Pigment Parser',
      mode: 'DEBUG',
      difficulty: 'INTERMEDIATE',
      category: 'Exception Handling',
      bugType: 'Try-Catch Loop Scope Error',
      problemStatement:
        'Fix `sumValidCodes(String[] items)` so it parses each valid integer string in `items` and skips any corrupted non-numeric strings.',
      className: 'Solution',
      methodName: 'sumValidCodes',
      returnType: 'int',
      paramTypes: ['String[]'],
      starterCode: `public class Solution {
  public static int sumValidCodes(String[] items) {
    int sum = 0;
    try {
      for (String s : items) {
        sum += Integer.parseInt(s);
      }
    } catch (Exception e) {
      return sum;
    }
    return sum;
  }
}`,
      hints: [
        'Currently, when `"XX"` throws an exception, the `catch` exits the entire loop early.',
        'Each item needs its own `try / catch` block.',
        'Put `try { sum += Integer.parseInt(s); } catch (Exception e) { }` inside the `for` loop.',
      ],
      relatedTopicId: 'exceptions-try-catch',
      tokenReward: 75,
      testCases: [
        { id: 't19-1', label: 'Mixed array', args: [['12', 'XX', '8', 'bad']], expected: 20, isExample: true },
        { id: 't19-2', label: 'All valid', args: [['5', '10', '15']], expected: 30, isExample: true },
        { id: 't19-3', label: 'All corrupt', args: [['A', 'B']], expected: 0 },
      ],
    },
  },
  {
    id: 20,
    title: 'Vault Combination Lock',
    environment: 'Bank Vault Antechamber',
    difficulty: 'ADVANCED',
    mode: 'WRITE_CODE',
    timeLimitSec: 440,
    baseTokens: 80,
    storyIntro:
      'Polished marble and steel deposit boxes surround a massive circular vault door. Two lock tumblers must sum to the exact target key.',
    mysterySummary:
      'Solve the classic Two-Sum vault puzzle: find whether any two distinct slots sum to `target`.',
    doorStyle: 'METAL',
    palette: {
      wall: '#E2E4E8',
      wallSecondary: '#CBD0D8',
      floor: '#6D727A',
      floorLine: '#4E5258',
      trim: '#27292E',
      door: '#7E8691',
      doorFrame: '#181A1E',
      accent: '#B45309',
    },
    roomObjects: [
      {
        id: 'bnk-safe',
        name: 'Deposit Box #20',
        kind: 'SAFE',
        x: 16,
        y: 45,
        width: 15,
        height: 18,
        opensContainer: true,
        inspectionTitle: 'Safety Deposit Box #20',
        inspectionText:
          'Note inside: "You cannot add a slot to itself! Indices `i` and `j` must satisfy `i != j`."',
        clueTitle: 'Distinct Indices',
        clueText: 'Use `for (int i = 0; ...)` and `for (int j = i + 1; ...)` or a `HashSet`.',
      },
      {
        id: 'bnk-book',
        name: 'Vault Ledger',
        kind: 'BOOK',
        x: 73,
        y: 58,
        width: 13,
        height: 11,
        inspectionTitle: 'Vault Security Ledger',
        inspectionText:
          'Example entry: `nums = {2, 7, 11, 15}, target = 9` -> `true` (because `2 + 7 = 9`).',
        clueTitle: 'Pair Check',
        clueText: 'Return `true` immediately when `nums[i] + nums[j] == target`.',
      },
      {
        id: 'bnk-terminal',
        name: 'Vault Keypad',
        kind: 'TERMINAL',
        x: 40,
        y: 50,
        width: 14,
        height: 15,
        isTerminal: true,
        inspectionTitle: 'Vault Combination Terminal',
        inspectionText: 'Implement `hasPairSum` to disengage the vault bolts.',
      },
    ],
    challenge: {
      id: 'chal-20',
      levelId: 20,
      title: 'Vault Two-Sum Pair Check',
      mode: 'WRITE_CODE',
      difficulty: 'ADVANCED',
      category: 'Algorithms & Collections',
      problemStatement:
        'Write `hasPairSum(int[] nums, int target)` returning `true` if any two distinct elements (`i != j`) in `nums` add up to `target`, and `false` otherwise.',
      className: 'Solution',
      methodName: 'hasPairSum',
      returnType: 'boolean',
      paramTypes: ['int[]', 'int'],
      starterCode: `public class Solution {
  public static boolean hasPairSum(int[] nums, int target) {
    // Return true if two distinct elements sum to target
    return false;
  }
}`,
      hints: [
        'Use nested loops or a `HashSet<Integer>` of seen values.',
        'With nested loops, start the inner loop at `j = i + 1` so you never pair an element with itself.',
        'If `nums[i] + nums[j] == target`, return `true`. After the loops, return `false`.',
      ],
      relatedTopicId: 'collections-arraylist',
      tokenReward: 80,
      testCases: [
        { id: 't20-1', label: 'Target 9', args: [[2, 7, 11, 15], 9], expected: true, isExample: true },
        { id: 't20-2', label: 'Target 10 (no self-pair)', args: [[5, 1, 3], 10], expected: false, isExample: true },
        { id: 't20-3', label: 'Duplicate 4+4=8', args: [[4, 2, 4], 8], expected: true },
      ],
    },
  },
  {
    id: 21,
    title: 'Subzero Telemetry Outpost',
    environment: 'Mountain Weather Outpost',
    difficulty: 'ADVANCED',
    mode: 'DEBUG',
    timeLimitSec: 440,
    baseTokens: 85,
    storyIntro:
      'Frost rims the outpost windows. An inheritance hierarchy calculates wind-chill overrides, but the subclass method is not overriding properly.',
    mysterySummary:
      'The `ArcticSensor` subclass uses a wrong method signature and misses `super.reading()`.',
    doorStyle: 'METAL',
    palette: {
      wall: '#DCE9F5',
      wallSecondary: '#C0D7EC',
      floor: '#708599',
      floorLine: '#506478',
      trim: '#2C3E50',
      door: '#4B779E',
      doorFrame: '#1A2A3A',
      accent: '#0284C7',
    },
    roomObjects: [
      {
        id: 'mtn-radio',
        name: 'Weather Transceiver',
        kind: 'RADIO',
        x: 17,
        y: 52,
        width: 15,
        height: 15,
        inspectionTitle: 'Mountain Radio',
        inspectionText:
          'Static clears briefly: "Polymorphism requires the SAME method name and parameter list in the subclass!"',
        clueTitle: 'Override Signature',
        clueText: '`ArcticSensor` defined `reading(int extra)` instead of overriding `reading()` with zero parameters.',
      },
      {
        id: 'mtn-note',
        name: 'Thermal Clipboard',
        kind: 'NOTE',
        x: 73,
        y: 58,
        width: 12,
        height: 11,
        inspectionTitle: 'Barometer Log',
        inspectionText:
          'Note: "`ArcticSensor` should double the base sensor reading (`super.reading() * 2`)."',
        clueTitle: 'Super Call',
        clueText: 'Override `int reading()` to return `super.reading() * 2`.',
      },
      {
        id: 'mtn-terminal',
        name: 'Telemetry Terminal',
        kind: 'TERMINAL',
        x: 40,
        y: 49,
        width: 14,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Outpost Telemetry Console',
        inspectionText: 'Fix the polymorphism bug to unfreeze the insulated door.',
      },
    ],
    challenge: {
      id: 'chal-21',
      levelId: 21,
      title: 'Fix Subclass Method Overriding',
      mode: 'DEBUG',
      difficulty: 'ADVANCED',
      category: 'Inheritance & Polymorphism',
      bugType: 'Accidental Overloading Instead of Overriding',
      problemStatement:
        '`ArcticSensor extends Sensor` should override `reading()` to return `super.reading() * 2`. Fix `ArcticSensor` so polymorphic calls return `base * 2`.',
      className: 'Solution',
      methodName: 'readArctic',
      returnType: 'int',
      paramTypes: ['int'],
      starterCode: `class Sensor {
  int base;
  Sensor(int base) { this.base = base; }
  int reading() { return base; }
}

class ArcticSensor extends Sensor {
  ArcticSensor(int base) { super(base); }
  int reading(int unused) {
    return super.reading() * 2;
  }
}

public class Solution {
  public static int readArctic(int base) {
    Sensor s = new ArcticSensor(base);
    return s.reading();
  }
}`,
      hints: [
        'Look at line 9: `reading(int unused)` has an extra parameter, so it overloads rather than overrides `reading()`.',
        'Calling `s.reading()` with no arguments calls the parent `Sensor.reading()` instead.',
        'Change `int reading(int unused)` to `int reading()`.',
      ],
      relatedTopicId: 'oop-polymorphism',
      tokenReward: 85,
      testCases: [
        { id: 't21-1', label: 'Base 15', args: [15], expected: 30, isExample: true },
        { id: 't21-2', label: 'Base -10', args: [-10], expected: -20, isExample: true },
        { id: 't21-3', label: 'Base 0', args: [0], expected: 0 },
      ],
    },
  },
  {
    id: 22,
    title: 'Captain’s Sunken Compass',
    environment: 'Sunken Shipwreck Cabin',
    difficulty: 'ADVANCED',
    mode: 'WRITE_CODE',
    timeLimitSec: 460,
    baseTokens: 85,
    storyIntro:
      'Emerald ocean light filters through a brass porthole. Barnacles encrust the captain’s watertight bulkhead door.',
    mysterySummary:
      'Compress consecutive duplicate compass bearings (Run-Length Encoding) to unlock the sea chest.',
    doorStyle: 'WOOD',
    palette: {
      wall: '#B8D4D8',
      wallSecondary: '#94BAC1',
      floor: '#6D5645',
      floorLine: '#4E3C2F',
      trim: '#2D4F56',
      door: '#7C5A3E',
      doorFrame: '#332418',
      accent: '#0F766E',
    },
    roomObjects: [
      {
        id: 'shp-compass',
        name: 'Brass Compass',
        kind: 'COMPASS',
        x: 18,
        y: 53,
        width: 13,
        height: 13,
        inspectionTitle: 'Captain’s Compass',
        inspectionText:
          'Engraved on the brass lid: "Compress runs like `AAABBC` into `A3B2C1`."',
        clueTitle: 'Run-Length Encoding',
        clueText: 'Count consecutive equal chars and append `<char><count>` to a StringBuilder.',
      },
      {
        id: 'shp-chest',
        name: 'Barnacled Sea Chest',
        kind: 'CHEST',
        x: 72,
        y: 65,
        width: 17,
        height: 14,
        opensContainer: true,
        inspectionTitle: 'Captain’s Sea Chest',
        inspectionText:
          'Inside is a waterproof chart: "If input is empty `""`, return `""`. Don’t forget the final run after the loop!"',
        clueTitle: 'Final Flush Rule',
        clueText: 'Remember to append the last character and its count after the loop ends.',
      },
      {
        id: 'shp-terminal',
        name: 'Bulkhead Dial',
        kind: 'TERMINAL',
        x: 40,
        y: 50,
        width: 14,
        height: 14,
        isTerminal: true,
        inspectionTitle: 'Watertight Door Console',
        inspectionText: 'Implement `compressCourse` to unseal the cabin door.',
      },
    ],
    challenge: {
      id: 'chal-22',
      levelId: 22,
      title: 'Compass Run-Length Encoder',
      mode: 'WRITE_CODE',
      difficulty: 'ADVANCED',
      category: 'Strings & Algorithms',
      problemStatement:
        'Write `compressCourse(String path)` that compresses consecutive repeating characters into `<char><count>` (e.g. `"NNNEES"` -> `"N3E2S1"`). Return `""` for empty input.',
      className: 'Solution',
      methodName: 'compressCourse',
      returnType: 'String',
      paramTypes: ['String'],
      starterCode: `public class Solution {
  public static String compressCourse(String path) {
    if (path == null || path.length() == 0) return "";
    // Compress consecutive characters
    return "";
  }
}`,
      hints: [
        'Track `char current = path.charAt(0);` and `int count = 1;`.',
        'Loop `i` from `1` to `path.length() - 1`: if `path.charAt(i) == current`, increment `count`.',
        'Otherwise append `current` and `count`, reset `current = path.charAt(i)` and `count = 1`. Append the final run after the loop.',
      ],
      relatedTopicId: 'strings-builder',
      tokenReward: 85,
      testCases: [
        { id: 't22-1', label: 'NNNEES', args: ['NNNEES'], expected: 'N3E2S1', isExample: true },
        { id: 't22-2', label: 'WWWW', args: ['WWWW'], expected: 'W4', isExample: true },
        { id: 't22-3', label: 'Empty', args: [''], expected: '' },
      ],
    },
  },
  {
    id: 23,
    title: 'Oscilloscope Logic Gate',
    environment: 'Cybernetics Repair Bay',
    difficulty: 'ADVANCED',
    mode: 'DEBUG',
    timeLimitSec: 460,
    baseTokens: 90,
    storyIntro:
      'A mechanical servo arm hovers above a diagnostic bench. The bay door uses balanced-bracket verification to validate circuit packets.',
    mysterySummary:
      'The bracket validator returns `true` even when unclosed `(` brackets remain at the end.',
    doorStyle: 'METAL',
    palette: {
      wall: '#D8DEE9',
      wallSecondary: '#C3CDDD',
      floor: '#4C566A',
      floorLine: '#3B4252',
      trim: '#2E3440',
      door: '#5E81AC',
      doorFrame: '#1E242E',
      accent: '#2563EB',
    },
    roomObjects: [
      {
        id: 'cyb-comp',
        name: 'Oscilloscope Screen',
        kind: 'COMPUTER',
        x: 16,
        y: 47,
        width: 16,
        height: 16,
        inspectionTitle: 'Diagnostic Oscilloscope',
        inspectionText:
          'Waveform trace: "A packet like `((()` ends with `balance > 0`, which is UNBALANCED!"',
        clueTitle: 'Final Balance Check',
        clueText: 'Return `balance == 0` at the end, not `true` unconditionally.',
      },
      {
        id: 'cyb-drawer',
        name: 'Parts Drawer',
        kind: 'DRAWER',
        x: 73,
        y: 61,
        width: 15,
        height: 14,
        opensContainer: true,
        inspectionTitle: 'Servo Parts Drawer',
        inspectionText:
          'Checklist card: "If `balance` ever drops `< 0`, return `false` immediately! And check `balance == 0` at the end."',
        clueTitle: 'Early Exit & End Check',
        clueText: 'Fix both the `< 0` direction (`(` increments, `)` decrements) and final `return balance == 0;`.',
      },
      {
        id: 'cyb-terminal',
        name: 'Bay Diagnostic Rig',
        kind: 'TERMINAL',
        x: 40,
        y: 50,
        width: 14,
        height: 15,
        isTerminal: true,
        inspectionTitle: 'Cybernetics Terminal',
        inspectionText: 'Fix the packet validator to release the repair bay door.',
      },
    ],
    challenge: {
      id: 'chal-23',
      levelId: 23,
      title: 'Fix Balanced Packet Validator',
      mode: 'DEBUG',
      difficulty: 'ADVANCED',
      category: 'Algorithms & Strings',
      bugType: 'Inverted Counter & Missing Final Check',
      problemStatement:
        'Fix `isBalancedPacket(String s)` so it returns `true` if every `(` has a matching `)` in valid order, and `false` otherwise.',
      className: 'Solution',
      methodName: 'isBalancedPacket',
      returnType: 'boolean',
      paramTypes: ['String'],
      starterCode: `public class Solution {
  public static boolean isBalancedPacket(String s) {
    int balance = 0;
    for (int i = 0; i < s.length(); i++) {
      char c = s.charAt(i);
      if (c == '(') balance--;
      else if (c == ')') balance++;
      if (balance < 0) return false;
    }
    return true;
  }
}`,
      hints: [
        'Notice `(` currently decrements `balance--` which immediately triggers `balance < 0`!',
        'Increment `balance++` on `(` and decrement `balance--` on `)`.',
        'At the end of the loop, return `balance == 0;` instead of `return true;`.',
      ],
      relatedTopicId: 'conditions-if-else',
      tokenReward: 90,
      testCases: [
        { id: 't23-1', label: 'Valid (())()', args: ['(())()'], expected: true, isExample: true },
        { id: 't23-2', label: 'Unclosed ((', args: ['(('], expected: false, isExample: true },
        { id: 't23-3', label: 'Reversed )(', args: [')('], expected: false },
      ],
    },
  },
  {
    id: 24,
    title: "The Architect's Final Chamber",
    environment: "The Architect's Final Chamber",
    difficulty: 'ADVANCED',
    mode: 'WRITE_CODE',
    timeLimitSec: 540,
    baseTokens: 120,
    storyIntro:
      'You stand inside the Architect’s master vault. Golden blueprints cover the walls around the final grand exit door.',
    mysterySummary:
      'Combine everything you learned: sort the cipher shards, remove duplicates, and return the second-largest unique master key (or `-1` if fewer than 2 unique keys exist).',
    doorStyle: 'ORNATE',
    palette: {
      wall: '#F4EBD9',
      wallSecondary: '#E4D3B5',
      floor: '#705A45',
      floorLine: '#524030',
      trim: '#3D2A1A',
      door: '#D97706',
      doorFrame: '#451A03',
      accent: '#B45309',
    },
    roomObjects: [
      {
        id: 'fin-plaque',
        name: 'Master Blueprint',
        kind: 'PLAQUE',
        x: 15,
        y: 28,
        width: 17,
        height: 18,
        inspectionTitle: 'Architect’s Master Blueprint',
        inspectionText:
          'Golden engraving: "Find the SECOND LARGEST DISTINCT integer in the array! Duplicates do not count twice."',
        clueTitle: 'Distinct Second Max',
        clueText: 'Example: `{9, 9, 5, 2}` -> largest is `9`, second largest distinct is `5`.',
      },
      {
        id: 'fin-safe',
        name: 'Golden Cipher Plinth',
        kind: 'SAFE',
        x: 74,
        y: 42,
        width: 15,
        height: 20,
        opensContainer: true,
        inspectionTitle: 'Architect’s Plinth',
        inspectionText:
          'Inside the plinth: "If all numbers are equal (like `{7, 7}`) or length < 2, return `-1`."',
        clueTitle: 'Edge Case Return',
        clueText: 'Track `largest` and `second` or sort with `Arrays.sort(keys)` and walk backwards skipping duplicates.',
      },
      {
        id: 'fin-terminal',
        name: 'Grand Exit Terminal',
        kind: 'TERMINAL',
        x: 39,
        y: 50,
        width: 15,
        height: 15,
        isTerminal: true,
        inspectionTitle: 'Architect’s Grand Lock',
        inspectionText: 'Solve the final Java master challenge to escape CodeScape!',
      },
    ],
    challenge: {
      id: 'chal-24',
      levelId: 24,
      title: 'The Architect’s Second Key',
      mode: 'WRITE_CODE',
      difficulty: 'ADVANCED',
      category: 'Algorithms & Arrays',
      problemStatement:
        'Write `secondLargestUnique(int[] keys)` that returns the second-largest distinct integer in `keys`. If fewer than 2 distinct integers exist, return `-1`.',
      className: 'Solution',
      methodName: 'secondLargestUnique',
      returnType: 'int',
      paramTypes: ['int[]'],
      starterCode: `import java.util.Arrays;

public class Solution {
  public static int secondLargestUnique(int[] keys) {
    // Return second-largest distinct integer, or -1 if none
    return -1;
  }
}`,
      hints: [
        'Sorting `Arrays.sort(keys);` puts the largest number at `keys[keys.length - 1]`.',
        'Walk backwards from `keys.length - 2` down to `0` looking for the first element `< largest`.',
        'Return the first element `keys[i] != largest`; if none is found, return `-1`.',
      ],
      relatedTopicId: 'arrays-enhanced-for',
      tokenReward: 120,
      testCases: [
        { id: 't24-1', label: 'Duplicates {9, 9, 5, 2}', args: [[9, 9, 5, 2]], expected: 5, isExample: true },
        { id: 't24-2', label: 'All equal {7, 7, 7}', args: [[7, 7, 7]], expected: -1, isExample: true },
        { id: 't24-3', label: 'Negatives {-5, -1, -3}', args: [[-5, -1, -3]], expected: -3 },
      ],
    },
  },
];
