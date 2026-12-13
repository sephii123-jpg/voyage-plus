# Starter module for Voyage+

A small working module built only on Voyage+'s public tools (tools version 1). Copy this folder and build from it.
The whole guide: docs\guides\Modules\voyage_plus_modules.md (part C for module makers, part D for this starter).

Files:
- module.json: what the module is and which tools it uses.
- main.js: the code, with notes on every part.
- words.json: the words players see.

Try it:
1. Turn on "Allow User Scripts" for Voyage+ (chrome://extensions, Details on Voyage+).
2. Voyage+ options page, Modules from other creators, Install from a folder: pick this folder.
3. In a test world, add a trait named "Voyage+ Settings" in no category, with this description:
   {"voyagePlus": 1, "modules": {"yourname.starter": {"die": "d20"}}}
4. Start a game in that world and type an action with a die in it: "I pick the lock [d20+2]".

Make it yours: rename the folder, change id, title, author and about in module.json, and the key in noteInSave().
