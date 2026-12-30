import type { RoomObjectKind, RoomPalette } from '../types.ts';
import { WRITE_CODE_CHALLENGES } from './modeChallenges.ts';

export interface WriteCodeRoomObjectDef {
  id: string;
  name: string;
  kind: RoomObjectKind;
  x: number;
  y: number;
  width: number;
  height: number;
  opensContainer?: boolean;
  isQuestionObject: boolean;
  inspectionTitle: string;
  inspectionText: string;
}

export interface WriteCodeRoomDef {
  challengeId: string;
  levelNumber: number;
  environment: string;
  roomBgId: number;
  palette: RoomPalette;
  storyIntro: string;
  objects: WriteCodeRoomObjectDef[];
}

const CHAMBER_PALETTES: RoomPalette[] = [
  { wall: '#E0F2FE', wallSecondary: '#BAE6FD', floor: '#94A3B8', floorLine: '#64748B', trim: '#1E293B', door: '#0284C7', doorFrame: '#0F172A', accent: '#0EA5E9' },
  { wall: '#EFE2CE', wallSecondary: '#DFCBB0', floor: '#B0855B', floorLine: '#8D6540', trim: '#6E4A2E', door: '#8C5832', doorFrame: '#5C371C', accent: '#D97706' },
  { wall: '#E8EBD8', wallSecondary: '#D5DEC2', floor: '#C59B6D', floorLine: '#A67C52', trim: '#526A4A', door: '#A46B39', doorFrame: '#4C3623', accent: '#2F855A' },
  { wall: '#F2E5C6', wallSecondary: '#E2CEA0', floor: '#B59160', floorLine: '#926F41', trim: '#7A5830', door: '#A98250', doorFrame: '#5E4221', accent: '#D97706' },
  { wall: '#DCE6F2', wallSecondary: '#C2D3E6', floor: '#7B8EA8', floorLine: '#5C6F87', trim: '#334155', door: '#475569', doorFrame: '#1E293B', accent: '#0284C7' },
  { wall: '#D9E5E3', wallSecondary: '#BDD1CE', floor: '#7C8C8A', floorLine: '#5B6A68', trim: '#37474F', door: '#455A64', doorFrame: '#263238', accent: '#0D9488' },
  { wall: '#F7E7DA', wallSecondary: '#EAD0BC', floor: '#B87D56', floorLine: '#945E3B', trim: '#7C2D12', door: '#9A3412', doorFrame: '#431407', accent: '#EA580C' },
  { wall: '#EBE4D8', wallSecondary: '#D8CEBC', floor: '#9C8A70', floorLine: '#786852', trim: '#57534E', door: '#78716C', doorFrame: '#292524', accent: '#CA8A04' },
  { wall: '#E6D6C2', wallSecondary: '#D2BC9E', floor: '#9D7553', floorLine: '#7C583A', trim: '#593D28', door: '#7C4A26', doorFrame: '#4A2B13', accent: '#B91C1C' },
  { wall: '#F3DFC8', wallSecondary: '#E2C3A3', floor: '#8A5233', floorLine: '#6B3D24', trim: '#5C2E14', door: '#7F1D1D', doorFrame: '#450A0A', accent: '#DC2626' },
];

const ENVIRONMENTS: string[] = [
  'Vault Entryway',
  'Parity Control Room',
  'Twin Gates Chamber',
  'Thermal Gauge Lab',
  'Counter Stairwell',
  'Mirror Scriptorium',
  'Summit Beacon Room',
  'Vowel Conservatory',
  'Even Foundry',
  'FizzBuzz Reactor',
  'Digit Vault',
  'Palindrome Atrium',
  'Pairwise Archive',
  'Anagram Gallery',
  'Missing Gear Study',
  'Trading Floor',
  'Binary Observatory',
  'Kadane Bunker',
  'Bracket Sanctum',
  'Merge Control Deck',
  'Cubic Forge',
  'Divisor Checkpoint',
  'Cryo Thermometer Room',
  'Tri-Scale Chamber',
  'Delta Measurement Hall',
  'Banner Printing Press',
  'Tail Gate Depot',
  'Odd Counter Annex',
  'Calibration Lab',
  'Signal Horn Booth',
  'Factorial Rotunda',
  'Dynamo Relay Bay',
  'Prime Cipher Room',
  'Euclid Stone Hall',
  'Abacus Study',
  'Reverse Clock Tower',
  'Calendar Observatory',
  'Inventory Warehouse',
  'Index Search Room',
  'Sorted Conveyor Bay',
  'Podium Hall',
  'Unique Gem Vault',
  'Crossroads Chamber',
  'Turnstile Passage',
  'Prefix Bridge Room',
  'Square Tile Courtyard',
  'Wordsmith Study',
  'Headline Pressroom',
  'Lexicon Gallery',
  'Frequency Lab',
  'Golden Ratio Spiral',
  'Grand Staircase Hall',
  'Ballot Vault',
  'Cargo Sorter Deck',
  'Duplicate Scanner Bay',
  'Lone Beacon Tower',
  'Prefix Pillar Room',
  'Rotating Lock Vault',
  'Echo Chamber',
  'Grand Architect Nexus',
];

interface SlotPos {
  x: number;
  y: number;
  width: number;
  height: number;
}

const ROOM_LAYOUTS: [SlotPos, SlotPos, SlotPos, SlotPos][] = [
  [
    { x: 11, y: 20, width: 14, height: 14 },
    { x: 28, y: 47, width: 12, height: 12 },
    { x: 16, y: 74, width: 11, height: 12 },
    { x: 80, y: 52, width: 12, height: 15 },
  ],
  [
    { x: 16, y: 48, width: 12, height: 12 },
    { x: 80, y: 22, width: 13, height: 14 },
    { x: 75, y: 74, width: 11, height: 12 },
    { x: 37, y: 47, width: 12, height: 12 },
  ],
  [
    { x: 9, y: 28, width: 12, height: 14 },
    { x: 34, y: 76, width: 11, height: 11 },
    { x: 81, y: 46, width: 12, height: 15 },
    { x: 25, y: 49, width: 12, height: 12 },
  ],
  [
    { x: 33, y: 46, width: 12, height: 13 },
    { x: 11, y: 69, width: 12, height: 14 },
    { x: 14, y: 19, width: 14, height: 14 },
    { x: 78, y: 72, width: 11, height: 13 },
  ],
  [
    { x: 81, y: 40, width: 12, height: 17 },
    { x: 19, y: 48, width: 12, height: 12 },
    { x: 40, y: 77, width: 11, height: 11 },
    { x: 78, y: 18, width: 13, height: 13 },
  ],
  [
    { x: 77, y: 74, width: 11, height: 12 },
    { x: 12, y: 22, width: 14, height: 14 },
    { x: 30, y: 48, width: 12, height: 12 },
    { x: 15, y: 72, width: 12, height: 14 },
  ],
];

interface ObjectTemplate {
  kind: RoomObjectKind;
  name: string;
  container?: boolean;
  foundPrompt: string;
  decoyTitle: string;
}

const QUESTION_OBJECT_POOL: ObjectTemplate[] = [
  { kind: 'TERMINAL', name: 'Wall Terminal', foundPrompt: 'The hidden Java console boots up inside this wall terminal!', decoyTitle: 'Inactive Terminal' },
  { kind: 'COMPUTER', name: 'Workstation PC', foundPrompt: 'You tap the keyboard—the chamber’s Java console flashes to life!', decoyTitle: 'Monitor Screen' },
  { kind: 'BOOK', name: 'Locked Codex', foundPrompt: 'Flipping open the heavy codex reveals a glowing Java Code Console!', decoyTitle: 'Dusty Ledger' },
  { kind: 'SCROLL', name: 'Sealed Scroll', foundPrompt: 'Unrolling the ribbon reveals an embedded Code Console prompt!', decoyTitle: 'Archive Scroll' },
  { kind: 'CRUSHED_PAPER', name: 'Crushed Blueprint', foundPrompt: 'You smooth out the crumpled blueprint—the hidden Code Console unlocks!', decoyTitle: 'Wadded Scrap' },
  { kind: 'SAFE', name: 'Steel Safe', container: true, foundPrompt: 'The steel safe swings open, revealing the hidden Java Code Console inside!', decoyTitle: 'Vault Safe' },
  { kind: 'CHEST', name: 'Brass Chest', container: true, foundPrompt: 'Lifting the chest lid powers on the secret Code Console!', decoyTitle: 'Storage Chest' },
  { kind: 'DRAWER', name: 'Desk Drawer', container: true, foundPrompt: 'Tucked under a false bottom in the drawer lies the live Code Console!', decoyTitle: 'Wooden Drawer' },
  { kind: 'CHALKBOARD', name: 'Cipher Board', foundPrompt: 'Sliding the chalkboard panel exposes the chamber’s Java Code Console!', decoyTitle: 'Formula Chalkboard' },
  { kind: 'PLAQUE', name: 'Bronze Plaque', foundPrompt: 'Pressing the corner of the bronze plaque flips open the Code Console!', decoyTitle: 'Inscribed Plaque' },
  { kind: 'NOTE', name: 'Pinned Memo', foundPrompt: 'Behind the pinned memo sits a recessed keypad linked to the Code Console!', decoyTitle: 'Sticky Note' },
  { kind: 'RADIO', name: 'Field Transceiver', foundPrompt: 'Tuning the transceiver dial connects straight to the chamber Code Console!', decoyTitle: 'Shortwave Radio' },
];

const DECOY_POOL: ObjectTemplate[] = [
  { kind: 'LAMP', name: 'Brass Lamp', foundPrompt: '', decoyTitle: 'Desk Lamp' },
  { kind: 'CLOCK', name: 'Wall Clock', foundPrompt: '', decoyTitle: 'Pendulum Clock' },
  { kind: 'FLASK', name: 'Glass Flask', foundPrompt: '', decoyTitle: 'Tinted Flask' },
  { kind: 'COMPASS', name: 'Brass Compass', foundPrompt: '', decoyTitle: 'Magnetic Compass' },
  { kind: 'TELESCOPE', name: 'Brass Scope', foundPrompt: '', decoyTitle: 'Observing Scope' },
  { kind: 'PAINTING', name: 'Framed Canvas', foundPrompt: '', decoyTitle: 'Wall Painting' },
  { kind: 'VALVE', name: 'Pressure Wheel', foundPrompt: '', decoyTitle: 'Brass Valve' },
  { kind: 'CABINET', name: 'Supply Cabinet', container: true, foundPrompt: '', decoyTitle: 'Supply Cabinet' },
  { kind: 'PHONE', name: 'Intercom Phone', foundPrompt: '', decoyTitle: 'Chamber Phone' },
  { kind: 'DRAWER', name: 'Side Drawer', container: true, foundPrompt: '', decoyTitle: 'Side Drawer' },
  { kind: 'BOOK', name: 'Reference Tome', foundPrompt: '', decoyTitle: 'Leather Notebook' },
  { kind: 'CRUSHED_PAPER', name: 'Crumpled Note', foundPrompt: '', decoyTitle: 'Floor Scrap' },
  { kind: 'NOTE', name: 'Field Slip', foundPrompt: '', decoyTitle: 'Desk Slip' },
  { kind: 'CHEST', name: 'Oak Chest', container: true, foundPrompt: '', decoyTitle: 'Wooden Chest' },
  { kind: 'SCROLL', name: 'Rolled Map', foundPrompt: '', decoyTitle: 'Rolled Parchment' },
  { kind: 'PLAQUE', name: 'Copper Plate', foundPrompt: '', decoyTitle: 'Wall Plate' },
];

const WALL_ONLY_KINDS = new Set<RoomObjectKind>(['CHALKBOARD', 'PAINTING', 'PLAQUE', 'CLOCK']);

export const WRITE_CODE_ROOMS: WriteCodeRoomDef[] = WRITE_CODE_CHALLENGES.map((ch, idx) => {
  const level = ch.modeLevel ?? idx + 1;
  const palette = CHAMBER_PALETTES[idx % CHAMBER_PALETTES.length];
  const roomBgId = (idx % 24) + 1;
  const environment = ENVIRONMENTS[idx % ENVIRONMENTS.length];
  const layout = ROOM_LAYOUTS[(idx * 5 + 1) % ROOM_LAYOUTS.length];

  // Spread the hidden question object unpredictably across slot indices 0..3
  const questionSlotIdx = (idx * 3 + 2) % 4;
  const qSlot = layout[questionSlotIdx];

  // Pick a question object compatible with the chosen slot (avoid wall-only items on floor slots)
  let qTemplate = QUESTION_OBJECT_POOL[(idx * 5 + 3) % QUESTION_OBJECT_POOL.length];
  if (qSlot.y > 65 && WALL_ONLY_KINDS.has(qTemplate.kind)) {
    const floorCompatible = QUESTION_OBJECT_POOL.filter((q) => !WALL_ONLY_KINDS.has(q.kind));
    qTemplate = floorCompatible[(idx * 5 + 3) % floorCompatible.length];
  }

  // Pick 3 distinct decoy kinds different from the question object kind and compatible with their slots
  const slotObjects: ObjectTemplate[] = layout.map((slot, sIdx) => {
    if (sIdx === questionSlotIdx) return qTemplate;
    let cursor = idx * 3 + sIdx;
    for (let tries = 0; tries < DECOY_POOL.length * 2; tries++) {
      const candidate = DECOY_POOL[(cursor + tries) % DECOY_POOL.length];
      if (slot.y > 65 && WALL_ONLY_KINDS.has(candidate.kind)) continue;
      if (candidate.kind === qTemplate.kind) continue;
      return candidate;
    }
    return DECOY_POOL[0];
  });

  // Deduplicate decoy kinds across the 3 decoy slots if any collided
  const usedKinds = new Set<RoomObjectKind>([qTemplate.kind]);
  for (let sIdx = 0; sIdx < slotObjects.length; sIdx++) {
    if (sIdx === questionSlotIdx) continue;
    if (usedKinds.has(slotObjects[sIdx].kind)) {
      const slot = layout[sIdx];
      const replacement = DECOY_POOL.find(
        (d) => !usedKinds.has(d.kind) && !(slot.y > 65 && WALL_ONLY_KINDS.has(d.kind))
      );
      if (replacement) slotObjects[sIdx] = replacement;
    }
    usedKinds.add(slotObjects[sIdx].kind);
  }

  const clueTexts: [string, string, string] = [
    `No Code Console here—only a faded chalk margin note: "${ch.hints[0]}"`,
    `Empty compartment! Still, a tucked card reads: "Challenge '${ch.title}' lives elsewhere in this room."`,
    `Not the main console, just an engineer's tip for ${ch.category}: "${ch.hints[1]}"`,
  ];

  let decoyCounter = 0;
  const objects: WriteCodeRoomObjectDef[] = layout.map((slot, sIdx) => {
    const isQ = sIdx === questionSlotIdx;
    const tpl = slotObjects[sIdx];
    const clueIdx = isQ ? 0 : decoyCounter++;

    return {
      id: `wc${level}-obj-${sIdx}`,
      name: tpl.name,
      kind: tpl.kind,
      x: slot.x,
      y: slot.y,
      width: tpl.kind === 'CHALKBOARD' ? Math.max(slot.width, 15) : slot.width,
      height: tpl.kind === 'CHALKBOARD' ? Math.max(slot.height, 12) : slot.height,
      opensContainer: Boolean(tpl.container),
      isQuestionObject: isQ,
      inspectionTitle: isQ ? `${tpl.name} · Hidden Code Console` : tpl.decoyTitle,
      inspectionText: isQ
        ? tpl.foundPrompt
        : clueTexts[clueIdx % clueTexts.length],
    };
  });

  return {
    challengeId: ch.id,
    levelNumber: level,
    environment,
    roomBgId,
    palette,
    storyIntro: `The ${environment} exit door is sealed! Search the objects around the room to uncover the hidden Code Console for "${ch.title}".`,
    objects,
  };
});
