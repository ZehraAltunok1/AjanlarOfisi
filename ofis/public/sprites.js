// Pixel-art characters and chairs for the night-hall office (shared look with the personal site's salon page).
// Characters are hand-drawn grids (one letter = one pixel, '.' = transparent).
// Frame 1 is the hover reaction: some rows replaced plus a few extra pixels.

export const PAL = {
  k: '#1b1020', // outline
  b: '#22306a', B: '#3a4fa3', // navy
  p: '#4b1f5c', P: '#6e3585', // plum (hair)
  v: '#2e1640', V: '#53297a', // witch hat
  g: '#c98f2c', G: '#f6d673', // gold
  f: '#f3c9a1', x: '#e98b8b', // skin, cheek
  w: '#fff4dc', y: '#f9dfb0', // white, cream
  o: '#cf6a24', O: '#f29a48', // orange cat
  r: '#7c1d2e', R: '#a83246', // burgundy
  h: '#4a2418', // hair
  t: '#2f6e34', T: '#5fae48', u: '#e9d2a4', // frog / owl belly
  s: '#6e4c3a', S: '#9a7254', // owl
  c: '#a8ecff', // sparkle
  n: '#6b4430', // wand wood
  q: '#ff8fa8', // tongue
  m: '#9e3d6e', M: '#d97aa6', // rose robe
  a: '#8b8496', A: '#b7b0c2', // mouse grey
  l: '#2b2b33', // trousers
  e: '#ff9a2e', // ember
};

const WIZARD = {
  rows: [
    '.........kk.......',
    '........kbk.......',
    '.......kbbk.......',
    '.......kbBk.......',
    '......kbbbbk......',
    '......kbGbbk......',
    '.....kbGGGbbk.....',
    '.....kbbGbbbk.....',
    '....kbbbbbbBbk....',
    '....kbbbbbbbbk....',
    '...kggggggggggk...',
    '.kbbbbbbbbbbbbbbk.',
    '...khhhhhhhhhhk...',
    '...khhffffffhhk...',
    '...khffffffffhk...',
    '...kfwkffffwkfk...',
    '...kfkkffffkkfk...',
    '...kxffffffffxk...',
    '....kfffkkfffk....',
    '.....kkffffkk.....',
    '....kbbbggbbbk....',
    '...kbBbbggbbBbk...',
    '..kbBbbbggbbbBbk..',
    '..kfbbbbggbbbbfk..',
    '..kbbbbbggbbbbbk..',
    '..kkkkkkkkkkkkkk..',
  ],
  extra: [[15, 22, 'n'], [16, 21, 'n'], [17, 20, 'G']],
  hover: {
    rows: { 15: '...kffffffffffk...', 16: '...kfkkffffkkfk...', 18: '....kffkqqkffk....' },
    extra: [[15, 22, 'n'], [16, 21, 'n'], [16, 20, 'n'], [17, 19, 'G'], [15, 17, 'c'], [17, 16, 'c'], [16, 15, 'G'], [14, 19, 'c']],
  },
};

const CAT = {
  rows: [
    '..kk..........kk..',
    '..kOk........kOk..',
    '..kxOk......kOxk..',
    '..kxOOkkkkkkOOxk..',
    '..kOOOOOOOOOOOOk..',
    '.kOOoOOOOOOOOoOOk.',
    '.kOkkOOOOOOOOkkOk.',
    '.kOkwOOOOOOOOwkOk.',
    '.kxOOOOOkkOOOOOxk.',
    '..kOOOOkyykOOOOk..',
    '...kkOOOOOOOOkk...',
    '...kooyyyyyyook...',
    '..koooyyyyyyoook..',
    '..koooyyyyyyoook..',
    '..kooooyyyyooook..',
    '..kokooyyyyookok..',
    '..kyyykkkkkkyyyk..',
    '..kkkkk....kkkkk..',
  ],
  extra: [[16, 15, 'k'], [16, 14, 'o'], [17, 14, 'k'], [16, 13, 'o'], [17, 13, 'k'], [16, 12, 'O'], [17, 12, 'k'], [16, 11, 'k'], [15, 16, 'o'], [16, 16, 'k']],
  hover: {
    // ears perk up, happy eyes, tail swishes high
    rows: {
      0: '..k............k..',
      1: '..kk..........kk..',
      6: '.kOOOOOOOOOOOOOOk.',
      7: '.kOkOkOOOOOOkOkOk.',
    },
    extra: [[16, 15, 'k'], [16, 14, 'o'], [17, 14, 'k'], [16, 13, 'o'], [17, 13, 'k'], [16, 12, 'o'], [17, 12, 'k'], [16, 11, 'O'], [17, 11, 'k'], [16, 10, 'O'], [17, 10, 'k'], [16, 9, 'k'], [15, 16, 'o'], [16, 16, 'k'], [1, 2, 'c'], [17, 4, 'c']],
  },
};

const OWL = {
  rows: [
    '..k............k..',
    '..kSk........kSk..',
    '..ksSkkkkkkkkSsk..',
    '..kssSSSSSSSSssk..',
    '.kssuuuussuuuussk.',
    '.ksskkksuuskkkssk.',
    '.kskwGGkuukwGGksk.',
    '.kskGkGkuukGkGksk.',
    '.kskGGGkuukGGGksk.',
    '.ksskkksggskkkssk.',
    '.kssssssggssssssk.',
    '..ksuuuuuuuuuusk..',
    '..kSuSuuSSuuSuSk..',
    '..kSuuuuuuuuuuSk..',
    '..kSsuSuuuuSusSk..',
    '..kssuuuuuuuussk..',
    '...kssssssssssk...',
    '....kgkgkkgkgk....',
  ],
  hover: {
    // blink + wings out
    rows: {
      6: '.ksskkksuuskkkssk.',
      7: '.kssssssuussssssk.',
      8: '.kssssssuussssssk.',
    },
    extra: [
      [1, 11, 'k'], [0, 12, 'k'], [1, 12, 'S'], [0, 13, 'k'], [1, 13, 'S'], [1, 14, 'k'],
      [16, 11, 'k'], [17, 12, 'k'], [16, 12, 'S'], [17, 13, 'k'], [16, 13, 'S'], [16, 14, 'k'],
      [3, 0, 'G'], [14, 0, 'G'],
    ],
  },
};

const FROG = {
  rows: [
    '..kkkk......kkkk..',
    '.kTTTTk....kTTTTk.',
    '.kTwwTkkkkkkTwwTk.',
    '.kTwkTTTTTTTTkwTk.',
    'kTTTTTTTTTTTTTTTTk',
    'kTtTTTTTTTTTTTTtTk',
    'kTTxTTTTTTTTTTxTTk',
    'kTkkkkkkkkkkkkkkTk',
    '.kTTTTTTTTTTTTTTk.',
    '..kTTuuuuuuuuTTk..',
    '.kTkTuuuuuuuuTkTk.',
    '.kTkTuuuuuuuuTkTk.',
    'kTTTkuuuuuuuukTTTk',
    'kkkkkkkkkkkkkkkkkk',
  ],
  hover: {
    // mouth opens, tongue out, eyes squeeze
    rows: {
      2: '.kTTTTkkkkkkTTTTk.',
      3: '.kTkkTTTTTTTTkkTk.',
      7: 'kTkrrrrrrrrrrrrkTk',
      8: '.kTkkkkkqqkkkkkTk.',
    },
    extra: [[8, 9, 'q'], [9, 9, 'q'], [0, 0, 'c'], [17, 1, 'c']],
  },
};

const WITCH = {
  rows: [
    '...........kkk....',
    '..........kvVk....',
    '.........kvvk.....',
    '........kvvVk.....',
    '........kvvvk.....',
    '.......kvvvVk.....',
    '......kvvvvvk.....',
    '.....kvvvvvvk.....',
    '.....kvvvvVvk.....',
    '....krrrGgrrrk....',
    'kvvvvvvvvvvvvvvvvk',
    '.kkkkkkkkkkkkkkkk.',
    '..kpPffffffffPpk..',
    '..kpffwkffwkffpk..',
    '..kpffkkffkkffpk..',
    '..kpfxffffffxfpk..',
    '..kppfffkkfffppk..',
    '..kpPkkffffkkPpk..',
    '..kppkrrggrrkppk..',
    '..kpkrRrggrRrkpk..',
    '..krrRrrggrrRrrk..',
    '..kfrrrrggrrrrfk..',
    '..krrrrrggrrrrrk..',
    '..kkkkkkkkkkkkkk..',
  ],
  hover: {
    // wink + sparkles around the hat
    rows: {
      13: '..kpffwkffffffpk..',
      14: '..kpffkkffkkffpk..',
      16: '..kppffkqqkffppk..',
    },
    extra: [[9, 0, 'c'], [15, 1, 'G'], [16, 3, 'c'], [6, 3, 'G'], [4, 6, 'c'], [17, 8, 'c']],
  },
};

const DRAGON = {
  rows: [
    '...k..........k...',
    '...kGk......kGk...',
    '....kGkkkkkkGk....',
    '...kPPPPPPPPPPk...',
    '..kPPpPPPPPPpPPk..',
    '..kPkkPPPPPPkkPk..',
    '..kPkwPPPPPPwkPk..',
    '..kPPPPkPPkPPPPk..',
    '...kPPxPPPPxPPk...',
    '....kkPPPPPPkk....',
    '..kk.kPyyyyPk.kk..',
    '.kVVkPPyyyyPPkVVk.',
    '.kVPkPPyyyyPPkPVk.',
    '..kkPPPyyyyPPPkk..',
    '...kPPPyyyyPPPk...',
    '...kPkPPPPPPkPk...',
    '...kGGkkkkkkGGk...',
  ],
  extra: [[15, 14, 'P'], [16, 13, 'P'], [17, 12, 'k'], [16, 12, 'k'], [15, 15, 'k']],
  hover: {
    rows: { 5: '..kPPPPPPPPPPPPk..', 6: '..kPkkPPPPPPkkPk..', 9: '....kkPkkkkPkk....' },
    extra: [[15, 14, 'P'], [16, 13, 'P'], [17, 12, 'k'], [16, 12, 'k'], [15, 15, 'k'], [8, 10, 'e'], [9, 10, 'e'], [7, 0, 'c'], [11, 0, 'c']],
  },
};

const MOUSE = {
  rows: [
    '.kkk..........kkk.',
    'kAxAk........kAxAk',
    'kAxxAk......kAxxAk',
    'kAxxAakkkkkkaAxxAk',
    '.kAAaaaaaaaaaaAAk.',
    '..kaaaaaaaaaaaak..',
    '..kakkaaaaaakkak..',
    '..kakwaaaaaawkak..',
    '..kxaaaaxxaaaaxk..',
    '...kaaaakkaaaak...',
    '....kkaaaaaakk....',
    '...kAAwwwwwwAAk...',
    '..kaAwkkkkkkwAak..',
    '..kaAwwwwwwwwAak..',
    '..kaAwkkkkwwwAak..',
    '..kaaAwwwwwwAaak..',
    '..kyykkkkkkkkyyk..',
    '..kkkk......kkkk..',
  ],
  extra: [[16, 15, 'x'], [17, 14, 'x'], [17, 13, 'x'], [16, 12, 'x']],
  hover: {
    rows: { 6: '..kaaaaaaaaaaaak..', 7: '..kakkaaaaaakkak..' },
    extra: [[16, 15, 'x'], [17, 14, 'x'], [17, 13, 'x'], [16, 12, 'x'], [0, 9, 'G'], [17, 7, 'G']],
  },
};

const BOSS = {
  rows: [
    '......kkkkkk......',
    '....kkhhhhhhkk....',
    '...khhhhhhhhhhk...',
    '..khhhhhhhhhhhhk..',
    '..khhffffffffhhk..',
    '..khffffffffffhk..',
    '..khfkkffffkkfhk..',
    '..khfwkffffwkfhk..',
    '..khxffffffffxhk..',
    '..khhfffkkfffhhk..',
    '..khhkkffffkkhhk..',
    '..khhkmmGGmmkhhk..',
    '..khkmMmmmmMmkhk..',
    '..kmmMmmmmmmMmmk..',
    '..kfmmmmmmmmmmfk..',
    '..kmmmmmmmmmmmmk..',
    '..kkkkkkkkkkkkkk..',
  ],
  hover: {
    rows: { 6: '..khffffffffffhk..', 7: '..khfkkffffkkfhk..', 9: '..khhffkqqkffhhk..' },
    extra: [[1, 2, 'G'], [16, 4, 'c'], [17, 1, 'G']],
  },
};

const GUEST = {
  rows: [
    '....kkkkkkkkkk....',
    '...khhhhhhhhhhk...',
    '..khhhhhhhhhhhhk..',
    '..khhhhffffhhhhk..',
    '..khffffffffffhk..',
    '..kfkkffffffkkfk..',
    '..kfwkffffffwkfk..',
    '..kxffffffffffxk..',
    '...kffffkkffffk...',
    '....kkffffffkk....',
    '...kbbbwwwwbbbk...',
    '..kbBbbbwwbbbBbk..',
    '..kbBbbbwwbbbBbk..',
    '..kfbbbbwwbbbbfk..',
    '...kbbbbbbbbbbk...',
    '...kllllllllllk...',
    '...klllkkkklllk...',
    '...klllk..klllk...',
    '..kkkkkk..kkkkkk..',
  ],
  hover: { rows: {} },
};

// ---- Kariyer Kanadı (job-search wing) ----
const FOX = {
  rows: [
    '.kk............kk.',
    '.kOk..........kOk.',
    '.kOOk........kOOk.',
    '.kOOOkkkkkkkkOOOk.',
    '..kOOOOOOOOOOOOk..',
    '.kOOOOOOOOOOOOOOk.',
    '.kOkkOOOOOOOOkkOk.',
    '.kOkwOOOOOOOOwkOk.',
    '.kwwOOOOkkOOOOwwk.',
    '..kwwwwwkkwwwwwk..',
    '...kkwwwwwwwwkk...',
    '...kggggggggggk...',
    '..koooggGGggoook..',
    '..kooooowwoooook..',
    '..kooooowwoooook..',
    '..kokoowwwwookok..',
    '..kwwwkkkkkkwwwk..',
    '..kkkkk....kkkkk..',
  ],
  extra: [[16, 15, 'k'], [16, 14, 'o'], [17, 14, 'k'], [16, 13, 'O'], [17, 13, 'k'], [16, 12, 'w'], [17, 12, 'k'], [16, 11, 'k']],
  hover: {
    rows: { 6: '.kOOOOOOOOOOOOOOk.', 7: '.kOkOkOOOOOOkOkOk.' },
    extra: [[16, 15, 'k'], [16, 14, 'o'], [17, 14, 'k'], [16, 13, 'O'], [17, 13, 'k'], [16, 12, 'w'], [17, 12, 'k'], [16, 11, 'k'], [0, 3, 'c'], [17, 6, 'G']],
  },
};

const BUNNY = {
  rows: [
    '....kk......kk....',
    '...kwxk....kxwk...',
    '...kwxk....kxwk...',
    '...kwxk....kxwk...',
    '...kwxkkkkkkxwk...',
    '..kwwwwwwwwwwwwk..',
    '.kwwwwwwwwwwwwwwk.',
    '.kwwkkwwwwwwkkwwk.',
    '.kwwkbwwwwwwbkwwk.',
    '.kxwwwwwqqwwwwwxk.',
    '..kwwwwwwwwwwwwk..',
    '...kkwwwwwwwwkk...',
    '...kmmMMMMMMmmk...',
    '..kmmMmmmmmmmMmk..',
    '..kmmmmyyyymmmmk..',
    '..kwmmmyyyymmmwk..',
    '..kmmmmmmmmmmmmk..',
    '..kwwwkkkkkkwwwk..',
    '..kkkkk....kkkkk..',
  ],
  hover: {
    rows: { 1: '..kwxk......kxwk..', 7: '.kwwwwwwwwwwwwwwk.', 8: '.kwwkkwwwwwwkkwwk.' },
    extra: [[1, 2, 'c'], [16, 3, 'G']],
  },
};

const HEDGEHOG = {
  rows: [
    '..k.k.k.kk.k.k.k..',
    '.kSkSkSkSSkSkSkSk.',
    '.kSSSSSSSSSSSSSSk.',
    'kSsSSsSSSSSSsSSsSk',
    'kSSSSuuuuuuuuSSSSk',
    'kSSSuuuuuuuuuuSSSk',
    'kSSuukkuuuukkuuSSk',
    'kSSuukwuuuukwuuSSk',
    '.kSxuuuukkuuuuxSk.',
    '..kSuuuuuuuuuuSk..',
    '...kkuuuuuuuukk...',
    '...kttttttttttk...',
    '..kttTttttttTttk..',
    '..ktttttuutttttk..',
    '..kutttttttttttk..',
    '..kttttttttttttk..',
    '..kssskkkkkksssk..',
    '..kkkkk....kkkkk..',
  ],
  hover: {
    rows: { 6: 'kSSuuuuuuuuuuuSSSk', 7: 'kSSukkuuuuukkuuSSk' },
    extra: [[0, 1, 'c'], [17, 2, 'G']],
  },
};

const PENGUIN = {
  rows: [
    '.....kkkkkkkk.....',
    '....kllllllllk....',
    '...kllllllllllk...',
    '..kllwwwllwwwllk..',
    '..klwwwwwwwwwwlk..',
    '..klwkkwwwwkkwlk..',
    '..klwkwwwwwwkwlk..',
    '..klwwwwGGwwwwlk..',
    '..klxwwweewwwxlk..',
    '...kllwwwwwwllk...',
    '..klllwRRRRwlllk..',
    '..kllwwwRRwwwllk..',
    '.kllwwwwwwwwwwllk.',
    '.kllwwwwwwwwwwllk.',
    '..klwwwwwwwwwwlk..',
    '..kllwwwwwwwwllk..',
    '...kGGGkkkkGGGk...',
    '...kkkkk..kkkkk...',
  ],
  hover: {
    rows: { 5: '..klwwwwwwwwwwlk..', 6: '..klwkkwwwwkkwlk..' },
    extra: [[1, 1, 'c'], [16, 4, 'G']],
  },
};

const RAVEN = {
  rows: [
    '......kkkkkk......',
    '.....kvVVVVvk.....',
    '....kvVVVVVVvk....',
    '...kvvVVVVVVvvk...',
    '...kvkkvvvvkkvk...',
    '...kvkGvvvvGkvk...',
    '...kvvvGGGGvvvk...',
    '....kvvvGGvvvk....',
    '...kvvvvvvvvvvk...',
    '..kvVVvvvvvvVVvk..',
    '.kvVVVvrrrrvVVVvk.',
    '.kvVVvvrRRrvvVVvk.',
    '.kvVvvvrrrrvvvVvk.',
    '..kvvvvvvvvvvvvk..',
    '..kvvvvvvvvvvvvk..',
    '...kvvvvvvvvvvk...',
    '....kGGkkkkGGk....',
    '...kkkkk..kkkkk...',
  ],
  hover: {
    rows: { 4: '...kvvvvvvvvvvk...', 5: '...kvkkvvvvkkvk...' },
    extra: [[1, 3, 'c'], [16, 1, 'G']],
  },
};

export const CHARACTERS = { wizard: WIZARD, cat: CAT, owl: OWL, frog: FROG, witch: WITCH, dragon: DRAGON, mouse: MOUSE, boss: BOSS, guest: GUEST, fox: FOX, bunny: BUNNY, hedgehog: HEDGEHOG, penguin: PENGUIN, raven: RAVEN };

function grid(def, hover) {
  const rows = def.rows.slice();
  const extra = hover ? def.hover.extra || [] : def.extra || [];
  if (hover) for (const [i, row] of Object.entries(def.hover.rows || {})) rows[i] = row;
  return { rows, extra };
}

export function drawCharacter(ctx, who, ox, oy, hover = false) {
  const { rows, extra } = grid(CHARACTERS[who], hover);
  const px = (x, y, ch) => {
    const col = PAL[ch];
    if (!col) return;
    ctx.fillStyle = col;
    ctx.fillRect(ox + x, oy + y, 1, 1);
  };
  rows.forEach((row, y) => [...row].forEach((ch, x) => ch !== '.' && px(x, y, ch)));
  extra.forEach(([x, y, ch]) => px(x, y, ch));
}

export const charHeight = (who) => CHARACTERS[who].rows.length;
export const CHAR_W = 18;

// ---------- chairs ----------
const WOOD = { k: '#1b1020', dark: '#3b2416', mid: '#5c3a24', light: '#8a5a3b', hi: '#b07a4e' };

function rect(ctx, x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
}
// filled box with a 1px dark outline
function box(ctx, x, y, w, h, c, hi) {
  rect(ctx, x - 1, y - 1, w + 2, h + 2, WOOD.k);
  rect(ctx, x, y, w, h, c);
  if (hi) rect(ctx, x, y, w, 1, hi);
}

export const SEAT = { W: 40, H: 66, seatY: 44 };

const CHAIRS = {
  // ladder-back
  wizard(ctx) {
    box(ctx, 8, 14, 3, 30, WOOD.mid, WOOD.hi);
    box(ctx, 29, 14, 3, 30, WOOD.mid, WOOD.hi);
    rect(ctx, 8, 12, 3, 2, WOOD.hi);
    rect(ctx, 29, 12, 3, 2, WOOD.hi);
    for (const y of [18, 24, 30, 36]) box(ctx, 12, y, 16, 2, WOOD.light, WOOD.hi);
    return { cushion: ['#22306a', '#3a4fa3'] };
  },
  // arched back with spindles
  cat(ctx) {
    box(ctx, 8, 22, 3, 22, WOOD.mid, WOOD.hi);
    box(ctx, 29, 22, 3, 22, WOOD.mid, WOOD.hi);
    box(ctx, 10, 18, 20, 3, WOOD.light, WOOD.hi);
    rect(ctx, 13, 16, 14, 2, WOOD.k);
    rect(ctx, 13, 17, 14, 1, WOOD.light);
    for (const x of [13, 17, 21, 25]) box(ctx, x, 22, 2, 21, WOOD.mid, WOOD.light);
    return { cushion: ['#7c1d2e', '#a83246'] };
  },
  // carved high-back with gold crest
  owl(ctx) {
    box(ctx, 8, 10, 24, 34, WOOD.dark);
    rect(ctx, 11, 13, 18, 28, WOOD.mid);
    rect(ctx, 11, 13, 18, 1, WOOD.light);
    rect(ctx, 13, 15, 14, 24, WOOD.dark);
    rect(ctx, 14, 16, 12, 22, '#4a2e1c');
    // crest
    box(ctx, 16, 5, 8, 5, '#c98f2c', '#f6d673');
    rect(ctx, 19, 2, 2, 3, '#f6d673');
    rect(ctx, 18, 3, 4, 1, '#c98f2c');
    box(ctx, 7, 7, 3, 3, '#c98f2c', '#f6d673');
    box(ctx, 30, 7, 3, 3, '#c98f2c', '#f6d673');
    // little gold diamond on the panel
    rect(ctx, 19, 20, 2, 1, '#c98f2c');
    rect(ctx, 18, 21, 4, 1, '#f6d673');
    rect(ctx, 19, 22, 2, 1, '#c98f2c');
    return { cushion: ['#4b1f5c', '#6e3585'] };
  },
  // low rounded back with heart cut-out, lily-pad cushion
  frog(ctx) {
    box(ctx, 9, 26, 22, 18, WOOD.light, WOOD.hi);
    rect(ctx, 10, 24, 20, 2, WOOD.k);
    rect(ctx, 11, 25, 18, 1, WOOD.hi);
    rect(ctx, 12, 23, 16, 1, WOOD.k);
    // heart
    const H = ['.kk.kk.', 'kkkkkkk', '.kkkkk.', '..kkk..', '...k...'];
    H.forEach((row, y) => [...row].forEach((c, x) => c === 'k' && rect(ctx, 16 + x, 30 + y, 1, 1, WOOD.dark)));
    return { cushion: ['#2f6e34', '#5fae48'] };
  },
  // velvet wingback with gold studs
  witch(ctx) {
    box(ctx, 9, 12, 22, 32, '#7c1d2e');
    rect(ctx, 9, 12, 22, 1, '#a83246');
    rect(ctx, 11, 14, 18, 28, '#6a1826');
    for (let x = 11; x <= 28; x += 3) rect(ctx, x, 13, 1, 1, '#f6d673');
    box(ctx, 5, 22, 4, 20, '#7c1d2e', '#a83246');
    box(ctx, 31, 22, 4, 20, '#7c1d2e', '#a83246');
    rect(ctx, 6, 22, 2, 1, '#f6d673');
    rect(ctx, 32, 22, 2, 1, '#f6d673');
    return { cushion: ['#7c1d2e', '#c24a5c'], short: true };
  },
};

function seatAndLegs(ctx, opts) {
  const y = SEAT.seatY;
  const legH = opts.short ? 14 : 18;
  // back legs (thinner, darker)
  box(ctx, 11, y + 3, 2, legH - 4, WOOD.dark);
  box(ctx, 27, y + 3, 2, legH - 4, WOOD.dark);
  // seat board
  box(ctx, 6, y, 28, 4, WOOD.mid, WOOD.hi);
  rect(ctx, 6, y + 3, 28, 1, WOOD.dark);
  // cushion
  const [c, ch] = opts.cushion;
  rect(ctx, 8, y - 2, 24, 2, c);
  rect(ctx, 9, y - 2, 22, 1, ch);
  // front legs
  box(ctx, 7, y + 5, 3, legH, WOOD.mid, WOOD.light);
  box(ctx, 30, y + 5, 3, legH, WOOD.mid, WOOD.light);
  // stretcher
  rect(ctx, 10, y + 5 + legH - 6, 20, 1, WOOD.dark);
  if (opts.short) {
    // little gold feet
    rect(ctx, 7, y + 5 + legH - 1, 3, 1, '#c98f2c');
    rect(ctx, 30, y + 5 + legH - 1, 3, 1, '#c98f2c');
  }
}

export function drawSeat(ctx, who, hover = false, chair = who) {
  ctx.clearRect(0, 0, SEAT.W, SEAT.H);
  const opts = CHAIRS[chair](ctx);
  seatAndLegs(ctx, opts);
  const h = charHeight(who);
  drawCharacter(ctx, who, Math.round((SEAT.W - CHAR_W) / 2), SEAT.seatY + 1 - h, hover);
}

// Renders a sprite to a PNG data URL (for use as an <image> inside SVG).
export function seatImage(who, hover, chair) {
  const c = document.createElement('canvas');
  c.width = SEAT.W;
  c.height = SEAT.H;
  drawSeat(c.getContext('2d'), who, hover, chair);
  return c.toDataURL();
}
// Empty chair (the agent has stood up and is walking around the office).
export function chairImage(chair) {
  const c = document.createElement('canvas');
  c.width = SEAT.W;
  c.height = SEAT.H;
  const ctx = c.getContext('2d');
  seatAndLegs(ctx, CHAIRS[chair](ctx));
  return c.toDataURL();
}
export function characterImage(who, hover = false) {
  const h = charHeight(who);
  const c = document.createElement('canvas');
  c.width = CHAR_W;
  c.height = h;
  drawCharacter(c.getContext('2d'), who, 0, 0, hover);
  return { src: c.toDataURL(), w: CHAR_W, h };
}
