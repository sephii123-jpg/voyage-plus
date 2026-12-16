# Voyage+ modules from other creators: the guide

For Voyage+ from plan v510 (December 12 2026), tools version 1 (`"api": 1` in module.json). Seventh edition
(December 16 2026), for Voyage+ 1.1 (1.1.0): C18 sets up an install from a link step by step, for module makers and
world makers. Sixth edition (December 15 2026): a module can be installed from a link (A3), and a world can name
where its modules are found, so a player who lacks one gets a **Get it** button (B2, B3; C17 for module makers). Fifth edition, for Voyage+ 1.0.2 and newer (December 13 2026): a module can get its updates from its
creator's own address (A5 for players, C17 for module makers, the tool `module_update.js` next to this file). Third edition: Voyage+ sets no
size limit of its own any more; C2a says what size costs and what to keep. Second edition: modules for every
world are the Voyage+ team's choice (C15).
Three parts: **A** for players, **B** for world makers, **C** for module makers. Part **D** walks through the
starter module in `starter\` next to this file.

## What a module is

A module is a small program made by someone other than the Voyage+ team. It adds something to Voyage: dice in the
action box, a calendar, a reputation tracker, a whole set of rules for one world. A player adds it to Voyage+ from a
folder, a .zip or a link. It runs only in worlds that ask for it, and only with the tools it says it needs.

Voyage+'s own engine, its D&D module and its rule packs are not part of this. A module gets a fixed set of public
tools (part C), and nothing else of Voyage+.

---

# Part A. For players

## A1. What you need

- Chrome, Brave or Edge, version 138 or newer, with Voyage+ installed. Firefox and the Voyage+ desktop app cannot run
  modules from other creators.
- Chrome's **Allow User Scripts** switch for Voyage+ (A2). Chrome asks for it for any extension that runs code from
  somebody else.

## A2. Turn on "Allow User Scripts" (once)

1. Open `chrome://extensions`.
2. Find Voyage+ and click **Details**.
3. Turn on **Allow User Scripts**. (The name follows your browser's language.)

Until it is on, the options page says: *Modules from other creators need Chrome's "Allow User Scripts" switch for
Voyage+.* Modules you installed before turning it on start once it is on: open the options page once more (or
restart the browser).

## A3. Install a module

1. Open the Voyage+ options page (the **Options** button at the top of the side panel).
2. Under **Modules from other creators**, click **Install from a folder** or **Install from a .zip**. Or paste the
   module's address into the box and click **Check link** (below).
3. Voyage+ checks the module and shows what it is before anything is installed:
   - its name, version and author;
   - where it runs: *Runs only in worlds that use it*, or *Works in every world* for a module the Voyage+ team has
     checked (it carries the badge **Checked**);
   - what it can do, in plain words (*Reads your save*, *Changes your save*, *Sees and can change your typed actions
     before they are sent*, and so on);
   - its fingerprint, a code that names this exact version;
   - the warning: *A module is a program. Add modules only from creators you trust.*
4. Click **Install**, or **Cancel**.

A module starts in your next game. If a Voyage tab is open, reload it (F5).

**From a link** (Voyage+ 1.1 and newer). The address is the module's page on GitHub, like `github.com/tom/calendar`.
Its creator gives it to you. **Check link** installs nothing. It looks the address up and shows the same card, with the address as a link
you can open, or it says what is wrong with the address. The card is how you know the link is right: it names the
module, its author and its version. This works only for a module whose creator publishes it for Voyage+ there. For
any other module you get a .zip. A module installed from a link is as trustworthy as the address: make sure it is
the creator's.

**From a world.** A world can name where its modules are found. If you lack one, the notice on the Voyage page has
a button, **Get it**. It opens the options page with the address filled in and the card showing. In this case
Voyage+ has also checked that the download is signed by the creator the world's maker named; the card says so.
Nothing is installed until you click **Install**. After that your Voyage tab is reloaded, never in the middle of a
turn.

## A4. Where a module runs

- **Only in worlds that use it.** A world's maker names the modules the world uses (part B). In any other world the
  module does not run at all: its code is not even started.
- **In every world**, only a module the Voyage+ team chose and checked, in that exact version (the badge). Such a
  module can be switched on and off in the side panel like Voyage+'s own tools.
- A module's maker can also keep it to their own worlds: then a remix of the world does not get it.

## A5. Update or remove

- **A module with an update address.** A creator can give a module an address of their own for new versions. Its
  line on the options page then says "Updates from github.com/tom/calendar" and what the last look found. Voyage+
  looks when the browser starts and every 6 hours; **Check for updates** looks at once.
- **Update:** when a newer version is out, that line and a bar on the Voyage page say so. The bar's **Update**
  opens the options page. There, click **Update** on the module's line. Voyage+ fetches the new version from the
  creator's address, checks that it is signed by the same creator, installs it and reloads your open Voyage tabs.
  If a game is in the middle of a turn, it waits for the turn to end.
- **By itself:** some modules ask to update without a click. You are asked when you add the module: a box on the
  install card, not ticked. The switch **Update by itself** stays on the module's line. A module you allowed updates
  while no Voyage tab is open. A version that can do more than the one you have always waits for your yes.
- **"New in what it can do":** the newer version uses more of Voyage+'s tools than yours. The line names them.
  **Allow that and update** installs it.
- **"Voyage+ may not reach that address yet":** the creator keeps updates on a site of their own. Click **Allow**
  and answer the browser's question. Voyage+ fetches the module's update from there and sends nothing.
- **By hand:** for a module without an update address, or whenever you like: install the new version the same way.
  It replaces the old one (the message names the version it replaced). Reload your open Voyage tabs: a tab that was
  open keeps the old copy until it is reloaded.
- **Remove:** on the options page, **Remove** beside the module, then **Remove <name>** to confirm.
- Updating Voyage+ in place keeps your modules. Removing Voyage+ from Chrome removes them too.

## A6. What you see in a game

- **A card in the side panel.** Under its title a grey line says who made it: *Author: <author>*. The module
  chooses the card's title and contents; that line it cannot change. If a card asks for anything a module should not need (a password, a payment), do not give it.
- **Things on the game screen**, such as a bar above the action box or a small window. They step aside while Voyage
  plays a turn's story and while one of Voyage's own windows is open.
- **A notice at the top of the page** when a world needs a module you do not have:
  - *This world needs <name> by <author> to host a game. Add it on the Voyage+ options page, under Modules from other
    creators. To join a friend's game you do not need it.* The person who hosts the game needs it. If you only join
    someone else's game, you can close the notice and play.
  - *This world needs <name> by <author>, for every player.* Every player needs it, also to join.
  - When a world needs a module the host does not have, that world's own Voyage+ features (its rules, for example)
    stay off as well. Voyage+'s general tools keep working.

## A7. Staying safe

A module runs on Voyage's page with your account signed in. Voyage+ keeps it away from Voyage+'s own data and tools
and lets it use only the tools it listed, but it cannot stop a module from reading the page itself. So:

- Install modules only from creators you trust, and only from where the creator shares them.
- Read the "It can" list before you click Install. A dice module that asks to send actions as you is odd.
- **Get it** on a world's notice only opens the install card. A world cannot install anything by itself. Read the
  card as you would for any other module.
- **Checked** means the Voyage+ team read that exact version. A new version loses the badge until it is
  checked again.

---

# Part B. For world makers

## B1. The "Voyage+ Settings" trait

A world tells Voyage+ what it uses with a trait named **Voyage+ Settings**:

- Put it in **no trait category**, so character creation never offers it and no character holds it.
- Its description may start with a line for people. Voyage+ reads the JSON object in it (from the first `{` to the
  last `}`).
- The JSON must have `"voyagePlus": 1`.
- If it does not fit in one description, go on in traits named **Voyage+ Settings 2**, **Voyage+ Settings 3** and so
  on. Their keys are put together in that order.

If your world already has this trait (a world made for Voyage+), add the `modules` key to the JSON that is there.

## B2. Name the modules your world uses

```
Voyage+ settings for this world. Players need Voyage+ to use them.
{
  "voyagePlus": 1,
  "modules": {
    "tom.calendar": { "need": "1.2.0", "title": "Calendar", "author": "Tom",
                      "update": { "from": "github:tom/calendar", "key": "<Tom's public key>" } },
    "ann.music": { "optional": true, "title": "Music", "author": "Ann" },
    "yourname.starter": { "die": "d12" }
  }
}
```

- The key is the module's id (from its module.json).
- The value is `true`, or an object with any of the keys below.

| Key | What it does |
| :- | :- |
| `need` | The lowest version that works with your world, like `"1.2.0"`. An older one counts as missing. |
| `optional` | `true`: the world works without it. A player without it gets everything else, and the side panel says *This world can also use <name>. You do not have it.* Without this key the module is required. |
| `everyone` | `true`: every player needs it, also a player who joins someone else's game (for a module with a part for joined players). Without it, only the host needs it. |
| `title`, `author` | The name and author to show to a player who does not have the module yet. |
| `update` | Where a player who lacks the module can get it: the module's own update block, `{"from": "github:owner/repository", "key": "..."}`. You do not type it: on your options page, **Copy for a world** on the module's line copies the module's whole entry for your settings, this block included. The notice then names the address and has a **Get it** button (B3). Only a GitHub repository counts, and only with the key: with it, Voyage+ refuses a download that is not signed by that maker. |
| any other key | Settings for the module itself. The module reads them as `ctx.config` (above: `"die": "d12"`). The module's maker says which keys it reads. |

## B3. What happens when a player lacks a module

| | Required (default) | Optional |
| :- | :- | :- |
| The host lacks it | A notice on the page. The world's own Voyage+ features stay off. | Everything else runs. The side panel lists it as missing. |
| A joined player lacks it | Nothing: the host's copy does the work. With `"everyone": true`: the notice, for that player. | Nothing. |
| An older version than `need` | Treated as missing, with the versions named. | The same, as optional. |

With `update` in the module's entry, the notice says *Its maker says to get it from github.com/tom/calendar.* and
has a button, **Get it**. The button opens the player's options page with the install card for that module. The
player clicks **Install** there, and the Voyage tab is reloaded. Without `update`, the notice tells the player to add
the module on the options page, and the player has to find it.

`update` is a reserved key, like `need` and `title`. A module still sees the whole entry as `ctx.config`.

**Checking it.** You have the module yourself, so you never see that notice or its button. Open your world instead
and look at the module's line in the side panel's list of modules. When your settings name the address and the key
of the copy you have, it says *A player who lacks it gets it from github.com/tom/calendar.* If the address or the
key differs, or the block cannot be read, the line says what is wrong, in the colour of a warning. The module runs
either way; only players who lack it are affected.

## B4. Games with more than one player

A module runs on the host's page: it reads and changes the save, holds the host's own typed actions and draws on the
host's screen. Players who join see what the module puts into the story and the save, not its screens. A module that
also has a part for joined players says so (its maker tells you); give it `"everyone": true` in your settings.

## B5. Remixes and the maker's lock

A module's maker can lock it to their own worlds (module.json `worlds`, part C2). A remix of such a world has a new
world id, so the module does not run there, and the side panel says *Its maker allows it only in their own worlds.*

---

# Part C. For module makers

## C1. How a module runs

1. The player installs your package. Voyage+ checks module.json and keeps the module in its own storage.
2. Voyage+ registers a small starter part of its own with Chrome, in a separate JavaScript world for your module.
   Your own code is not started yet.
3. A game starts in a world whose Voyage+ settings name your module (or, for a checked module, any world). Only then
   does Voyage+ hand your code to that world and run it.
4. Your code calls `VP.define({...})` once, with the **moments** it wants (C4). Voyage+ calls them as the game goes on.
5. Inside a moment, and from your own buttons, you use the **tools** (C5). Every tool call goes to Voyage+, which
   checks it against your `uses` list and does it, or refuses it with a reason.

Your code runs in its own JavaScript world on Voyage's page. It shares the page (the DOM) with Voyage, but not the
page's JavaScript variables, and it cannot reach Voyage+'s storage, its engine, its own modules or other creators'
modules.

## C2. The package

A folder, or a .zip of it (module.json at the top, or inside one top folder):

```
yourname.starter/
  module.json
  main.js
  words.json
```

module.json:

```
{
  "id": "yourname.starter",
  "title": "Starter module",
  "about": "One line for the list.",
  "author": "Your Name",
  "version": "1.0.0",
  "api": 1,
  "who": "creator",
  "worlds": [],
  "uses": ["save.read", "save.edit", "line", "panel", "action", "files", "slots.bar", "slots.window"],
  "entry": "main.js",
  "files": ["main.js", "words.json"]
}
```

| Key | Needed | What it is |
| :- | :- | :- |
| `id` | yes | `author.module`. The author part: small letters, digits and dashes. The module part: a small letter first, then letters and digits. `tom.calendar`, `ann-k.diceTray`. The same id later means a new version of the same module. |
| `title` | yes | The name players see. |
| `author` | yes | Your name as players see it (on the install screen and the card's "Author" line). |
| `version` | yes | Numbers with dots, compared part by part (1.10.0 is newer than 1.9.2). Worlds can ask for a lowest version. |
| `update` | no | Where players get new versions from, and your public key (C17). Without it a new version is installed by hand. |
| `api` | yes | `1`. |
| `entry` | yes | The file with your code. |
| `files` | yes | Every file of the package (the entry too). Only listed files are taken. |
| `about` | no | One line for the install screen and the module lists. |
| `who` | no | `"creator"` (default): runs where a world names it. `"player"`: runs in every world, only for a module the Voyage+ team chose (C15). For any other module it changes nothing: it runs where a world names it. |
| `uses` | no | The tools you call (C5). Any tool not on the list is refused. Players see this list in plain words before they install. |
| `worlds` | no | Your own lock: world ids (from the world's address, `voyage.io/world/<id>/...`) where the module may run. Empty: any world that names it. |
| `joined` | no | `true`: the module also runs on the pages of players who join someone else's game (C11). |
| `needs` | no | `{"layouts": [37, 38]}`: the Voyage save layouts it works with. Most modules leave it out. |

Data files are text (JSON, plain text); your code reads them with `VP.file`. Size: see C2a.

## C2a. Size, and what to keep

Voyage+ sets no size limit of its own (from plan v510). How big a module is, is the maker's call, and the players pay
for it. Whoever builds the module (you, or the AI you build it with) should know these five things:

1. **What size costs.** The whole package is kept in the player's browser. A Voyage page reads only the module's entry
   until a game switches the module on. Then every file is read and sent to the page, and your code runs. Voyage+ waits
   8 seconds, plus 1 second for each MB, for your code to load. Every game start pays this again.
2. **Chrome's ceiling is 64 MB.** Chrome passes at most 64 MB in one message between the parts of an extension, and a
   module travels in one piece (when it is installed, and at each game start). The options page refuses a bigger
   module and says why. The count is the package as JSON: quotes, backslashes and line breaks in your files take two
   characters each.
3. **Text only.** Every listed file is read as UTF-8 text. A picture, sound or font file is refused at install, by
   name. Put such things in as base64 text inside a .json or .js file and turn them back in your code (a `data:` URL,
   a Blob, or `createImageBitmap`). Base64 makes a file about a third bigger.
4. **Pictures on Voyage's page are not tested yet.** Voyage's page may not show a picture from a `data:` or `blob:`
   address. If yours does not show, decode the picture yourself (`createImageBitmap`) and draw it on a canvas.
5. **The per-call limits stay** (C10, C16): 500 edits in one `save.edit`, 2,000,000 characters in one `files.write`,
   200,000 in one `files.append`, 4,000 in a released line, 2,000 in `sendLine` and `sendChat`, 500 in `log`.

**What to keep in the package:** the code, the words players see, the data your code reads (tables, frames), and the
pictures and sounds it shows. Only the files listed in `files` are taken, so list only what runs.

**What to leave out:** test saves and state dumps, source maps, `node_modules`, build tools, notes for yourself, the
readable copy of a library you also ship minified, and the full-size originals of pictures you shrank.

**Pictures and animation:**

- Shapes and simple motion: SVG or CSS animation, which costs almost nothing.
- Pictures: WebP, at the size they show on screen (a 64 pixel icon does not need a 1024 pixel source).
- Frame animation: one sprite sheet rather than many single frames.
- Sound: short Ogg Opus loops.
- Libraries: the minified build, and one library for one job.

**A rough budget** (a guide, not a rule): a rules or panel module stays under 1 MB; an animated one under 10 MB.
Past about 20 MB players start to notice the wait at game start. Say the size on your module's page, so players know
before they install.

**The fingerprint** is a sha256 over module.json and every listed file. Any change to any file makes a new
fingerprint. The install screen shows it; the checked list goes by it.

## C3. Your code

Your entry file runs once, when a game first switches the module on. Three things are there:

| | What it is |
| :- | :- |
| `VP.define({...})` | Call it once, with your moments (C4) and, if you want, `onEvent(ev)`. |
| `VP.tools` | The tools (C5). The same tools are also on every moment's `ctx`. Use `VP.tools` in your own button clicks and timers. |
| `VP.file(name)` | The text of one of your data files (a file in `files` other than the entry), or `null`. |
| `VP.info` | `{id, title, version, fp}` of your module. |

Every moment gets `ctx` first:

| `ctx.` | What it is |
| :- | :- |
| `config` | The world's settings for your module (its entry in the world's `modules`, B2), or `{}`. |
| `env` | `{layout, host, world, joined, late}`: the save layout (37 or 38), whether this page hosts the game (`true`, `false`, or `null` before it is known), the world's id, whether this page joined someone else's game, and whether the module started while a game was already running. |
| `info` | The same as `VP.info`. |
| the tools | `ctx.save.read(...)`, `ctx.line.release(...)` and the rest (C5). |

A moment may be `async`. If a moment throws, Voyage+ switches your module off for the rest of that game (the other
modules go on) and writes the error to its log.

## C4. The moments

| Moment | When | Arguments | Time it may take |
| :- | :- | :- | :- |
| `lobby(ctx)` | Character creation of a Voyage+ world opened. | | 15 s |
| `gameStart(ctx)` | A game starts or is continued. The save is not open yet: no `save.edit` and no `files` here. | | 15 s |
| `turn0(ctx)` | A new game, before the first action. Return `{sections: [...], edits: [...]}` to change the first save (C6), or nothing. | | 15 s |
| `line(ctx, h)` | The player sent a typed action and you hold actions (C7). `h`: `{id, text, typed, player}`. | `h` | answer with `line.release` |
| `lineGone(ctx, h)` | A line you held went out by itself (its time ran out). | `h` (with `why`) | |
| `checks(ctx, body)` | Voyage has read the actions, in the middle of a turn. | Voyage's message | |
| `turnEnd(ctx, body)` | A turn has ended. The best place to read and change the save. | Voyage's message | 20 s |
| `state(ctx, save)` | The whole save after every turn, if you asked with `save.eachTurn(true)`. Large: prefer `save.read` in `turnEnd`. | the save | |
| `panel(ctx, msg)` | A button on your side panel card was clicked. `msg`: `{t: 'click', button: '<id>'}`. Return a view (C8) to redraw the card. | `msg` | 8 s |
| `joinedStart(ctx)` | Instead of `gameStart`, on the page of a player who joined someone else's game (only with `"joined": true`). | | 15 s |
| `view(ctx, save)` | On a joined player's page: each view of the game the server sends. | the view | |
| `chat(ctx, body)` | The party chat changed (host and joined players). | Voyage's message | |
| `stop(ctx, why)` | The game is over, or the module was switched off. Your screen places are closed for you. | a reason | 3 s |
| `onEvent(ev)` | Something happened to one of your places: `{slot: 'window', closed: true}` when the player closed your window. | `ev` | |

A moment that takes longer than its time is skipped (the log says *no answer to <moment>*); the game goes on.
Moments without a time are not waited for: return quickly and do long work on your own.

The save and the files work from the first turn on, so read and write them in `turnEnd`, in button clicks, or in
`line`, not in `gameStart`.

## C5. The tools

Each tool returns a promise. Put the name in the **uses** column on your `uses` list; tools marked "open" need none.

| Tool | uses | What it does |
| :- | :- | :- |
| `save.read(sections?)` | `save.read` | The save, or only the sections you name: `save.read(['characters'])`. See C6. |
| `save.status()` | `save.read` | A short status of the game, or `null` before the save is open. |
| `save.partyId()` | `save.read` | The party's id. |
| `save.eachTurn(on)` | `save.read` | Have the whole save sent to `state()` after every turn. |
| `save.edit(sections, edits)` | `save.edit` | Change the save (C6). Answers `{ok: true}` or `{ok: false, error}`. |
| `line.hold(on)` | `line` | Hold the player's typed actions for your `line` moment (C7). |
| `line.release(id, text?)` | `line` | Let a held action go: with your text, or unchanged without it. |
| `line.keep(id, ms)` | `line` | Ask for more time on a held action (up to 10 minutes). |
| `undo.guard(on)`, `undo.done()` | `line` | Make Voyage's undo wait until you have finished putting your own writes back. For modules that write the save every turn. |
| `sendLine(text)` | `sendLine` | Send an action as the player, as if typed (up to 2000 characters). It is held like any typed action, so your own `line` moment sees it too. Players see "Can send actions as you" on the install screen: ask only if you must. |
| `show(view)` | `panel` | Put your card in the side panel, or redraw it (C8). |
| `sendChat(text)` | `chat` | Write in the party chat as the player. Do not start a message with `[V+]`: Voyage+ hides those lines. |
| `fillAction(text)` | `action` | Put words into the action box without sending them. Answers `false` while the box is closed (a turn is playing). |
| `slots.open('bar')` | `slots.bar` | A place above the action box (C9). Answers `{selector}`. |
| `slots.open('window', {title})` | `slots.window` | A window over the game, with a title and a close button. Answers `{selector}`. |
| `slots.close(name)` | the same | Take a place away. |
| `files.read(name)`, `files.write(name, text)`, `files.append(name, text)`, `files.list()` | `files` | Your module's own text files, kept with this save (C10). |
| `settings.load()`, `settings.save(obj)` | open | The player's own settings for your module, the same in every save (C10). |
| `me()` | open | The name of this player's own character, or `null` while Voyage+ does not know it yet (C11). |
| `view()` | open | The last view of the game a joined player's page got (C11). |
| `log(text)` | open | A line in Voyage+'s log, under your module's id. |

A refused tool rejects with the reason, for example *This module did not list save.edit.*

## C6. Reading and changing the save

**The shape.** Voyage+ hands every module the save in one shape, whichever way Voyage lays it out: each section holds
its entries by name.

```
characters['Hugh Tanner']        the player characters
npcs['Kerri Evenwood']           the NPCs
parties['<party id>'].partyState where the party is, who is in the scene, ...
locations, itemTypes, traits, abilities, ...
```

Read before you write: `await T.save.read(['characters', 'npcs'])` and look at what is there. Ask only for the sections
you need: a whole save can be several megabytes.

**Edits are data.** `save.edit(sections, edits)` names the sections it changes and a list of edits. Voyage+ applies
them to a fresh copy of those sections and writes them. All the edits go in, or none do.

| Edit | What it does |
| :- | :- |
| `{op: 'set', path, value, expect?}` | Put a value at the path. With `expect`, only if what is there now equals it. |
| `{op: 'remove', path, expect?}` | Take a key out of an object, or an item out of a list. |
| `{op: 'push', path, value}` | Add an item at the end of a list. |
| `{op: 'merge', path, value}` | Copy the keys of `value` into the object at the path. Makes the object if the last key is not there yet. |

A path starts with the section's name. Each step is a key, a list index, or `{key: value}` for the item of a list
whose key has that value (`{id: 'n12'}`). At most 500 edits at once.

**A note of your own on a character.** Keep what your module writes in the character's `vp` object, under your
module's id, so it never clashes with Voyage's fields or another module's:

```
const me = await T.me();
await T.save.edit(['characters'], [
  { op: 'merge', path: ['characters', me, 'vp'], value: {} },                              // makes vp if needed
  { op: 'merge', path: ['characters', me, 'vp', 'yourname.starter'], value: { dice: 3 } },  // your own key in it
]);
```

**When to write.** In `turnEnd`, or when the player clicks one of your buttons. A write that lands in the middle of a
turn can be refused: try again after the turn. Changing Voyage's own fields (health, items, places) works the same
way, and is your module's responsibility: check them with `expect` where it matters.

**The first save.** In a new game, `turn0` can change the save before the first action:
`return { sections: ['characters'], edits: [...] }`.

## C7. The player's typed action

1. `await T.line.hold(true)` (in `gameStart`).
2. Each action the player types (or one your module sends with `sendLine`) comes to `line(ctx, h)` before it goes to
   Voyage. `h.text` is the action, `h.id` names it.
3. Let it go with `T.line.release(h.id, newText)`, or `T.line.release(h.id)` to send it unchanged.
4. Release quickly. If your module does not release it in time (about 15 seconds), Voyage+ lets it go by itself and
   `lineGone(ctx, h)` tells you. If you need longer (you ask the player something first), call
   `T.line.keep(h.id, ms)`.

You only ever see the actions of the player whose page you run on, never another player's. When several modules hold
actions, each gets the action in turn. Keep the player's words: add to them, do not replace them without the player
seeing why.

## C8. The side panel card

`T.show(view)` puts a card in the Voyage+ side panel. A view is data; Voyage+ draws it:

```
{
  title: 'Starter module',                         // up to 80 characters
  text: ['One or more lines of text.'],            // up to 20 lines of 400 characters
  rows: [{ label: 'Last roll', value: 17 }],       // up to 30 rows (label 60, value 200 characters)
  buttons: [{ id: 'roll', text: 'Roll a d20' }],   // up to 12 buttons (id and text 40 characters)
}
```

- No HTML and no code: everything is shown as text.
- A click on a button calls your `panel(ctx, {t: 'click', button: 'roll'})`. Return a view to redraw the card.
- Call `T.show` again whenever your numbers change. A panel opened later shows the last view you gave.
- Under your title Voyage+ adds its own line, *Author: <author>*. You cannot change it.

## C9. Drawing on the game screen

Voyage+ hands out places. Draw only inside them, and leave Voyage's own page alone: Voyage changes its page often,
and Voyage+ moves its places with it so your module keeps working.

```
const at = await T.slots.open('bar');            // or T.slots.open('window', { title: 'My rolls' })
const root = document.querySelector(at.selector);
root.textContent = '';
root.appendChild(myElement);
```

- **bar:** above the action box. Hidden while Voyage plays a turn's story and while one of Voyage's windows is open.
  Several modules' bars stand one above the other. Keep it one line high.
- **window:** a window over the game, with your title and a close button. When the player closes it, `onEvent` gets
  `{slot: 'window', closed: true}`.
- **fillAction(text):** words into the action box, never sent by themselves.
- `T.slots.close(name)` takes a place away. When the game ends, Voyage+ closes them for you.

Build your elements with `document.createElement` and `textContent`. Never put text you did not write yourself into
`innerHTML`.

## C10. Files and settings

- **Files** (`files`): text files of your module's own, kept with this save in this browser (not on Voyage's server,
  and not on the player's other computers). Names: letters, digits, dots, dashes and underscores, up to 80
  characters. `files.write` replaces a file (up to 2,000,000 characters), `files.append` adds to it (up to 200,000
  characters a call), `files.read` answers the text or `null`, `files.list` the names. They work from the first turn
  on.
- **Settings** (`settings.load()`, `settings.save(obj)`): the player's own choices for your module (a switch, a
  colour), the same in every save, kept in this browser.
- **Data files** that come with your package: `VP.file(name)`. Put the words players see in one, so they are easy to
  change or translate. Text only; pictures and sounds go in as base64 text (C2a).

## C11. Games with more than one player

- Your module runs on the **host's** page. It reads and changes the save for everyone, but it holds only the host's
  own typed actions and draws only on the host's screen.
- **Whose character is it?** `await T.me()` answers the name of this page's own character. Voyage+ learns it from the
  player's first typed action that waits for the others, and remembers it for the save. Until then it answers
  `null`. If the save holds only one player character, you can take that one. Never take "the first character in
  the save": in a game with friends it can be someone else's.
- **A part for joined players** (`"joined": true` in module.json): on the page of a player who joined someone else's
  game your module starts with `joinedStart` instead of `gameStart`, and gets each view of the game (`view` moment,
  `view()` tool) and the party chat. The save cannot be read or changed there. Every player then needs your module:
  tell world makers to give it `"everyone": true`. (This part has not been tested in a live game yet.)

## C12. Build and test

1. **A test world.** Make a copy of your world, or a small world of your own, and add the **Voyage+ Settings** trait
   that names your module (B1, B2).
2. **Install** your folder with **Install from a folder** on the options page.
3. **Play**: start or continue a game in the test world. Your module starts with the game.
4. **Change and try again:** save your files, **Install from a folder** again (the same id replaces it), then reload
   the Voyage tab (F5). An open tab keeps the old copy until it is reloaded.
5. **Read what happened:**
   - the options page's **Log** (under Modules from other creators): installs, removals, refused channels;
   - Voyage+'s log, where `T.log(...)` lines and errors in your moments go, with your module's id (it goes into a
     bug report from the side panel's **Report a bug**);
   - the Voyage tab's DevTools console (F12) for your own `console.log` lines.
6. Before you share it: bump `version`, zip the folder, and install the .zip once yourself.

## C13. When something goes wrong

| What you see | What it means |
| :- | :- |
| *Its id has to name the author and the module, like "tom.calendar".* | The id breaks the rule in C2 (a capital in the author part, a dash in the module part, no dot). |
| *module.json lists main.js, and it is not there.* | A file on the `files` list is missing from the folder or .zip. |
| *"uses" can only name these: ...* | A name on `uses` is not one of the ten in C5. |
| *It is made for Voyage+ tools version N.* | `api` is not `1`. |
| *This module did not list save.edit.* | You called a tool whose name is not on `uses`. |
| *The save is not open yet: the save and the files work from the first turn on, not in gameStart.* | Move the call to `turnEnd`, a button, or `turn0`. |
| *its code did not load: ...* | Your entry file threw while it first ran (often a typing mistake). The rest of the message is the error. |
| *no answer to turnEnd in 20 s* | A moment took longer than its time (C4). |
| *Edit 2 (set): what is there is not what the module expected (the save changed).* | An `expect` did not match: read the save again and decide. |
| *Edit 1 (merge): no key "vp" (step 3).* | A path step is missing. Make it first (C6). |
| *This world does not use it.* (side panel) | The world's Voyage+ settings do not name your module's id. |
| *Its maker allows it only in their own worlds.* | Your `worlds` lock does not list this world's id. |
| *It asks to work in every world, and it is not on Voyage+'s list for that.* | `"who": "player"` for a version that is not on the checked list. |
| Nothing happens in a game | Is Allow User Scripts on? Is the world's trait named exactly `Voyage+ Settings`, with `"voyagePlus": 1`? Did you reload the tab after installing? |

## C14. What a module cannot do, and what it must not do

Voyage+ keeps these out of reach:

- Voyage+'s storage, its engine, its rule packs, its D&D module and its inside tools;
- other modules' tools, files and settings;
- any tool not on your `uses` list.

Voyage+ cannot stop a module from reading Voyage's page, which is why players are told to trust the creator. A module
that is shared must not:

- read or send anything about the player's account (sign-in data, tokens, stored settings of the site);
- send the player's save, story or anything else to another server;
- load or run code from the internet (put everything in the package);
- change Voyage's page outside the places Voyage+ hands out, or pass itself off as Voyage or Voyage+;
- send actions or chat as the player without the player asking for it.

## C15. Every world: the Voyage+ team's choice

Modules that run in every world, like Voyage+'s own state editor, are chosen by the Voyage+ team. There is no
application and no queue: build your module for the worlds that use it.

- A module made for worlds (`"who": "creator"`, the default) needs nobody's approval. It runs in every world whose
  maker names it, and that maker decides.
- If the team chooses a module for every world, it is checked version by version: that version's fingerprint goes on
  Voyage+'s list in a Voyage+ release, and players see **Checked**. A new version runs only in worlds that
  name it until it is checked too.
- `"who": "player"` asks for every world. For a module that is not on the list it changes nothing; the options page
  says *It asks to work in every world, and it is not on Voyage+'s list for that.*

## C16. Quick reference

```
module.json   id author.module | title | author | version | api 1 | entry | files [...]
              who creator|player | uses [...] | worlds [...] | joined | needs | update {from, key, auto}
uses          save.read  save.edit  line  sendLine  panel  chat  action  files  slots.bar  slots.window
code          VP.define({moments}) once | VP.tools | VP.file(name) | VP.info
moments       lobby  gameStart  turn0  line  lineGone  checks  turnEnd  state  panel
              joinedStart  view  chat  stop  onEvent
ctx           ctx.config  ctx.env {layout, host, world, joined, late}  ctx.info  + the tools
save          save.read([sections])  save.edit(sections, [{op, path, value, expect}])  save.status()
              save.partyId()  save.eachTurn(on)
line          line.hold(on)  line.release(id, text?)  line.keep(id, ms)  undo.guard(on)  undo.done()
screen        show(view)  slots.open('bar'|'window', {title})  slots.close(name)  fillAction(text)
other         files.read|write|append|list  settings.load|save  me()  view()  sendLine(text)  sendChat(text)  log(text)
size          no limit of Voyage+'s own; Chrome's ceiling 64 MB as JSON; text files only (C2a)
per call      save.edit 500 edits | files.write 2,000,000 | files.append 200,000 | line.release 4,000
              sendLine 2,000 | sendChat 2,000 | log 500  (characters)
world         "Voyage+ Settings" trait: {"voyagePlus": 1, "modules": {"author.module": true | {need, optional,
              everyone, title, author, update {from, key}, ...your keys}}}
link          keygen once | update block | make, check | GitHub release marked Latest | Check link | Copy for a
              world | Get it (C17, C18)
```

## C17. Updates from your own address

Players can get new versions of your module from an address of your own: a public GitHub repository, or a folder on
a website. Voyage+ fetches from there and from nowhere else. Your module says where, in module.json. The tool for
it, `module_update.js`, is next to this file. It needs Node 16 or newer and nothing else.

### What players see

- Your module's line on the options page says "Updates from github.com/you/calendar" and what the last look found.
  Voyage+ looks when the browser starts and every 6 hours.
- A newer version: "Calendar 1.3.0 is out." on that line, with **Update**, and on a bar on the Voyage page whose
  **Update** opens the options page. One click on the line: Voyage+ waits for a turn in progress, installs the
  version and reloads the player's open Voyage tabs.
- With `"auto": true` in your update block, the install card has a box "Let it update by itself", not ticked. A
  player who ticks it gets new versions with no click, while no Voyage tab is open. The switch stays on the
  module's line.

### Once: your key and the update block

1. Make your signing key in a folder OUTSIDE the module:

       node module_update.js keygen ../calendar_keys

   It writes `module_key_private.pem` and `module_key_public.txt`. Keep the private file to yourself and keep a copy
   of it. It never goes into the module, the zip, a repository or a chat.
2. Add the block to module.json:

       "update": {
         "from": "github:you/calendar",
         "key": "<the one line of module_key_public.txt>",
         "auto": true
       }

   | Key | Needed | Meaning |
   | :- | :- | :- |
   | `from` | yes | `github:owner/repository`: the latest release of that public repository. Or the https address of a folder, ending in `/`. |
   | `key` | yes | Your public key. A player's copy takes an update only if its list is signed with the matching private key. |
   | `auto` | no | `true`: the player is asked, when adding the module, whether it may update by itself. |

3. Hand this version out the usual way, as a .zip or a folder. Updates reach the players who installed a version
   that has the block.
4. From the first release you publish (the three files of "Each new version", below), players can also install the
   module from a link: they paste your repository's address (`github.com/you/calendar`) on their options page. Say
   the address on your module's page. Voyage+ installs from a link only what your address holds, signed with the key
   the module carries, and only a module that names this same address in its update block.
5. World makers put your update block into their world's entry for your module with one click: **Copy for a
   world** on your module's line on their options page (B2). A player who lacks your module then gets a **Get it**
   button, and Voyage+ takes that first install only if it is signed with your key. Only a
   `github:owner/repository` address works there, not a folder on a website.

With an update block, `version` has to be numbers with dots, four at most (`1.2.0`, `2.0.0.1`).

### Each new version

1. Raise `version` in module.json.
2. Make the release into a new, empty folder:

       node module_update.js make calendar ../calendar_release_1.3.0 --key ../calendar_keys/module_key_private.pem --notes "Moon phases"

   It writes three files: `you.calendar-1.3.0.zip` (module.json and the files it lists, nothing else),
   `module-update.json` (the id, the version, the zip's name, size and sha256) and `module-update.json.sig`.
3. Check it the way Voyage+ will:

       node module_update.js check ../calendar_release_1.3.0 --key ../calendar_keys/module_key_public.txt

4. Publish the three files where `from` points.
   - GitHub: a new release of the repository with the three files attached. Voyage+ reads the release GitHub marks
     "Latest". A draft or a pre-release does not count.
   - An https folder: the three files in that folder, under these names. The files have to be at that address
     itself. Voyage+ follows no redirect there, not even to another page of the same site.

### What Voyage+ checks before it takes an update

| Check | If it fails |
| :- | :- |
| The list is signed with the key of the installed module | "The update is not signed by this module's creator." Nothing changes. |
| The list is for this module's id, and its version is higher | Nothing is offered. |
| The zip has the size and the sha256 the list gives | "The download does not match the update list." Nothing changes. |
| The module inside passes everything an install by hand checks | Refused with the words of an install. |
| The module inside has the same `from` and `key` as the installed one | Refused: such a version is installed by hand. |
| The new version uses more: new names in `uses`, or `"who": "player"` | The player is asked first, also when the module updates by itself. |

- Your address and your key are fixed by the version a player installed by hand. To move the repository or change
  the key, hand out a version by hand. The install card then tells the player that its updates come from another
  place than before.
- A site other than GitHub: the browser asks the player once whether Voyage+ may reach it.
- A new version has a new fingerprint. A module on the checked list loses its badge until that version is checked
  (C15).

### When something goes wrong

| You see | Why |
| :- | :- |
| Players are not offered the update | The version is not higher than theirs. The three files are not in the latest release (a draft, a pre-release). A typing error in `from`. |
| "The update is not signed by this module's creator." | The release was signed with another key, or a file was changed after `make`. Make the release again. |
| "This version changes where its updates come from, or its key." | You changed `from` or `key`. Players get that version by hand only. |
| "The update address sends Voyage+ on to another address." | Your site redirects, for example to `www.` or to a file store. Put the three files where the address in `from` answers itself. |
| "Voyage+ may not reach that address yet." | The player has not allowed your site in the browser. The module's line has **Allow**. |
| The private key is lost | No update can reach your players. Hand out a version with a new key by hand. |

### If an AI agent builds your module

- It must never read out, copy or commit the private key. Keep the key folder outside the folders it works in, or
  run `make` yourself.
- A release is the three files of one `make`. Never replace one of them alone.
- After `make`, run `check`, and stop if it fails.

## C18. Install from a link: the setup, step by step

This chapter puts the pieces of A3, B2 and C17 in order: what you do once, so that players can install your module by
pasting one address, and so that a world can offer it with a **Get it** button. It needs Voyage+ 1.1 or newer on the
player's side. Install by hand (a folder or a .zip) keeps working for everyone.

### What you need

- Your module, with an id that names you and the module, like `you.calendar` (C2).
- A public repository on GitHub for it, like `github.com/you/calendar`. One repository per module.
- Node 16 or newer, and `module_update.js` from the folder next to this guide.

### For a module maker: once

1. **Make your signing key**, in a folder outside the module:

       node module_update.js keygen ../calendar_keys

   Keep `module_key_private.pem` to yourself, with a copy somewhere safe. It never goes into the module, a zip, the
   repository or a chat. If you lose it, players have to install a new version by hand.
2. **Add the update block** to module.json. `from` is your repository, `key` is the one line of
   `module_key_public.txt`:

       "update": {
         "from": "github:you/calendar",
         "key": "<the one line of module_key_public.txt>"
       }

   Add `"auto": true` if players may let it update by itself. `version` has to be numbers with dots, four at most
   (`1.0.0`).
3. **Check the module** on your own Voyage+: install it from its folder (A3) and play a turn in a world that uses it.

### For a module maker: each version you publish

1. Raise `version` in module.json (the first one can stay `1.0.0`).
2. **Make the release files** into a new, empty folder, then **check** them:

       node module_update.js make calendar ../calendar_release_1.0.0 --key ../calendar_keys/module_key_private.pem --notes "First version"
       node module_update.js check ../calendar_release_1.0.0 --key ../calendar_keys/module_key_public.txt

   The folder now holds three files: `you.calendar-1.0.0.zip`, `module-update.json` and `module-update.json.sig`.
3. **Publish them on GitHub.** On your repository's page: **Releases**, **Draft a new release**, a new tag such as
   `v1.0.0`, attach the three files, and **Publish release**. Leave "Set as a pre-release" unticked: Voyage+ reads
   only the release GitHub marks **Latest**, never a draft or a pre-release. Or, with GitHub's own command line
   tool, in the release folder:

       gh release create v1.0.0 you.calendar-1.0.0.zip module-update.json module-update.json.sig --repo you/calendar --notes "First version"

4. **Try the link as a player would.** In a browser profile that has Voyage+ 1.1 and not your module, open the
   options page, paste `github.com/you/calendar` into the box under **Modules from other creators** and click
   **Check link**. The card has to name your module, your name and the version you just published. Click
   **Install**, and play a turn in your test world (C12).
5. **Give players the address.** Any page of the repository works too, with or without `https://`. Say on your
   module's page that it is installed with **Check link** in Voyage+'s options.

Players who installed a version with the update block also get each new version from the same releases (C17).

### For a world maker: offer the module with Get it

1. Install the module yourself, from its link or a .zip.
2. On your options page, find the module's line and click **Copy for a world**. It copies the module's whole entry
   for your settings: the id, the version you have as `need`, the title, the author and the update block. Type
   nothing of it by hand. If your world also works with an older version, lower `need` yourself.
3. Paste it under `"modules"` in your world's **Voyage+ Settings** trait (B1, B2), and save the world.
4. A player without the module now sees the notice with the address and a **Get it** button. **Get it** opens the
   options page with the card showing; nothing is installed until the player clicks **Install**.
5. Check it in the game: with your world open, the module's line in the side panel's list of modules says *A
   player who lacks it gets it from github.com/you/calendar.* when the entry matches your copy (B3). For the whole
   way, use a second browser profile that has Voyage+ and not the module.

Only a GitHub repository works for **Get it**. A module whose updates come from a folder on a website can still be
installed from its link on the options page, but a world cannot offer it with **Get it**.

### When the link does not work

| What Voyage+ says | What to do |
| :- | :- |
| That is not an address Voyage+ can use. | Paste the repository's address, like `github.com/you/calendar`. |
| The latest release at github.com/you/calendar has no Voyage+ module in it. | No release is published yet, or it is a draft or a pre-release, or the three files are not attached to it, or the repository is not public. |
| The module at this address does not say where its updates come from, so it cannot be installed from a link. | Add the update block (once, step 2), make the release again and publish it. |
| This module gets its updates from ..., not from the address you gave. | The module's `from` names another repository. Publish the release where `from` points, or correct `from` and make the release again. |
| The download at github.com/you/calendar is not signed with the key it carries. | The release was signed with another key than the one in module.json, or a file changed after `make`. Make the release again with the matching private key. |
| The update address sends Voyage+ on to another address. | The address forwards somewhere else: a renamed or moved repository, or a site that redirects. Use the address that answers itself. |
| This module carries another key than the world names. | The world's entry holds another key than the module. Copy the entry again with **Copy for a world**. |
| A world can name a GitHub repository only. | The module's update block names a folder on a website. **Get it** needs a `github:owner/repository` address; players can still install from the link on the options page. |

If the link works and players are not offered a newer version later, C17's "When something goes wrong" has the causes.

---

# Part D. The starter module

`starter\yourname.starter\` (and `starter\yourname.starter.zip`) is a small, working module built only on the tools
above. It was tested in a live game on December 6 2026. Copy it, rename it, and build from there.
It has no update block: the key has to be your own. C17 says how to add one, and C18 goes through it step by step.

What it does:

| Feature | Tools | Where in main.js |
| :- | :- | :- |
| `[d20]`, `[2d6+1]` in a typed action is rolled when it is sent: "I swing [d20+3]" goes out as "I swing [d20+3 = 17]" | `line` | `line()`, `rollAll()` |
| A side panel card: turns, last roll, dice rolled; buttons to roll, fill the action box, open a window, hide the bar | `panel`, `action` | `card()`, `panel()` |
| A bar above the action box with the last roll and a button | `slots.bar`, `action` | `drawBar()` |
| A window listing this session's rolls | `slots.window` | `openWindow()` |
| A note on the player's own character after each turn (`vp['yourname.starter']`) | `save.read`, `save.edit` | `noteInSave()` |
| A turn count kept in a file with the save | `files` | `countTurn()` |
| The player's choice to hide the bar, kept for every save | (open) | `panel()`, `gameStart()` |
| The world can change the die: `"yourname.starter": {"die": "d12"}` | | `gameStart()` |

To make it yours:

1. Rename the folder and set `id`, `title`, `author` and `about` in module.json. Change the module's own key in
   `noteInSave()` to your id.
2. Take out the features you do not need, and their names from `uses`.
3. Add the Voyage+ Settings trait to a test world (B2) with your id, install the folder, and play a turn.
