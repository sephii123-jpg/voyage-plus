// Starter module for Voyage+ (API version 1). Copy this folder, change "yourname" and the title, and build from here.
//
// What it does:
//  - Dice in the typed action: "[d20]" or "[2d6+1]" in the player's line is rolled when the line is sent
//    ("I swing [d20+3]" goes out as "I swing [d20+3 = 17]"). Tools: line.
//  - A card in the Voyage+ side panel with a few numbers and buttons. Tool: panel.
//  - A small bar above the action box, which the player can hide; the choice is kept for every game. Tool: slots.bar.
//  - A window with this session's rolls. Tool: slots.window.
//  - "Put [d20] in my action" writes into the action box without sending it. Tool: action.
//  - After each turn, a note on the player's own character in the save (how many dice it rolled). Tools: save.read,
//    save.edit.
//  - A small file kept with the save (the turn count across sessions). Tool: files.
//
// Every tool used here is on the "uses" list in module.json. A tool that is not on the list is refused.

// ---------- words and settings ----------
// VP.file reads one of the data files module.json lists. Keep player-facing words in a file like this.
const W = JSON.parse(VP.file('words.json') || '{}');
const say = (key, fallback) => String(W[key] || fallback).replace('{die}', S.die);   // a word from the file, with the die put in
const T = VP.tools;          // the tools, also usable outside a moment (in a button's click, for example)

const S = {                  // what this module remembers while the page is open
  turns: 0,                  // turns seen since the game started on this page
  allTurns: 0,               // turns over every session of this save (kept in a file)
  rolls: [],                 // the dice rolled this session: {text, total}
  last: null,                // the last total
  me: null,                  // the player's own character, once Voyage+ knows it
  barOn: true,               // the player's choice (kept with T.settings)
  die: 'd20',                // the world can change it: "modules": {"yourname.starter": {"die": "d12"}}
};

// ---------- dice ----------
// "d20", "2d6+1", "d8-1": count, sides, and a plus or minus. Anything else is left as it is.
function roll(spec) {
  const m = /^(\d{0,2})d(\d{1,3})([+-]\d{1,3})?$/i.exec(spec.replace(/\s+/g, ''));
  if (!m) return null;
  const count = Math.max(1, Math.min(20, parseInt(m[1] || '1', 10))), sides = Math.max(2, parseInt(m[2], 10));
  let total = m[3] ? parseInt(m[3], 10) : 0;
  for (let i = 0; i < count; i++) total += 1 + Math.floor(Math.random() * sides);
  return total;
}
// every [..] that is a die is replaced by "[spec = total]"
function rollAll(text) {
  let n = 0;
  const out = text.replace(/\[([^\]=]{1,20})\]/g, (all, spec) => {
    const total = roll(spec);
    if (total === null) return all;
    n++; S.last = total; S.rolls.push({ text: spec.trim(), total });
    return '[' + spec.trim() + ' = ' + total + ']';
  });
  return { out, n };
}

// ---------- what the player sees ----------
// The side panel card is data: a title, lines of text, rows, buttons. Voyage+ draws it, and adds a line under the
// title that says who made the module.
function card() {
  return {
    title: W.title || 'Starter module',
    text: [W.intro || ''],
    rows: [
      { label: W.turns || 'Turns', value: S.turns },
      { label: W.lastRoll || 'Last roll', value: S.last === null ? '-' : S.last },
      { label: W.rolled || 'Dice rolled', value: S.rolls.length },
    ],
    buttons: [
      { id: 'roll', text: say('rollButton', 'Roll') },
      { id: 'fill', text: say('fillButton', 'Fill') },
      { id: 'window', text: say('windowButton', 'Rolls') },
      { id: 'bar', text: S.barOn ? say('barButton', 'Hide the bar') : say('barShow', 'Show the bar') },
    ],
  };
}
function showCard() { T.show(card()).catch(e => T.log('card: ' + e.message)); }

// The bar: Voyage+ gives a place above the action box (a selector); the module draws only inside it.
async function drawBar() {
  if (!S.barOn) { await T.slots.close('bar'); return; }
  const at = await T.slots.open('bar');
  const root = document.querySelector(at.selector);
  if (!root) return;
  root.textContent = '';
  const box = document.createElement('div');
  box.style.cssText = 'display:flex;gap:10px;align-items:center;padding:6px 10px;border-radius:8px;background:#1d2230;color:#e3e6ef;border:1px solid #39435c;font:13px system-ui';
  const label = document.createElement('span');
  label.textContent = (W.title || 'Starter') + ': ' + (S.last === null ? 'no roll yet' : 'last roll ' + S.last);
  const btn = document.createElement('button');
  btn.textContent = say('fillButton', 'Fill');
  btn.style.cssText = 'background:#2c3650;color:#fff;border:1px solid #4a5a7a;border-radius:6px;padding:2px 8px;cursor:pointer';
  btn.onclick = () => T.fillAction('[' + S.die + ']');
  box.append(label, btn);
  root.appendChild(box);
}

async function openWindow() {
  const at = await T.slots.open('window', { title: W.windowTitle || 'Rolls' });
  const root = document.querySelector(at.selector);
  if (!root) return;
  root.textContent = '';
  if (!S.rolls.length) { root.textContent = W.noRolls || 'No rolls yet.'; return; }
  const list = document.createElement('ol');
  for (const r of S.rolls.slice(-30)) { const li = document.createElement('li'); li.textContent = r.text + ' = ' + r.total; list.appendChild(li); }
  root.appendChild(list);
}

// ---------- the save ----------
// After each turn: a note on the player's own character. The edits are data; they all go in or none do.
// The first edit makes the character's "vp" object if it is not there; the second keeps this module's own key in it.
async function noteInSave() {
  const s = await T.save.read(['characters']);
  const names = Object.keys(s.characters || {});
  S.me = (await T.me()) || (names.length === 1 ? names[0] : null);   // null in a game with several players until known
  if (!S.me || names.indexOf(S.me) < 0) { T.log('not sure which character is this player\'s yet: no note this turn'); return; }
  const r = await T.save.edit(['characters'], [
    { op: 'merge', path: ['characters', S.me, 'vp'], value: {} },
    { op: 'merge', path: ['characters', S.me, 'vp', 'yourname.starter'], value: { dice: S.rolls.length, at: new Date().toISOString() } },
  ]);
  if (!r || !r.ok) T.log('the note did not go in: ' + ((r && r.error) || 'no answer'));
}

// A file kept with this save (the save's own files, separate for every module). Works from the first turn on.
async function countTurn() {
  const n = Number(await T.files.read('turns.txt')) || 0;
  S.allTurns = n + 1;
  await T.files.write('turns.txt', String(S.allTurns));
}

// ---------- the moments ----------
VP.define({
  // A game starts (or the page joins a running one). The save is not open yet here: no save.edit or files.
  async gameStart(ctx) {
    if (ctx.config && typeof ctx.config.die === 'string') S.die = ctx.config.die;   // the world's own setting for this module
    const mine = await T.settings.load();          // the player's own settings for this module, the same in every save
    if (mine && mine.barOn === false) S.barOn = false;
    await T.line.hold(true);                       // from now on the player's typed lines come to line() first
    showCard();
    await drawBar();
  },

  // The player sent a typed line. It waits until the module releases it (as it is, or changed). Release quickly:
  // Voyage+ lets a held line go by itself after a short time; line.keep asks for more.
  async line(ctx, h) {
    const r = rollAll(h.text);
    await T.line.release(h.id, r.n ? r.out : undefined);   // undefined: the line goes out unchanged
    if (r.n) { showCard(); drawBar(); }
  },

  // A turn has ended.
  async turnEnd(ctx) {
    S.turns++;
    try { await countTurn(); await noteInSave(); } catch (e) { T.log('turn end: ' + e.message); }
    showCard();
    drawBar();
  },

  // A click on one of the card's buttons. What this returns is drawn as the card.
  async panel(ctx, msg) {
    const b = msg && msg.button;
    if (b === 'roll') { const t = roll(S.die); S.last = t; S.rolls.push({ text: S.die, total: t }); drawBar(); }
    if (b === 'fill') await T.fillAction('[' + S.die + ']');
    if (b === 'window') await openWindow();
    if (b === 'bar') { S.barOn = !S.barOn; await T.settings.save({ barOn: S.barOn }); await drawBar(); }
    return card();
  },

  // Something happened to one of this module's places (the player closed its window).
  onEvent(ev) { if (ev && ev.slot === 'window' && ev.closed) T.log('the window was closed'); },

  // The game is over, or the module was switched off. Voyage+ closes the module's places by itself.
  stop(ctx, why) { S.turns = 0; },
});
