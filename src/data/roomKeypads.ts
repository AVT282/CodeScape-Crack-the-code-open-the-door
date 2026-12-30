export interface RoomKeypadConfig {
  levelId: number;
  exitCode: string;
  keypadChars: string[];
  riddle: string;
}

const RAW_ROOM_KEYPADS: Array<{ levelId: number; exitCode: string; decoys: string; riddle: string }> = [
  { levelId: 1, exitCode: 'BOOK', decoys: 'LMPQRSTW', riddle: 'What silent object on the reading table holds the librarian’s notes?' },
  { levelId: 2, exitCode: 'MATH', decoys: 'BCDEGIOP', riddle: 'Perimeter formulas belong to which school subject?' },
  { levelId: 3, exitCode: 'CLUE', decoys: 'ABDFGHJK', riddle: 'What does a detective gather from every drawer and desk?' },
  { levelId: 4, exitCode: 'ATOM', decoys: 'BCEFGIKL', riddle: 'The smallest building block in the science laboratory.' },
  { levelId: 5, exitCode: 'GOLD', decoys: 'ABCEFHIK', riddle: 'Precious metal hidden inside the ancient temple vault.' },
  { levelId: 6, exitCode: 'JAVA', decoys: 'BCDEFKLM', riddle: 'The programming language powering every CodeScape terminal.' },
  { levelId: 7, exitCode: 'DOOR', decoys: 'ABCEFGHJ', riddle: 'Swings on left-side hinges once the secret code is accepted.' },
  { levelId: 8, exitCode: 'CORE', decoys: 'ABDFGHJK', riddle: 'Heart of the underground reactor facility.' },
  { levelId: 9, exitCode: 'ROOM', decoys: 'ABCDEFGH', riddle: 'Check-in number key for this mysterious hotel suite.' },
  { levelId: 10, exitCode: 'VASE', decoys: 'BCDFGHJK', riddle: 'Fragile ceramic relic displayed inside the forgotten museum.' },
  { levelId: 11, exitCode: 'FILE', decoys: 'ABCDGHJK', riddle: 'Classified folder stored inside the secret archive cabinet.' },
  { levelId: 12, exitCode: 'RAIL', decoys: 'BCDEFGHK', riddle: 'Iron track running through the abandoned train station.' },
  { levelId: 13, exitCode: 'STAR', decoys: 'BCDEFGHK', riddle: 'Celestial point mapped through the observatory telescope.' },
  { levelId: 14, exitCode: 'GEAR', decoys: 'BCDFHJKL', riddle: 'Toothed wheel turning inside the clockmaker’s workshop.' },
  { levelId: 15, exitCode: 'LOCK', decoys: 'ABDEFGHM', riddle: 'Keeps the submarine hatch sealed beneath the ocean.' },
  { levelId: 16, exitCode: 'WAVE', decoys: 'BCDFGHJK', riddle: 'Radio signal frequency scanned on the broadcast tower.' },
  { levelId: 17, exitCode: 'LEAF', decoys: 'BCDGHJKM', riddle: 'Botanical specimen thriving in the greenhouse conservatory.' },
  { levelId: 18, exitCode: 'COIN', decoys: 'ABDEFGHJ', riddle: 'Metal token treasured inside the pirate captain’s cabin.' },
  { levelId: 19, exitCode: 'ZERO', decoys: 'ABCDFGHI', riddle: 'Starting index of every array in Java.' },
  { levelId: 20, exitCode: 'PIPE', decoys: 'ABCDFGHL', riddle: 'Steam conduit running along the boiler vault wall.' },
  { levelId: 21, exitCode: 'LAMP', decoys: 'BCDEFGHK', riddle: 'Illuminates the dark cryptography bunker desk.' },
  { levelId: 22, exitCode: 'VOID', decoys: 'ABCEFGHJ', riddle: 'Java keyword for a method that returns nothing.' },
  { levelId: 23, exitCode: 'NODE', decoys: 'ABCFGHIJ', riddle: 'Single link inside the data vault’s structure.' },
  { levelId: 24, exitCode: 'EXIT', decoys: 'ABCDFGHL', riddle: 'Final word that opens the Master Architect’s Vault.' },
];

function deterministicShuffle(chars: string[], seed: number): string[] {
  const arr = [...chars];
  let s = seed * 9301 + 49297;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function getRoomKeypadConfig(levelId: number): RoomKeypadConfig {
  const found = RAW_ROOM_KEYPADS.find((r) => r.levelId === levelId) ?? RAW_ROOM_KEYPADS[0];
  const uniqueChars: string[] = [];
  for (const ch of (found.exitCode + found.decoys + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ').split('')) {
    if (!uniqueChars.includes(ch)) {
      uniqueChars.push(ch);
    }
    if (uniqueChars.length >= 12) break;
  }
  return {
    levelId: found.levelId,
    exitCode: found.exitCode,
    keypadChars: deterministicShuffle(uniqueChars, levelId + 17),
    riddle: found.riddle,
  };
}
