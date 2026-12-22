# Voyage+ modules: how to set up updates

You publish each version of your module as a GitHub release with three files in it. Voyage+ looks there when the browser starts and every 6 hours. When it finds a newer version, the player gets an **Update** button.

The release is signed. You keep a private key, and your module carries the matching public key. Voyage+ refuses any update your private key did not sign.

## When updates need no click

By default the player clicks **Update** once per version. A module updates by itself only when all of these are true:

- `module.json` has `"auto": true`.
- The player ticked **Let it update by itself** when installing, or **Update by itself** on the module's line later.
- No Voyage tab is open when Voyage+ looks.

## Set it up once

The examples use a module folder called `calendar` and a GitHub account called `you`. Put your own names in their place.

### 1. Get what you need

- [Node](https://nodejs.org), version 16 or newer.
- [`module_update.js`](module_update.js), next to this guide. Click it, then **Download raw file**.
- A public GitHub repository for this module only. Add a README when you create it, because GitHub cannot make a release in an empty repository.

If your copy of `module_update.js` is from before December 23, 2026, download it again. The older one said "ok" to several mistakes that stop players from getting your updates.

Use one repository per module. Voyage+ reads only the latest release, so a second module in the same repository would hide the first.

### 2. Put the tool next to your module

```
MyModules
  module_update.js
  calendar            (your module, with module.json inside)
```

Open a command window in `MyModules`. On Windows, open the folder, click the address bar, type `cmd` and press Enter.

### 3. Make your key

```
node module_update.js keygen calendar_keys
```

You get a new folder, `calendar_keys`, with two files:

- `module_key_public.txt` holds one line of text. It goes into your module in the next step.
- `module_key_private.pem` is for you alone. Never put it in the module, the repository or a chat.

Back up the private key. If you lose it, your updates stop, and every player has to install a new version by hand.

### 4. Add the update block to module.json

```
"update": {
  "from": "github:you/calendar",
  "key": "the one line from module_key_public.txt",
  "auto": true
}
```

- **from** is the word `github:`, your account, a slash and the repository. **Do not paste the web address.** `https://github.com/you/calendar/` is refused, because no update would ever arrive from there.
- **key** is the whole line, 88 characters.
- **auto** is optional. Leave it out if every update should wait for a click.

The `version` in module.json has to be numbers with dots, like `1.0.0`. `v1.0.0` and `1.0-beta` are refused.

### 5. Install it on your own Voyage+

Open the Voyage+ options page. Under **Modules from other creators**, click **Install from a folder** and pick `calendar`. Voyage+ tells you here if something in module.json is wrong. Play a turn to see that the module works.

## Each time you release a version

### 1. Raise the version

Change `version` in module.json to a higher number. Your first release can keep the number it has.

### 2. Make the three files

```
node module_update.js make calendar release_1.0.0 --key calendar_keys/module_key_private.pem --notes "First version"
```

Use a new folder name for each version. The folder will hold `you.calendar-1.0.0.zip`, `module-update.json` and `module-update.json.sig`.

### 3. Check them

```
node module_update.js check release_1.0.0 --key calendar_keys/module_key_public.txt
```

The answer should have `"ok": true`. If something is wrong, it tells you what to correct. You can also run `check` on the files of a release you already published.

### 4. Publish them on GitHub

1. On your repository's page, click **Releases**, then **Draft a new release**.
2. Create a new tag, for example `v1.0.0`.
3. Drag all three files into the box for attaching binaries, and wait until they have uploaded.
4. Leave the pre-release option off and select **Set as the latest release**.
5. Click **Publish release**.

The files have to be attached to the release. Uploading them to the repository's file list does not work. Do not rename, edit or re-zip them.

### 5. Test it as a player

On the Voyage+ options page, paste `github.com/you/calendar` into the box and click **Check link**. The card should show your module with the version you just published.

That address is also what you give players. **Check link** needs Voyage+ 1.1 or newer. Players whose copy is from before you added the update block have to install once more from the link. After that, updates reach them.

## When it does not work

Try this address first, with your own names in it, in a private browser window:

```
https://github.com/you/calendar/releases/latest/download/module-update.json
```

If a small file downloads, players can reach your release. Open the file and see whether `version` is the one you expect. If you get a "not found" page, the problem is the release: go through "Publish them on GitHub" again.

### Messages in Voyage+

| What it says | What to do |
| --- | --- |
| Nothing is published there yet. | Voyage+ found no release files. Check that the release is published and marked Latest, the repository is public, and all three files are attached. Then check `from` for a typing mistake, a web address, or `.git` at the end. |
| The latest release at ... has no Voyage+ module in it. | The same causes as the row above. |
| This module gets its updates from ..., not from the address you gave. | If the two addresses look the same, `from` holds the web address or ends in `.git`. Change it to `github:you/calendar`, raise the version and release again. Players who have the wrong version install once more from the link. |
| You have the newest version. | The published version is not higher than the installed one. If you installed the new version from your own folder, you already have it. |
| The update is not signed by this module's creator. | A file changed after `make`, or you used another key. Run `make` again with your original key, into a new folder, and release all three files. |
| The update list names a file that is not there. | The zip is missing from the release, or it was renamed. |
| The download does not match the update list. | The zip is not the one `make` wrote. Attach the three files from one `make`. "Sent more than the list allows" means the same. |
| The update list is for another module. | Two modules share one repository. Give each its own. |
| This version changes where its updates come from, or its key. | `from` or `key` is different from the version players have. Put the old value back, or ask players to install once more from the link. |
| New in what it can do: ... | Nothing is broken. The new version has more in `uses`, so the player has to click **Allow that and update**. |
| It is made for Voyage+ tools version ... | module.json needs `"api": 1`, with no quotes around the 1. |
| ... is not a text file. | A module can hold only text files. Put pictures and sounds in as base64 text. |

### Messages in the command window

| What it says | What to do |
| --- | --- |
| 'node' is not recognized | Install Node, then open a new command window. |
| module.json is not valid JSON | Look for a missing or extra comma. |
| ... is not empty. A release is made into a new folder. | Give `make` a folder name you have not used yet. |

### It never updates by itself

Check the three conditions under "When updates need no click". To test it, install the older version with the box ticked, publish a newer one, close every Voyage tab and restart the browser.

The full modules guide, the `voyage_plus_modules` file in this folder, covers the rest, including how a world can offer your module with a **Get it** button.
