# Voyage+ modules: the guide for creators and their AI agents

For Voyage+ tools version 1 (`"api": 1`). Fourth edition, December 16 2026, for Voyage+ 1.1 (1.1.0): section 21
opens with the whole setup in order. Third edition, December 15 2026: a player can install a module from its
creator's address, and a world can say where its modules are found (section 21). Second edition, December 13 2026, for Voyage+ 1.0.2 and newer: a module can get its new versions
from its creator's own address (section 20). First edition: December 12 2026.
Section 19 says what is different on older builds.

This file stands alone: an AI agent that has only this file can build a working module. The longer reference
(`voyage_plus_modules_r*.md`), a working starter module and the tool `module_update.js` are in the folder
`modules_guide` on Voyage+'s GitHub page, where the download is. Where the two guides differ, the newer one wins.

## How to use this file

**Creators.** Give this whole file to your AI agent (attach it or paste it), then say what you want. A first
message you can copy:

```
You are going to build a module for Voyage+ with me. Read the attached guide first, all of it.
Follow section 2 as hard rules. Before you write any code, ask me the questions in section 3.
Then give me the smallest module that works (section 4), and the exact steps to install and test it.
I will play a turn and paste back what the log says. We add one feature at a time.
What I want the module to do: <one or two sentences>.
```

**AI agents.** Read sections 1 to 4 before you write anything. Sections 5 to 13 are the reference. Section 14 is
what to do when something goes wrong. Section 16 is the check before you say "done". Section 20 is for a module
that gets its new versions from its creator's own address: read it before you touch a key or a release.
Section 21 says what that address also does: players install from it, and a world can send its players to it.

---

## 1. The picture

- **Voyage** (voyage.io) is a text RPG told by an AI, played in the browser. A creator makes a **world** (places,
  NPCs, traits, items, the AI's instructions). A player starts a game in it, which is a **save**. Each turn the
  player types an action (a **line**), Voyage's AI tells what happens, and the save changes.
- **Voyage+** is an unofficial add-on for Chrome, Brave and Edge on a computer. It sits on Voyage's page. It can
  read and change the save, hold the player's line before it is sent, and draw extra screens.
- A **module** is a small program by someone other than the Voyage+ team. A player installs it into Voyage+ from
  a folder, a .zip, or the address where its creator publishes it. It runs only in worlds whose maker named it,
  and only with the tools it listed.
- A module reaches the game through **two doors only: the player's line and the save.** It cannot call Voyage's
  AI, cannot rewrite story text that was told, and cannot change the world's instructions.

What that means for design: a module that should change what the story says (dice, rules, a clock) works out its
result, writes it into the line before it goes out and into the save, and **the world's own instructions tell the
narrator how to read it**. The world's maker writes that rule into the world. Plan for it from the start
(section 10).

## 2. Rules for the AI agent

1. **Only what is in this file exists.** Section 8 lists every tool, section 7 every moment, section 6 every
   module.json key. If the job needs something that is not here, tell your human. Do not invent a tool, a moment
   or a key, and do not guess at Voyage+'s inside.
2. **One classic script.** The entry file is run as a plain script. No `import`, no `export`, no `require`, no
   top-level `await`, no TypeScript, no JSX. If you use a build step, its output is one file with no module
   syntax. There is no Node. Do not use `chrome.*`: the only way to Voyage+ is the `VP` object. You have the
   page's DOM and `VP`, nothing else.
3. **Every tool returns a promise.** `await` it, and catch a refusal: a refused tool rejects with the reason.
4. **`uses` is exact.** List every tool name you call (section 8), and none you do not call. Players read this
   list in plain words before they install.
5. **No save and no files in `gameStart`.** They work from the first turn on (section 9).
6. **Never guess a field of the save.** Read it, log the keys, look, then write. Keep your own data under your
   own key (section 9) or in your own files (section 12).
7. **Always let a held line go.** Release it in a `finally`, also when your code fails (section 10).
8. **Draw only in the places Voyage+ hands out.** Build with `document.createElement` and `textContent`. Never
   put text you did not write into `innerHTML`. Do not select, change or hide Voyage's own elements.
9. **Nothing leaves the browser and nothing comes in.** Everything is in the package. No requests to other
   servers, no scripts, fonts or pictures from the internet, no reading of the site's sign-in data, cookies or
   stored settings. Do not use `localStorage`: use `settings` and `files`. A new version of your module is
   fetched by Voyage+, never by your code (section 20).
10. **Keep the player's words.** Add to the line. Do not replace it without the player seeing why.
11. **You cannot click in your human's browser.** Give exact steps (section 15), and ask for the log lines back.
12. **Small steps.** First the smallest module that runs, unchanged, in a real game. Then one feature, one test.
13. **A new version number for every build you hand over**, with one line on what changed.
14. **The signing key is your human's.** A module that updates from its creator's address has a private key
    file, `module_key_private.pem`. Never open it, print it, copy it or commit it, and never put it in the
    module's folder. Give the tool its path, or let your human run the tool (section 20).

## 3. Ask your human before you write code

1. What should the module do, in one sentence? What does the player see, and what do they click?
2. Which world is it for? Can they edit that world (to add the settings trait)? Should it be locked to their own
   worlds, so a remix does not get it?
3. Should the story react to it? If yes: who adds the rule to the world's instructions (section 10)?
4. Is it played alone or with friends? Must players who join someone's game see anything of it?
5. What must it remember: for this save, or for this player in every save?
6. Pictures or sound? How many, how large on screen?
7. The names: the id (`author.module`), the title and the author name players will see.
8. Should players get new versions from an address of yours: a public GitHub repository, or a folder on your
   website? If yes: which address, and should the module ask players to let it update by itself (section 20)?
   Players can then also install the module from that address. Only a GitHub repository lets a world send its
   players there with one button (section 21).

## 4. Start here: nothing to a working module

**Step 1. Three things to write.** A folder with two files, and one trait in a test world.

`yourname.tracker/module.json`

```
{
  "id": "yourname.tracker",
  "title": "Tracker",
  "about": "Counts the turns of this save and shows them on a card.",
  "author": "Your Name",
  "version": "0.1.0",
  "api": 1,
  "uses": ["panel", "files"],
  "entry": "main.js",
  "files": ["main.js"]
}
```

`yourname.tracker/main.js`

```
const T = VP.tools;
const S = { turns: 0 };

const card = () => ({
  title: 'Tracker',
  rows: [{ label: 'Turns in this save', value: S.turns }],
  buttons: [{ id: 'reset', text: 'Reset' }],
});
const draw = () => T.show(card()).catch(e => T.log('card: ' + e.message));

VP.define({
  // A game starts or is continued. The save is not open yet: no save.edit and no files here.
  async gameStart(ctx) { draw(); },

  // A turn has ended: the place to read and write.
  async turnEnd(ctx) {
    try {
      S.turns = (Number(await T.files.read('turns.txt')) || 0) + 1;
      await T.files.write('turns.txt', String(S.turns));
    } catch (e) { T.log('turnEnd: ' + e.message); }
    draw();
  },

  // A button on the card was clicked. What this returns is drawn as the card.
  async panel(ctx, msg) {
    if (msg && msg.button === 'reset') {
      S.turns = 0;
      try { await T.files.write('turns.txt', '0'); } catch (e) { T.log('reset: ' + e.message); }
    }
    return card();
  },

  stop() { S.turns = 0; },
});
```

In the test world, a trait named exactly **Voyage+ Settings**, in **no trait category**, with this description:

```
{"voyagePlus": 1, "modules": {"yourname.tracker": true}}
```

**Step 2. Your human installs it** (section 15 has the steps to hand over) and plays one turn. The card shows in
the Voyage+ side panel and counts.

**Step 3. The loop.** Change the files. Install from the folder again (the same id replaces the old copy). Reload
the Voyage tab (F5). Play a turn. Read the log.

**Step 4. Share it.** Raise `version`. Zip the folder. Install the .zip once yourself. Write the module's page
(section 17). If players should get later versions without installing each one by hand, give the module an
update address first (section 20). With one, a player can also install the module from that address, with no
.zip to pass around (section 21).

The starter module in `modules_guide\starter\` shows more: dice in the typed action, a bar, a window, a note in
the save, the player's own settings, a world setting. Copy patterns from it.

---

## 5. What a module can do, and with which tool

| You want to | Use | Name for `uses` |
| :- | :- | :- |
| Show numbers, text and buttons in the Voyage+ side panel | `show(view)`, the `panel` moment | `panel` |
| Put a bar above the action box | `slots.open('bar')` | `slots.bar` |
| Open a window over the game | `slots.open('window', {title})` | `slots.window` |
| See the typed action before Voyage does, add to it, or wait for the player's answer first | `line.hold`, the `line` moment, `line.release`, `line.keep` | `line` |
| Offer an action without sending it | `fillAction(text)` | `action` |
| Send an action for the player (a "Rest" button) | `sendLine(text)` | `sendLine` |
| Read the game: who is in the scene, items, places, the party | `save.read(sections)` | `save.read` |
| Change the game: a value, an item, a note of your own | `save.edit(sections, edits)` | `save.edit` |
| Set up a new game before the first action | return edits from `turn0` | `save.edit` |
| Remember things for this save | `files`, or a note under your key in the save | `files` / `save.edit` |
| Remember the player's choices in every save | `settings.load()`, `settings.save(obj)` | none |
| Know which character is this player's own | `me()` | none |
| Do something after every turn | the `turnEnd` moment | |
| Read or write the party chat | the `chat` moment, `sendChat(text)` | `chat` |
| Run on the pages of players who joined someone's game | `"joined": true`, `joinedStart`, `view` | |
| Let a world's maker tune the module | `ctx.config` (the world's settings for you) | |
| Ship tables, words, pictures, sound | data files and `VP.file(name)` | |

**It cannot:**

- call Voyage's AI or any other AI, change the world's instructions, or change story text that was told;
- see or hold another player's typed action, or draw on another player's screen (unless it has a part for joined
  players, section 13);
- reach Voyage+'s own storage, engine, rule packs, its D&D module, or another creator's module;
- run in a world that does not name it, or on Voyage's other pages (it starts when character creation or a game
  opens, not before);
- run in Firefox, on a phone, or in the Voyage+ desktop app;
- carry files that are not text (section 12), or put HTML into its side panel card.

**A shared module must not:**

- read or send anything about the player's account;
- send the save, the story or anything else to another server;
- load or run code from the internet;
- change Voyage's page outside its places, or pass itself off as Voyage or Voyage+;
- send actions or chat as the player without the player asking for it.

## 6. module.json

| Key | Needed | What it is |
| :- | :- | :- |
| `id` | yes | `author.module`. Author part: small letters, digits, dashes. Module part: a small letter first, then letters and digits (no dash, no dot). `tom.calendar`, `ann-k.diceTray`. The same id later is a new version of the same module. |
| `title` | yes | The name players see. |
| `author` | yes | Your name as players see it. Voyage+ puts it under your card's title, and you cannot change that line. |
| `version` | yes | Numbers with dots, compared part by part: 1.10.0 is newer than 1.9.2. |
| `api` | yes | The number `1`. |
| `entry` | yes | The file with your code. |
| `files` | yes | Every file of the package, the entry too. Only listed files are taken. A file in a subfolder is listed with forward slashes: `data/tables.json`. |
| `about` | no | One line for the install screen and the lists. |
| `uses` | no | The tools you call. Only these ten names: `save.read`, `save.edit`, `line`, `sendLine`, `panel`, `chat`, `action`, `files`, `slots.bar`, `slots.window`. |
| `who` | no | `"creator"` (the default): runs where a world names it. `"player"` asks for every world, which only the Voyage+ team grants, version by version. Leave it out. |
| `worlds` | no | Your own lock: a list of world ids where the module may run. Empty or left out: any world that names it. A remix has a new id, so it does not get the module. |
| `joined` | no | `true`: it also runs on the pages of players who join someone else's game (section 13). |
| `needs` | no | `{"layouts": [37, 38]}`: the save layouts it works with. Leave it out. |
| `update` | no | `{"from": ..., "key": ..., "auto": ...}`: the address where players get new versions, and your public key (section 20). Without it a new version is installed by hand. With it, `version` is numbers with dots, four at most (`1.2.0`, `2.0.0.1`). |

A world's id is in its address (`voyage.io/world/<id>/...`), and at run time in `ctx.env.world`.

## 7. Your code and the moments

Your entry file runs once, when a game first switches the module on. It has:

| | What it is |
| :- | :- |
| `VP.define({...})` | Call it once, with your moments and, if you want, `onEvent(ev)`. A second call throws. |
| `VP.tools` | The tools (section 8). Use them in button clicks and timers. The same tools are on every moment's `ctx`. |
| `VP.file(name)` | The text of one of your data files, or `null`. |
| `VP.info` | `{id, title, version, fp}` of your module. |

Every moment gets `ctx` first: `ctx.config` (the world's settings for your module, or `{}`), `ctx.env`
(`{layout, host, world, joined, late}`), `ctx.info`, and the tools.

- `env.host`: `true` on the page that hosts the game, `false` on a joined player's, `null` before it is known.
- `env.late`: `true` when the module started while a game was already running (the page was reloaded).
- `env.layout`: 37 or 38. Do not branch on it: the save has one shape for you (section 9).

| Moment | When | Voyage+ waits |
| :- | :- | :- |
| `lobby(ctx)` | Character creation of a Voyage+ world opened. | 15 s |
| `gameStart(ctx)` | A game starts or is continued. No save and no files yet. | 15 s |
| `turn0(ctx)` | A new game, before the first action. Return `{sections: [...], edits: [...]}` to change the first save, or nothing. | 15 s |
| `line(ctx, h)` | The player sent a typed action and you hold actions. `h`: `{id, text, typed, player}`. | until you release it |
| `lineGone(ctx, h)` | A line you held went out by itself: its time ran out. | not waited for |
| `checks(ctx, body)` | Voyage has read the actions, in the middle of a turn. `body` is Voyage's own message: log it before you rely on it. | not waited for |
| `turnEnd(ctx, body)` | A turn has ended. The best place to read and change the save. | 20 s |
| `state(ctx, save)` | The whole save after every turn, only if you asked with `save.eachTurn(true)`. Large: prefer `save.read` in `turnEnd`. | not waited for |
| `panel(ctx, msg)` | A button on your card was clicked. `msg`: `{t: 'click', button: '<id>'}`. Return a view to redraw the card. | 8 s |
| `joinedStart(ctx)` | In place of `gameStart`, on a joined player's page (only with `"joined": true`). | 15 s |
| `view(ctx, save)` | On a joined player's page: each view of the game the server sends. | not waited for |
| `chat(ctx, body)` | The party chat changed. | not waited for |
| `stop(ctx, why)` | The game is over or the module was switched off. Your places are closed for you. Clear your timers here. | 3 s |
| `onEvent(ev)` | Something happened to one of your places: `{slot: 'window', closed: true}`. | |

- A moment may be `async`.
- When a waited moment takes longer than its time, Voyage+ stops waiting, writes *no answer to <moment>* to its
  log, and the game goes on.
- When a moment throws, Voyage+ can switch your module off for the rest of that game. **Wrap the body of every
  moment in `try`/`catch` and log the error.**
- Moments that are not waited for: return quickly and do long work on your own.

## 8. The tools

All of them are on `VP.tools` and on `ctx`. All return a promise.

| Tool | `uses` | What it does |
| :- | :- | :- |
| `save.read(sections?)` | `save.read` | The save, or only the sections you name: `save.read(['characters'])`. |
| `save.status()` | `save.read` | A short status of the game, or `null` before the save is open. Log it to see what it holds. |
| `save.partyId()` | `save.read` | The party's id. |
| `save.eachTurn(on)` | `save.read` | Have the whole save sent to your `state` moment after every turn. |
| `save.edit(sections, edits)` | `save.edit` | Change the save. Answers `{ok: true}` or `{ok: false, error}`. |
| `line.hold(on)` | `line` | Hold the player's typed actions for your `line` moment. |
| `line.release(id, text?)` | `line` | Let a held action go: with your text (up to 4,000 characters), or unchanged without it. |
| `line.keep(id, ms)` | `line` | Ask for more time on a held action: 1 second to 10 minutes. |
| `undo.guard(on)`, `undo.done()` | `line` | Make Voyage's undo wait until you have put your own writes back. Only for modules that write the save every turn. |
| `sendLine(text)` | `sendLine` | Send an action as the player, as if typed (up to 2,000 characters). Players see "Can send actions as you": ask for it only if you must. |
| `show(view)` | `panel` | Put your card in the side panel, or redraw it. |
| `sendChat(text)` | `chat` | Write in the party chat as the player (up to 2,000 characters). Do not start with `[V+]`: those lines are hidden. |
| `fillAction(text)` | `action` | Put words into the action box without sending them (up to 2,000 characters). Answers `false` while the box is closed. |
| `slots.open('bar')` | `slots.bar` | A place above the action box. Answers `{selector}`. |
| `slots.open('window', {title})` | `slots.window` | A window over the game, with a title and a close button. Answers `{selector}`. |
| `slots.close(name)` | the same | Take a place away. |
| `files.read(name)` | `files` | The text of one of your files for this save, or `null`. |
| `files.write(name, text)` | `files` | Replace a file (up to 2,000,000 characters). |
| `files.append(name, text)` | `files` | Add to a file (up to 200,000 characters a call). |
| `files.list()` | `files` | The names of your files for this save. |
| `settings.load()`, `settings.save(obj)` | none | This player's settings for your module, the same in every save. |
| `me()` | none | The name of this player's own character, or `null` while it is not known yet. |
| `view()` | none | The last view of the game a joined player's page got. |
| `log(text)` | none | A line in Voyage+'s log under your module's id (up to 500 characters). |

## 9. The save

**One shape.** Each section holds its entries by name, whichever way Voyage lays the save out:

```
characters['Hugh Tanner']           the player characters
npcs['Kerri Evenwood']              the NPCs
parties['<party id>'].partyState    where the party is, who is in the scene
locations, regions, realms, factions, itemTypes, traits, traitCategories, abilities, skills,
resourceSettings, storyStarts, npcTypes, quests, worldLore, ...
```

**Look before you build.** Field names differ between kinds of entry and can change with Voyage's versions. Do
not write them from memory. Run this once, and have your human paste the log back:

```
const s = await T.save.read(['characters', 'npcs', 'parties']);
for (const sec of Object.keys(s)) {
  const names = Object.keys(s[sec] || {});
  T.log(sec + ': ' + names.length + ' entries, first: ' + names[0]);
  if (names[0]) T.log(sec + ' keys: ' + Object.keys(s[sec][names[0]]).join(', ').slice(0, 400));
}
```

The community wiki at wiki.unofficial.voyage documents the fields of a world's entities (it is not Voyage's own
site). What a live save holds is still the last word.

**Read only what you need.** A whole save can be several megabytes. Name the sections.

**Edits are data.** `save.edit(sections, edits)` names the sections it changes and a list of edits. Voyage+
applies them to a fresh copy and writes it. All the edits go in, or none do.

| Edit | What it does |
| :- | :- |
| `{op: 'set', path, value, expect?}` | Put a value at the path. With `expect`: only if what is there now equals it. |
| `{op: 'remove', path, expect?}` | Take a key out of an object, or an item out of a list. |
| `{op: 'push', path, value}` | Add an item at the end of a list. |
| `{op: 'merge', path, value}` | Copy the keys of `value` into the object at the path. Makes that object if its last key is not there yet. |

- A path starts with the section's name, and that section has to be in `sections`.
- Each further step is a key, a list index, or `{key: value}` for the item of a list whose key has that value:
  `{id: 'n12'}`.
- At most 500 edits in one call.

**Your own data in the save** goes under the entry's `vp` object, under your module's id:

```
const me = await T.me();
if (me) {
  const r = await T.save.edit(['characters'], [
    { op: 'merge', path: ['characters', me, 'vp'], value: {} },                            // makes vp if needed
    { op: 'merge', path: ['characters', me, 'vp', 'yourname.tracker'], value: { n: 3 } },  // your own key in it
  ]);
  if (!r || !r.ok) T.log('note: ' + ((r && r.error) || 'no answer'));
}
```

**Changing Voyage's own fields** (health, items, places) works the same way and is your module's
responsibility. Use `expect` so you never write over a value that changed since you read it.

**When to write.** In `turnEnd`, or when the player clicks one of your buttons. A write in the middle of a turn
can be refused: keep it and try again in the next `turnEnd`.

**A new game.** `turn0` can change the save before the first action:
`return { sections: ['characters'], edits: [...] }`. It runs only in a new game, never in a continued one.

**Voyage's undo.** The player can take a turn back. Your files stay as they were, and what you wrote into the
save in that turn may be gone. Do not assume turns only go forward: read again before you trust what you
remember.

## 10. The player's line

```
VP.define({
  async gameStart(ctx) { await T.line.hold(true); },

  async line(ctx, h) {
    let out;                                   // undefined: the line goes out as the player wrote it
    try {
      out = work(h.text);                      // your own function: the new text, or undefined
    } catch (e) { T.log('line: ' + e.message); }
    finally { await T.line.release(h.id, out).catch(() => {}); }
  },

  lineGone(ctx, h) { T.log('a line went out by itself: ' + (h && h.why)); },
});
```

- A held line goes out by itself after about 15 seconds. Then `lineGone` tells you, and what you would have
  added is lost for that turn.
- If you must ask the player something first (a window with a choice), call `T.line.keep(h.id, ms)` before the
  15 seconds are up, and release when they answer.
- You only get the actions of the player whose page you run on.
- When several modules hold actions, each gets the action in turn. Yours may already carry another module's
  additions: add yours, leave theirs.
- An action you send with `sendLine` is held like a typed one, so your own `line` moment sees it too. Mark such
  lines (keep the text you sent in a variable) so you do not handle your own line twice.

**Steering the story.** The narrator reads the line. Put your result where it can read it, in one fixed form:

```
I pick the lock. [Lockpicking: 17 against 15, success]
```

Then the world's maker adds one rule to the world's story instructions, in their own words, for example: *a
result in square brackets at the end of the player's action is final: tell it as written, and do not roll or
decide it again.* Without such a rule the narrator may ignore your note or tell it differently. Test the wording
on the model the world's players use, and keep the form the same in every line.

Facts that must last longer than one turn (an item, a wound, the hour) belong in the save, where the narrator
finds them every turn.

## 11. The screen

**The card** in the Voyage+ side panel is data. Voyage+ draws it:

```
{
  title: 'Tracker',                                // up to 80 characters
  text: ['One or more lines of text.'],            // up to 20 lines of 400 characters
  rows: [{ label: 'Last roll', value: 17 }],       // up to 30 rows (label 60, value 200 characters)
  buttons: [{ id: 'roll', text: 'Roll a d20' }],   // up to 12 buttons (id and text 40 characters)
}
```

No HTML and no code: everything is shown as text. A click calls `panel(ctx, {t: 'click', button: 'roll'})`.
Call `T.show(card())` again whenever your numbers change.

**Places on the game screen.** Voyage changes its page often. Voyage+ keeps your places in the right spot, so
draw only inside them:

```
const at = await T.slots.open('bar');             // or T.slots.open('window', { title: 'My rolls' })
const root = document.querySelector(at.selector);
if (root) { root.textContent = ''; root.appendChild(myElement); }
```

- **bar:** above the action box, one line high. It is hidden while Voyage plays a turn's story and while one of
  Voyage's own windows is open, so nothing the player must see belongs only there. Several modules' bars stand
  one above the other.
- **window:** over the game, with your title and a close button. When the player closes it, `onEvent` gets
  `{slot: 'window', closed: true}`. Open it again with `slots.open`.
- **fillAction(text):** words into the action box. The player sends them.
- These are the only two places. There is no place inside Voyage's character panel, its lobby or its NPC cards.
- Style your elements with inline styles. Do not add style sheets that could reach Voyage's page.

## 12. Files, settings, data, pictures, size

- **Files** (`files`): text files of your own, kept with this save in this browser. They are not on Voyage's
  server and not on the player's other computers. Names: letters, digits, dots, dashes, underscores, up to 80
  characters. They work from the first turn on.
- **Settings**: `settings.load()` and `settings.save(obj)`. The player's own choices for your module (a switch, a
  colour), the same in every save, kept in this browser.
- **Data files** that come with the package: `VP.file('words.json')`. Put the words players see in one, so they
  are easy to change or translate.
- **Text only.** Every listed file is read as UTF-8 text. A picture, sound or font file is refused at install.
  Put it in as base64 text inside a `.json` or `.js` file and turn it back in your code. Base64 makes a file
  about a third bigger.
- **Pictures on Voyage's page are not tested yet.** A picture from a `data:` or `blob:` address may not show. If
  it does not, decode it yourself (`createImageBitmap`) and draw it on a canvas.

**Size.** Voyage+ sets no size limit of its own. The maker decides, and the players pay for it:

- The whole package is kept in the player's browser. At every game start all of it is sent to the page and your
  code is run. Voyage+ waits 8 seconds, plus 1 second for each MB, for your code to load.
- Chrome passes at most 64 MB in one piece, and a module travels in one piece. A bigger one is refused at
  install. The count is the package as JSON, where a quote, a backslash and a line break take two characters.
- A rough budget: a rules or panel module under 1 MB, an animated one under 10 MB. Past about 20 MB players
  notice the wait at game start.
- Keep: the code, the words, the data your code reads, the pictures and sounds it shows.
- Leave out: test saves, source maps, `node_modules`, build tools, notes, the readable copy of a library you
  also ship minified, full-size originals of pictures you shrank.
- Pictures as WebP at the size they show. Shapes and simple motion as SVG or CSS. One sprite sheet rather than
  many frames. Sound as short Ogg Opus loops. One library for one job, minified.

## 13. Games with friends

- Your module runs on the **host's** page. It reads and changes the save for everyone. It holds only the host's
  own typed actions and draws only on the host's screen.
- **Whose character?** `await T.me()` is the name of this page's own character. Voyage+ learns it from the
  player's first typed action that waits for the others. Until then it is `null`. If the save holds exactly one
  player character, you can take that one. Never take "the first character in the save".
- **A part for joined players** (`"joined": true`): on a joined player's page your module starts with
  `joinedStart`, and gets each view of the game (the `view` moment, the `view()` tool) and the party chat. The
  save cannot be read or changed there. Every player then needs your module: tell the world's maker to set
  `"everyone": true` for it. This part has not been tested in a live game yet, so test it with two players
  before you promise it.

## 14. Cases: what you see, what it means, what to do

**At install** (the options page says *This cannot be added:* and one of these)

| Message | Do this |
| :- | :- |
| *There is no module.json in it.* | module.json must be at the top of the folder or .zip, or inside one top folder. |
| *Its module.json is not valid JSON: ...* | Fix the JSON: no comments, no trailing commas, double quotes. |
| *Its id has to name the author and the module, like "tom.calendar".* | See the id rule in section 6: a capital in the author part, a dash in the module part, or no dot. |
| *It is made for Voyage+ tools version N.* | `"api"` must be the number `1`, not `"1"`. |
| *Its module.json needs "title".* (or author, version, entry) | Add the key, as text. `"version": "1.0.0"`, not a number. |
| *"uses" can only name these: ...* | A name on `uses` is not one of the ten in section 6. |
| *module.json lists X, and it is not there.* | The file is missing, or its name or folder differs (capital letters count). |
| *X is not a text file.* | A picture or sound was listed. Put it in as base64 text (section 12). |
| *Not installed: it is N MB, and Chrome passes at most 64 MB ...* | Make the package smaller (section 12). |
| *Unsupported packing in X* or *Not a .zip file* | Make a plain .zip (no password, the usual packing). |
| *"update.from" is "github:owner/repository" or the https address of a folder, ending in "/".* | Fix `from` (section 20): `https` only, no `?`, no user name, and a folder's address ends in `/`. |
| *"update.key" has to be your public key: the one line of module_key_public.txt.* | Put in that one line, whole: 88 characters, `B` first, `=` last. Not the private key, and not the file's name. |
| *"update" does not know "X". It takes "from", "key" and "auto".* | Take the other key out of the block. |
| *"update.auto" is true or false.* | `true` or `false`, without quotes. |
| *A module that updates through Voyage+ needs a version of numbers with dots ...* | `1.2.0`, not `v1.2` or `1.2-beta`. |

**In a game** (Voyage+'s log, under your module's id)

| Message | Do this |
| :- | :- |
| *its code did not load: ...* | Your entry file threw while it first ran. Usual causes: `import` or `export`, top-level `await`, a typing mistake, or using the text of a data file that is not on `files` (`VP.file` answers `null` for it). |
| *its code did not load: no answer in N s* | The entry file never finished: a loop, or too much work at the top. Do less before `VP.define`. |
| *the module did not connect, so gameStart was not given to it* | "Allow User Scripts" is off, or the tab was open before the install. Turn it on, reload the tab. |
| *This module did not list X.* | Add the name to `uses`, install again. |
| *There is no tool called X.* | You invented a tool. Use section 8. |
| *The save is not open yet: ...* | A `save.edit` or `files` call in `gameStart`. Move it to `turnEnd`, a button, or `turn0`. |
| *No game is running for this module yet.* | A tool was called before the first moment. Call tools from moments and from clicks after them. |
| *no answer to turnEnd in 20 s* | The moment took too long. Do less, or do the long part without waiting for it. |
| *Edit 2 (set): what is there is not what the module expected (the save changed).* | An `expect` did not match. Read the save again and decide again. |
| *Edit 1 (merge): no key "vp" (step 3).* | A step of the path is not there. Make it first with a `merge` (section 9). |
| *Edit 1 (set): the section X is not one of the sections this save changes.* | Put the section in the first argument of `save.edit`. |
| *At most 500 edits at once.* | Split the write. |
| *A file name has letters, digits, dots, dashes and underscores only.* | Rename the file: no slashes, no spaces. |
| *There is no place called X. The places: bar, window.* | Only these two exist. |
| *VP.define can be called only once.* | One call, with all moments in it. |
| *Voyage+ closed the channel.* | Voyage+ was reloaded or went idle for a moment. The channel opens again by itself: try the call once more a second later. If it keeps happening, the tab holds an old copy of the module: reload the tab. |
| *It stopped after an error (...)* | A moment threw and the module is off for this game. Fix it, and wrap moments in `try`/`catch`. |

**In the side panel's module list**

| Message | Do this |
| :- | :- |
| *This world does not use it.* | The world's settings trait does not name your id (section 15). |
| *Its maker allows it only in their own worlds.* | Your `worlds` lock does not list this world's id. |
| *It asks to work in every world, and it is not on Voyage+'s list for that.* | Take `"who": "player"` out. |
| *Not installed* / *This world needs ... You have an older one.* | Install it, or the newer version. |
| *A player who lacks it gets it from github.com/...* | The world's settings name your module's address and key as the installed copy has them. Nothing to do. |
| *This world sends a player who lacks it to X, but the copy you have gets its updates from Y. ...* | `update.from` in the world's entry is not the module's. The world's maker copies the line again with **Copy for a world** (section 21). |
| *This world names another key for it than the copy you have carries. ...* | `update.key` in the world's entry is not the module's. The same fix. |
| *This world's settings say where players get it, but Voyage+ cannot use what they say: ...* | The world's `update` block does not read: `from` has to be `github:owner/repository`, and `key` the 88 characters. The same fix. |
| *This world sends a player who lacks it to X. The copy you have names no update address ...* | The copy installed here has no `update` block: an older version, or one from before the block was added. Install the published version. |

**When a player updates** (on the module's line on the options page, after *The last look failed:* or *Not
updated:*, and in the Log under Modules from other creators)

| Message | Do this |
| :- | :- |
| *Nothing is published there yet.* | The address has no `module-update.json.sig`. On GitHub: there is no release yet, or it is a draft or a pre-release, or the three files are not attached to it, or the repository is not public. |
| *The update is not signed by this module's creator.* | The release was signed with another key, or `module-update.json` changed after `make`. Make the release again, with the key whose public half is in the version players have. |
| *The download does not match the update list.* | The zip at the address is not the one `make` wrote with that list. Publish the three files of one `make` together. |
| *The update list names a file that is not there (X).* | The zip was not uploaded, or it was renamed. |
| *The update address has a signature and no list.* | `module-update.json` was not uploaded. |
| *The update list is for another module (X).* or *The download is another module (X).* | Another module's files are at this address. |
| *This version changes where its updates come from, or its key.* | `from` or `key` differs from the version players have. Put the old values back. A move to another address or key reaches players by hand only (section 20). |
| *The update address sends Voyage+ on to another address.* | The website redirects. Put the three files where `from` answers itself. |
| *The update address answered N.* or *did not answer (...)* | The address is wrong, not public, or down. |
| *There is nothing newer at X.* | The published `version` is not higher than the one the player has. |
| *Voyage+ may not reach that address yet.* | The player clicks **Allow** on the module's line and answers the browser's question. Expect it for a website of your own. |
| *X 1.3.0 is out. New in what it can do: ...* | The new version has more names in `uses` than the one the player has. The player reads them and clicks **Allow that and update**. Nothing to fix. |

**When a player installs from a link** (the options page says one of these under the address box; section 21)

| Message | Do this |
| :- | :- |
| *That is not an address Voyage+ can use. ...* | The player pasted something that is not the repository's address. Give it to them as `github.com/owner/repository`. |
| *The latest release at X has no Voyage+ module in it. ...* | The causes of *Nothing is published there yet.*: no release, a draft or a pre-release, the three files not attached, or the repository not public. |
| *The download does not match its list.* | The zip at the address is not the one `make` wrote with that list. Publish the three files of one `make` together. |
| *The module at this address does not say where its updates come from ...* | The published version has no `update` block. Add it (section 20) and publish again. |
| *This module gets its updates from X, not from the address you gave.* | `update.from` names another address than the one the files are at. The player pastes X, or you fix `from` and publish again. |
| *The download at X is not signed with the key it carries.* | The list was signed with another key than `update.key`, or it changed after `make`. Make the release again with the right key. |
| *This download is not signed by the creator the world names.* | A world's entry names another key than the one your release is signed with. The world's maker copies the line again with **Copy for a world**. If the world's key is yours, your release is signed with the wrong key. |
| *This module carries another key than the world names.* | The same as the row above. |
| *X holds A, not the module this world names (B).* | The world's entry for module B names module A's address. The world's maker fixes the entry. |
| *It changed at its address since you looked. Look again.* | You published a new version between the player's click on Check link and their click on Install. They click Check link again. Nothing to fix. |
| *Voyage+ may not reach X, so it cannot look there.* | The player answered no to the browser's question about a website of your own. They click Check link again and answer yes. |

**Nothing happens at all.** Check, in this order: "Allow User Scripts" is on for Voyage+; the trait is named
exactly `Voyage+ Settings`, sits in no category, and its JSON has `"voyagePlus": 1`; the id in the trait is the
id in module.json, letter for letter; the tab was reloaded after the install; a game is open (a module does not
run on the world's page or in Voyage's menus).

**Situations to design for**

| Situation | What to do |
| :- | :- |
| The player reloads the page in the middle of a game | Your entry runs again and what you kept in memory is gone. `env.late` is `true`. Load your state from your files or the save at the first `turnEnd`, `line` or click (not in `gameStart`), and show a plain card until then. |
| The first turn has not happened yet | No save, no files. Show the card, hold lines if you need them, wait. |
| `me()` answers `null` | Skip what needs the player's own character this turn, and say so in the log. Do not guess. |
| The save changed between your read and your write | Use `expect`, and on a refusal read again. |
| A write was refused in the middle of a turn | Keep the edits in a list and send them in the next `turnEnd`. |
| Your line work can fail | Release in `finally`, with the text unchanged. |
| You need the player's answer before the line goes | Open a window, call `line.keep`, release on the click, and release unchanged if the window is closed. |
| The player closes your window | `onEvent` tells you. Keep your state, offer a button on the card to open it again. |
| The game ends or the module is switched off | `stop` runs. Clear timers and listeners, drop what you remember. |
| A world sets nothing for your module | `ctx.config` is `{}`. Every setting needs a default. |
| A setting from the world has the wrong type | Check it (`typeof`), fall back to the default, log one line. |
| The player has an older version than the world needs | The world's maker sets `"need"`. Raise your version when you change what a world relies on. |
| Another module also holds lines or has a bar | Add to the line, never replace it. Keep your bar one line high. |
| Voyage changes its page | Your places follow. Anything you did to Voyage's own elements breaks, so do nothing to them. |
| The save is large | Read named sections, once a turn. Do not ask for `save.eachTurn` unless you need the whole save. |

## 15. Testing with your human

Hand these steps over as they are.

**Once:**

1. Open `chrome://extensions`, click **Details** on Voyage+, and turn on **Allow User Scripts**.
2. Make a test world (a copy of yours, or a small new one). Add a trait named **Voyage+ Settings**, in **no
   trait category**, with a description like the one in section 4. If the world already has this trait, add the
   `modules` key to the JSON that is there.

**Every build:**

1. Open the Voyage+ options page (the **Options** button at the top of the side panel).
2. Under **Modules from other creators**, click **Install from a folder** and pick the module's folder. Read
   what it says, click **Install**.
3. Reload the Voyage tab (F5), then start or continue a game in the test world.
4. Play one turn.

**What to send back to the agent:**

- the line the options page showed after the install;
- the **Log** on the options page, under Modules from other creators;
- Voyage+'s own log, where `T.log(...)` lines and errors go. To see it: turn on **Developer view** on the options
  page, and the side panel shows a **Log**. The side panel's **Report a bug** also puts it in a text file;
- the Voyage tab's DevTools console (F12), if the module uses `console.log`;
- what was on the screen: the card, the bar, the window.

**The world's settings**, for the world's maker:

```
{
  "voyagePlus": 1,
  "modules": {
    "tom.calendar": { "need": "1.2.0", "title": "Calendar", "author": "Tom", "startYear": 1492,
                      "update": { "from": "github:tom/calendar", "key": "<the module's public key>" } },
    "ann.music": { "optional": true }
  }
}
```

| Key | What it does |
| :- | :- |
| `need` | The lowest version that works with the world. An older one counts as missing. |
| `optional` | `true`: the world works without the module. Without this key the module is required: a host who lacks it gets a notice, and the world's own Voyage+ features stay off. |
| `everyone` | `true`: every player needs it, also to join. Without it only the host needs it. |
| `title`, `author` | What to show a player who does not have the module yet. |
| `update` | Where a player who lacks the module gets it: the module's own `from` and `key` (section 21). The player's notice then has a button, **Get it**. Only `github:owner/repository` counts, and only with the key. |
| any other key | Settings for the module. It reads them as `ctx.config`. Say in your module's page which keys you read. |

If the JSON does not fit in one description, go on in traits named **Voyage+ Settings 2**, **Voyage+ Settings 3**.

The world's maker does not type a module's line. On the Voyage+ options page, **Copy for a world** on the
installed module's line copies it, `update` block included (section 21). The maker pastes it into `"modules"` and
adds the module's own settings.

## 16. Before you say "done"

- [ ] It installs from the folder and from the .zip with no message.
- [ ] In the test world the card shows, and three turns play with no line of yours in the log that says
      *no answer*, *did not list* or *stopped after an error*.
- [ ] `uses` holds every tool you call and none you do not.
- [ ] Nothing reads or writes the save or files in `gameStart`.
- [ ] Every held line is released on every path, also when your code throws.
- [ ] A page reload in the middle of a game brings your state back.
- [ ] It behaves in a save with two player characters (`me()` can be `null`).
- [ ] `stop` clears timers and listeners.
- [ ] No request to another server, no code from the internet, no `innerHTML` with text you did not write,
      nothing done to Voyage's own elements, no `localStorage`.
- [ ] Every world setting has a default.
- [ ] `version` is raised, and the size of the package is known.
- [ ] If the story should react: the world's rule is written, and it was tested on the world's model.
- [ ] If it has an update address: `check` passes on the release folder, the three files come from one `make`,
      the private key is in none of them and in no repository, and the GitHub release is neither a draft nor a
      pre-release (section 20).
- [ ] If its update address is a GitHub repository: on a browser profile without the module, **Check link** with
      the repository's address shows the module's card, and **Install** installs it (section 21).

## 17. Sharing: the module's page

Players and world makers need these, in this order:

```
Name, version, author
What it does, in two sentences
What it can do on your computer (the "It can" list from the install screen, in the same words)
Size
For world makers: the line for the Voyage+ Settings trait (Copy for a world gives it), and every setting it reads
  with its default
For world makers: the rule to add to the world's story instructions, if it has one
Played alone / with friends: what joined players see
Where it gets new versions from, and whether it asks to update by itself
The address players paste to install it from a link, if it has one
What changed in this version
Where to report a problem
```

## 18. Quick reference

```
module.json   id author.module | title | author | version | api 1 | entry | files [...]
              about | uses [...] | worlds [...] | joined | who | needs | update {from, key, auto}
uses          save.read  save.edit  line  sendLine  panel  chat  action  files  slots.bar  slots.window
code          one classic script | VP.define({moments}) once | VP.tools | VP.file(name) | VP.info
moments       lobby 15s  gameStart 15s  turn0 15s  turnEnd 20s  panel 8s  stop 3s  joinedStart 15s
              line  lineGone  checks  state  view  chat  onEvent   (not waited for)
ctx           ctx.config  ctx.env {layout, host, world, joined, late}  ctx.info  + the tools
save          save.read([sections])  save.edit(sections, [{op, path, value, expect}])  save.status()
              save.partyId()  save.eachTurn(on)      ops: set  remove  push  merge
line          line.hold(on)  line.release(id, text?)  line.keep(id, ms)  undo.guard(on)  undo.done()
screen        show(view)  slots.open('bar'|'window', {title})  slots.close(name)  fillAction(text)
other         files.read|write|append|list  settings.load|save  me()  view()  sendLine  sendChat  log
card          title 80 | text 20 x 400 | rows 30 (60 / 200) | buttons 12 (40 / 40)   characters
per call      save.edit 500 edits | files.write 2,000,000 | files.append 200,000 | line.release 4,000
              sendLine 2,000 | sendChat 2,000 | fillAction 2,000 | log 500   characters
size          no limit of Voyage+'s own | Chrome's ceiling 64 MB as JSON | text files only
              load wait 8 s + 1 s for each MB | a held line goes by itself after about 15 s
world         trait "Voyage+ Settings", no category:
              {"voyagePlus": 1, "modules": {"author.module": true | {need, optional, everyone, title,
              author, update {from, key}, ...your keys}}}
needs         Chrome, Brave or Edge 138 or newer, on a computer | "Allow User Scripts" on for Voyage+
updates       update.from "github:owner/repository" or "https://site/folder/" | update.key: module_key_public.txt
              node module_update.js keygen <a folder outside the module>
              node module_update.js make <module folder> <new folder> --key <module_key_private.pem>
              node module_update.js check <that folder> --key <module_key_public.txt>
              publish all three: <id>-<version>.zip  module-update.json  module-update.json.sig
from a link   player: options page, paste github.com/owner/repository, Check link, then Install on the card
              world: "update": {from "github:owner/repository", key} in the module's entry gives players Get it
              world's maker: Copy for a world on the installed module's line copies the whole entry
```

## 19. Version notes

- **Voyage+ 0.9.4.5 and older:** a module's whole package may be at most 5 MB. The build after it has no limit of
  Voyage+'s own (section 12). If your players may still be on 0.9.4.5, stay under 5 MB or say which Voyage+ your
  module needs.
- **Voyage+ 1.0.1 and older** do not read the `update` block. The module installs there, and each new version
  is installed by hand. Updates from your address need Voyage+ 1.0.2 or newer on the player's computer.
- **Voyage+ 1.0.2 and older** have no install from a link, no **Get it** on a world's notice and no **Copy for a
  world** (section 21). Voyage+ 1.1 is the first with them. There a player installs from a folder or a .zip. A world's `update` key does no harm
  there: it is not used, and the module sees it in `ctx.config` like any other key.
- **Tools version 1** is the only version so far. `"api": 1` in module.json names it.

## 20. Updates from the creator's own address

From Voyage+ 1.0.2 a module can name an address of its creator's where new versions are published. Voyage+ looks
there when the browser starts and every 6 hours. The player then updates with one click, or with none if they
allowed that when they added the module. Your code takes no part in it: Voyage+ does the fetching, and rule 9
stays as it is.

**What you need from your human**

- `module_update.js`. It is in the folder `modules_guide` on Voyage+'s GitHub page, next to the longer reference.
  It needs Node 16 or newer and nothing else. Use it as it is. Do not rewrite it, and do not make its files by hand.
- The address: a public GitHub repository, or a folder on a website of theirs.
- Who runs the two commands that take the key. If you cannot run Node on their computer, they run the commands
  and paste back what the tool prints.

**Once: the key and the update block**

1. Make the key in a folder outside the module and outside every repository:

   ```
   node module_update.js keygen ../calendar_keys
   ```

   It writes `module_key_private.pem` and `module_key_public.txt`. Tell your human to keep a second copy of the
   private file somewhere safe. Rule 14 holds for you from here on.
2. Add the block to module.json. `key` is the one line of `module_key_public.txt`:

   ```
   "update": {
     "from": "github:tom/calendar",
     "key": "<the one line of module_key_public.txt>",
     "auto": true
   }
   ```

   | Key | Needed | What it is |
   | :- | :- | :- |
   | `from` | yes | `github:owner/repository`: the release GitHub marks "Latest" in that public repository. Or the https address of a folder, ending in `/`: `https://tomsmods.example/calendar/`. |
   | `key` | yes | The public key: 88 characters, `B` first, `=` last. |
   | `auto` | no | `true`: the player is asked once, on the install screen, whether the module may update by itself. The box is not ticked. Without `auto`, every update is one click. |

3. Raise `version` and share that version the usual way (section 4, step 4). Players get updates from the first
   version they install that has the block. Versions they installed before it are updated by hand one more time.

**For each new version**

1. Raise `version` in module.json. It has to be higher than the last one you published: 1.10.0 is higher than
   1.9.2.
2. Make the release into a new, empty folder outside the module:

   ```
   node module_update.js make calendar ../calendar_release_1.3.0 --key ../calendar_keys/module_key_private.pem --notes "Moon phases"
   ```

   It writes three files: `tom.calendar-1.3.0.zip` (module.json and the files it lists, nothing else),
   `module-update.json` (the id, the version, the zip's name, size and sha256, your notes) and
   `module-update.json.sig` (the signature of that list).
3. Check the folder the way Voyage+ will:

   ```
   node module_update.js check ../calendar_release_1.3.0 --key ../calendar_keys/module_key_public.txt
   ```

   If it fails, stop and fix the cause. Do not publish.
4. Publish all three files where `from` points. This is your human's step, or yours only when they tell you to.
   - **GitHub:** a new release of the repository with the three files attached. It must not be a draft or a
     pre-release: Voyage+ reads the release marked "Latest". With GitHub's own tool, run in the release folder:

     ```
     gh release create v1.3.0 tom.calendar-1.3.0.zip module-update.json module-update.json.sig --repo tom/calendar --notes "Moon phases"
     ```

   - **A website:** the three files in the folder `from` names, under these names. The files have to be at that
     address itself. Voyage+ follows no redirect there, not even to another page of the same site.
5. Test it as a player: with the older version installed, open the Voyage+ options page, click **Check for
   updates**, then **Update** on the module's line. The page then says "Calendar is now 1.3.0.", and an open
   Voyage tab is reloaded.

**What Voyage+ checks before it takes an update**

| Check | If it fails |
| :- | :- |
| The list is signed with the key of the version the player has | Refused. Nothing changes. |
| The list is for this module's id, and its version is higher | Nothing is offered. |
| The zip has the size and the sha256 the list gives | Refused. Nothing changes. |
| The module inside passes everything an install by hand checks (section 14) | Refused with the same message. |
| The module inside has the same `from` and `key` as the version the player has | Refused. Such a version is installed by hand. |
| The new version has more names in `uses`, or asks for every world | The player is asked first, also when the module updates by itself. |

**What an update cannot change**

- `id`. Another id is another module.
- `update.from` and `update.key`. They are fixed by the version a player installed by hand. To move the
  repository or change the key, your human shares a version by hand, and the install screen tells the player
  that its updates now come from another place.
- If the private key is lost, no update can reach the players. The way out is the same: a version with a new key,
  shared by hand.

**What players see**

- The module's line on the options page says where its updates come from and what the last look found.
- A newer version: "Calendar 1.3.0 is out." on that line, with **Update**, and on a bar on the Voyage page whose
  **Update** opens the options page. After the click on the line, Voyage+ waits for a turn in progress, installs
  the version and reloads the player's open Voyage tabs.
- A player who ticked "Let it update by itself" gets the version with no click, while no Voyage tab is open.
- A website other than GitHub: the browser asks the player once whether Voyage+ may reach it.

**Rules for you**

- The three files of a release come from one `make`. Never edit one, and never replace one alone. A changed
  module means a new `version` and a new `make`.
- Never publish a release whose `check` failed.
- Do not lower `version`, and do not publish the same `version` twice with different files.
- Adding names to `uses` in an update makes every player answer a question. Say so to your human before you
  do it.
- Keep the release folders out of the module folder. `make` refuses a folder inside it.

## 21. Installing from a link, and a world that says where the module is found

From Voyage+ 1.1. Everything here rests on section 20: the update block and a published release. Nothing new
goes into your code or your module.json.

**The setup, in order** (the details are in section 20 and below)

1. Your human makes the key once, outside every folder you work in: `node module_update.js keygen ../calendar_keys`.
2. module.json gets the update block: `from` is `github:owner/repository` of a public repository, `key` the one
   line of `module_key_public.txt`.
3. For each version: raise `version`, run `make` into a new, empty folder outside the module, run `check`, stop if
   it fails.
4. Publish the three files as a GitHub release that is neither a draft nor a pre-release.
5. Test as a player: a browser profile with Voyage+ 1.1 and without the module, the address in **Check link**,
   the card, **Install**, one turn in the test world.
6. Tell your human what goes on the module's page: the address players paste, and that world makers take the
   module's line from **Copy for a world**.

**A player installs from your address**

- On the options page, under **Modules from other creators**, the player pastes your repository's address
  (`github.com/tom/calendar`, with or without `https://`) and clicks **Check link**. That installs nothing. It
  shows your module's install card, with the address as a link, or it says what is wrong.
- The player clicks **Install** on the card. From then on the module updates as in section 20.
- It works once your first release is published (section 20, "For each new version"). Before that the player
  reads "The latest release at github.com/tom/calendar has no Voyage+ module in it."
- A folder on a website of yours works the same way: the player pastes its https address, ending in `/`, and
  the browser asks once whether Voyage+ may reach that site.

**What Voyage+ checks before it shows the card**

| Check | If it fails |
| :- | :- |
| The zip has the size and the sha256 the list gives | Refused. |
| The module inside passes everything an install by hand checks (section 14) | Refused with the same message. |
| The module has an `update` block, and its `from` is the address the files came from | Refused, with the address the module does name. |
| The list is signed with the module's own `update.key` | Refused. |
| The module's id and version are the list's | Refused. |

So the release at an address has to be the one `make` wrote from the module whose `from` is that address.

**A world sends its players to your module**

A world's entry for your module (section 15) can carry your `from` and `key`:

```
"tom.calendar": { "need": "1.2.0", "title": "Calendar", "author": "Tom",
                  "update": { "from": "github:tom/calendar", "key": "<the one line of module_key_public.txt>" } }
```

- A player who opens that world without your module gets a notice that ends "Its maker says to get it from
  github.com/tom/calendar.", with a button, **Get it**. The button opens the options page with your module's
  card. The player clicks **Install**, and the Voyage tab is reloaded.
- With the world's key, Voyage+ takes that install only if the release is signed with that key, and only if
  the module at the address has the id the world names.
- Only `github:owner/repository` works in a world's entry. With a folder on a website the block is not used,
  and the player gets the plain notice. `auto` is not used there either.
- Without `update` in the entry everything works as before, and the player finds the module themselves.

**The world's maker does not type the block**

- On the options page, each installed module's line has **Copy for a world**. It copies the module's whole line
  for the world's settings: the id, the installed version as `need`, the title, the author and the `update`
  block. The maker pastes it into `"modules"` in the Voyage+ Settings trait and adds the module's own settings.
  A maker whose world also works with older versions lowers `need` by hand.
- A world's maker has the module, so the maker never sees the notice or its button. The check is in the game
  instead: with the world open, the module's line in the side panel's module list says "A player who lacks it
  gets it from github.com/tom/calendar." when the world's block matches the installed copy. If the address or
  the key differs, or the block does not read, the line says what is wrong (section 14). The module runs either
  way.

**Rules for you**

- Do not name a setting of your module `update`. In a world's entry that key belongs to Voyage+.
- Never write a key into a world's settings from memory or from a chat. It comes from **Copy for a world**, or
  from the one line of `module_key_public.txt`.
- Keep `update.from` in the form `github:owner/repository` if worlds should be able to send players to the
  module.
- Tell your human what goes on the module's page (section 17): the address players paste, and that world
  makers get the module's line from **Copy for a world**.
- After a release, test it as a player would: on a browser profile without the module, paste the address,
  click **Check link**, read the card, click **Install**.
