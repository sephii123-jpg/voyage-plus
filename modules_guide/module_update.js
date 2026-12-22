#!/usr/bin/env node
'use strict';
// Voyage+ modules: the tool for a module's creator who wants players to get new versions from the creator's own
// address (a public GitHub repository, or an https folder). It needs Node 16 or newer and nothing else.
//
//   node module_update.js keygen <a folder OUTSIDE your module>
//       Makes your signing key, once: module_key_private.pem (keep it to yourself, keep a copy) and
//       module_key_public.txt (its one line goes into module.json as "update.key").
//
//   node module_update.js make <your module folder> <a new, empty folder> --key <module_key_private.pem> [--notes "what is new"]
//       Makes the three files of one release: <id>-<version>.zip, module-update.json and module-update.json.sig.
//       Put all three where "update.from" points: as files of a new release of your GitHub repository, or into your
//       https folder.
//
//   node module_update.js check <that folder> --key <module_key_public.txt, or the key itself>
//       Checks the three files the way Voyage+ checks them before it takes an update, the module inside included.
//
// module.json needs this block before players can get updates (a version without it is updated by hand):
//   "update": { "from": "github:owner/repository", "key": "<the line of module_key_public.txt>", "auto": true }
// "from" can also be the https address of a folder, ending in "/". "auto" is optional: with true, the player is asked
// once, when adding the module, whether it may update by itself.
//
// make and check also refuse what Voyage+ would refuse on a player's computer (Dec 22 2026): a wrong "api", a name in
// "uses" that does not exist, a file that is not text, and the address of a repository's web page in "update.from".
const fs = require('fs'), path = require('path'), crypto = require('crypto'), zlib = require('zlib');

const LIST = 'module-update.json';
const ID_RE = /^[a-z0-9-]+\.[a-z][A-Za-z0-9]*$/, VER_RE = /^\d+(\.\d+){0,3}$/, KEY_RE = /^B[A-Za-z0-9+/]{86}=$/;
// the tools a module can list, and the largest zip Voyage+ takes: the same as in Voyage+ (omods_read.js, omods_upd.js)
const USES = ['save.read', 'save.edit', 'line', 'sendLine', 'panel', 'chat', 'action', 'files', 'slots.bar', 'slots.window'];
const MAX_ZIP = 64 * 1024 * 1024 - 64 * 1024;
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const fail = m => { throw new Error(m); };

const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
// some editors put an invisible mark (a BOM) before the first character. Voyage+ reads past it, so this does too
const readJson = buf => { try { return JSON.parse(buf.toString('utf8').replace(/^\uFEFF/, '')); } catch (e) { return fail('module.json is not valid JSON: ' + e.message); } };
// text in UTF-8 comes back byte for byte; a picture or a sound does not
const isText = b => b.equals(Buffer.from(b.toString('utf8'), 'utf8'));

const publicOf = key => {
  const j = (key && key.type === 'public' ? key : crypto.createPublicKey(key)).export({ format: 'jwk' });
  return Buffer.concat([Buffer.from([4]), Buffer.from(j.x, 'base64url'), Buffer.from(j.y, 'base64url')]).toString('base64');
};
const TABLE = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t.push(c >>> 0); } return t; })();
const crc32 = buf => { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
// a plain zip: the files as given, names in UTF-8, one fixed date, so the same files give the same zip
function zip(entries) {
  const parts = [], central = [];
  let off = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name, 'utf8'), comp = zlib.deflateRawSync(e.data, { level: 9 });
    const packed = comp.length < e.data.length, body = packed ? comp : e.data, crc = crc32(e.data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0x0800, 6); lh.writeUInt16LE(packed ? 8 : 0, 8);
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0x21, 12); lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(body.length, 18);
    lh.writeUInt32LE(e.data.length, 22); lh.writeUInt16LE(name.length, 26); lh.writeUInt16LE(0, 28);
    parts.push(lh, name, body);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0x0800, 8); ch.writeUInt16LE(packed ? 8 : 0, 10);
    ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0x21, 14); ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(body.length, 20);
    ch.writeUInt32LE(e.data.length, 24); ch.writeUInt16LE(name.length, 28); ch.writeUInt32LE(off, 42);
    central.push(ch, name);
    off += 30 + name.length + body.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat(parts.concat([cd, end]));
}
// reads a zip made by this tool (stored and deflated files)
function unzip(buf) {
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) fail('The zip cannot be read.');
  const count = buf.readUInt16LE(e + 10), out = {};
  let at = buf.readUInt32LE(e + 16);
  for (let i = 0; i < count; i++) {
    const method = buf.readUInt16LE(at + 10), csize = buf.readUInt32LE(at + 20), nl = buf.readUInt16LE(at + 28), xl = buf.readUInt16LE(at + 30), cl = buf.readUInt16LE(at + 32), lo = buf.readUInt32LE(at + 42);
    const name = buf.slice(at + 46, at + 46 + nl).toString('utf8');
    at += 46 + nl + xl + cl;
    const ds = lo + 30 + buf.readUInt16LE(lo + 26) + buf.readUInt16LE(lo + 28), raw = buf.slice(ds, ds + csize);
    out[name] = method === 8 ? zlib.inflateRawSync(raw) : raw;
  }
  return out;
}

// "update.from". The address of a repository's web page is the usual slip: it reads like the address of a folder, but
// no release file is ever at it, so players would never get an update. At github.com only these are folders of files:
const GH_FILES = /^https:\/\/github\.com\/[^\/?#]+\/[^\/?#]+\/(?:releases\/latest\/download|releases\/download\/[^\/?#]+|raw\/[^?#]+)\/$/;
function checkFrom(from) {
  const bad = '"update.from" is "github:owner/repository" or the https address of a folder, ending in "/".';
  if (typeof from !== 'string' || from.length > 300) fail(bad);
  if (/^(?:https?:\/\/)?(?:www\.)?github\.com(?:\/|$)/i.test(from) && !GH_FILES.test(from)) {
    const n = /github\.com\/([A-Za-z0-9][A-Za-z0-9-]{0,38})\/([A-Za-z0-9._-]{1,100})/i.exec(from);
    fail('"update.from" is the address of a web page (' + from + '). No update would ever reach a player from there. Write "github:' + (n ? n[1] + '/' + n[2].replace(/\.git$/i, '') : 'owner/repository') + '" instead.');
  }
  const g = /^github:([A-Za-z0-9][A-Za-z0-9-]{0,38})\/([A-Za-z0-9._-]{1,100})$/.exec(from);
  if (g) {
    if (/^\.+$/.test(g[2])) fail(bad);
    if (/\.git$/i.test(g[2])) fail('"update.from" ends in ".git" (' + from + '). No update would ever reach a player from there. Write "github:' + g[1] + '/' + g[2].replace(/\.git$/i, '') + '" instead.');
    return;
  }
  let url = null;
  try { url = new URL(from); } catch (e) {}
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || !/\/$/.test(url.pathname) || url.href !== from) fail(bad);
}
function checkUpdateBlock(u) {
  if (!u || typeof u !== 'object' || Array.isArray(u)) fail('module.json has no "update" block. Add: "update": { "from": "github:owner/repository", "key": "<the line of module_key_public.txt>" }');
  for (const k of Object.keys(u)) if (['from', 'key', 'auto'].indexOf(k) < 0) fail('"update" does not know "' + k + '". It takes "from", "key" and "auto".');
  if (typeof u.key !== 'string' || !KEY_RE.test(u.key)) fail('"update.key" has to be your public key: the one line of module_key_public.txt.');
  if (u.auto !== undefined && typeof u.auto !== 'boolean') fail('"update.auto" is true or false.');
  checkFrom(u.from);
}
// module.json, checked as Voyage+ checks it when a player installs the module. Returns the files it lists.
function checkManifest(m) {
  if (!isObj(m)) fail('module.json has to be a list of keys, between { and }.');
  if (typeof m.id !== 'string' || !ID_RE.test(m.id)) fail('The id has to name the author and the module, like "tom.calendar".');
  if (m.api !== 1) fail('module.json needs "api": 1, the number 1 without quotes.');
  for (const k of ['title', 'author', 'version', 'entry']) if (typeof m[k] !== 'string' || !m[k]) fail('module.json needs "' + k + '".');
  if (!VER_RE.test(m.version)) fail('A module that updates through Voyage+ needs a version of numbers with dots, like "1.2.0" (four numbers at most). This one says "' + m.version + '".');
  if (m.uses !== undefined) {
    const wrong = Array.isArray(m.uses) ? m.uses.filter(u => USES.indexOf(u) < 0) : null;
    if (!wrong || wrong.length) fail('"uses" can only name these: ' + USES.join(', ') + '.' + (wrong ? ' It names ' + wrong.map(u => JSON.stringify(u)).join(', ') + '.' : ''));
  }
  if (m.who !== undefined && m.who !== 'creator' && m.who !== 'player') fail('"who" is "creator" or "player". Leave it out if you are not sure.');
  if (m.worlds !== undefined && (!Array.isArray(m.worlds) || m.worlds.some(w => typeof w !== 'string' || !w))) fail('"worlds" is a list of world ids.');
  checkUpdateBlock(m.update);
  const list = Array.isArray(m.files) ? m.files.map(String) : [];
  if (list.indexOf(m.entry) < 0) list.push(m.entry);
  return list;
}
const notText = p => p + ' is not a text file. A module carries text only: put pictures and sounds in as base64 text inside a .js or .json file.';
function readModule(dir) {
  const mj = path.join(dir, 'module.json');
  if (!fs.existsSync(mj)) fail('There is no module.json in ' + dir + '.');
  const m = readJson(fs.readFileSync(mj)), list = checkManifest(m);
  for (const p of list) {
    if (/\.pem$/i.test(p) || /module_key_private/i.test(p)) fail('module.json lists ' + p + '. A private key never goes into a module.');
    if (p.indexOf('..') >= 0 || path.isAbsolute(p) || p.indexOf('\\') >= 0) fail('module.json lists ' + p + '. Files are named from the module folder, with "/".');
    if (!fs.existsSync(path.join(dir, p))) fail('module.json lists ' + p + ', and it is not there.');
    if (!isText(fs.readFileSync(path.join(dir, p)))) fail(notText(p));
  }
  return { m, names: ['module.json'].concat(list) };
}

function keygen(dir) {
  if (!dir) fail('keygen needs a folder: node module_update.js keygen <a folder outside your module>');
  if (fs.existsSync(path.join(dir, 'module.json'))) fail(dir + ' is a module folder. The key lives outside the module, so that it can never be shipped with it.');
  fs.mkdirSync(dir, { recursive: true });
  const priv = path.join(dir, 'module_key_private.pem'), pub = path.join(dir, 'module_key_public.txt');
  if (fs.existsSync(priv)) fail(priv + ' is already there. A key is made once: players\' copies of your module take updates only from that key.');
  const k = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  fs.writeFileSync(priv, k.privateKey.export({ type: 'pkcs8', format: 'pem' }));
  const raw = publicOf(k.publicKey);
  fs.writeFileSync(pub, raw + '\n');
  return { private_key: priv, public_key_file: pub, for_module_json: '"update": { "from": "github:owner/repository", "key": "' + raw + '" }', remember: 'Keep the private file to yourself and keep a copy of it. If it is lost, no update can reach your players.' };
}

function make(dir, out, o) {
  if (!dir || !out) fail('make needs two folders: node module_update.js make <your module folder> <a new, empty folder> --key <module_key_private.pem>');
  if (!o.key || !fs.existsSync(o.key)) fail('make needs --key <module_key_private.pem>.');
  if (fs.existsSync(out) && fs.readdirSync(out).length) fail(out + ' is not empty. A release is made into a new folder.');
  if (path.resolve(out).indexOf(path.resolve(dir) + path.sep) === 0) fail('The release folder cannot be inside the module folder.');
  const pem = fs.readFileSync(o.key, 'utf8');
  if (!/PRIVATE KEY/.test(pem)) fail(o.key + ' is not a private key file.');
  const { m, names } = readModule(dir);
  if (m.update.key !== publicOf(pem)) fail('"update.key" in module.json is not the public half of ' + o.key + '. Players\' copies would refuse this release.');
  const data = zip(names.map(n => ({ name: n, data: fs.readFileSync(path.join(dir, n)) })));
  if (data.length > MAX_ZIP) fail('The zip is ' + Math.round(data.length / 1048576) + ' MB. Voyage+ takes at most 64 MB.');
  const file = m.id + '-' + m.version + '.zip';
  const list = Buffer.from(JSON.stringify({ voyagePlusModuleUpdate: 1, id: m.id, version: m.version, file: file, bytes: data.length, sha256: sha256(data), api: m.api, made: new Date().toISOString(), notes: String(o.notes || '') }, null, 2) + '\n', 'utf8');
  const sig = crypto.sign('sha256', list, { key: pem, dsaEncoding: 'ieee-p1363' }).toString('base64');
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, file), data);
  fs.writeFileSync(path.join(out, LIST), list);
  fs.writeFileSync(path.join(out, LIST + '.sig'), sig + '\n');
  return { id: m.id, version: m.version, folder: path.resolve(out), files: [file, LIST, LIST + '.sig'], zip_bytes: data.length, in_the_zip: names,
    next: 'Put the three files where "update.from" points (' + m.update.from + '): ' + (m.update.from.indexOf('github:') === 0 ? 'as files of a new release of that repository. A draft or a pre-release does not count.' : 'into that folder.') };
}

function check(dir, o) {
  if (!dir) fail('check needs the folder of a release: node module_update.js check <folder> --key <module_key_public.txt>');
  if (!o.key) fail('check needs --key <module_key_public.txt, or the key itself>.');
  const pub = (fs.existsSync(o.key) ? fs.readFileSync(o.key, 'utf8') : String(o.key)).trim();
  if (!KEY_RE.test(pub)) fail('--key is not a public key (the one line of module_key_public.txt).');
  for (const n of [LIST, LIST + '.sig']) if (!fs.existsSync(path.join(dir, n))) fail(n + ' is missing from ' + dir + '.');
  const list = fs.readFileSync(path.join(dir, LIST)), sig = fs.readFileSync(path.join(dir, LIST + '.sig'), 'utf8').trim();
  const raw = Buffer.from(pub, 'base64');
  const key = crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: raw.slice(1, 33).toString('base64url'), y: raw.slice(33).toString('base64url') }, format: 'jwk' });
  if (!crypto.verify('sha256', list, { key: key, dsaEncoding: 'ieee-p1363' }, Buffer.from(sig, 'base64'))) fail('The list is not signed with this key. Voyage+ would refuse the update.');
  const L = JSON.parse(list.toString('utf8'));
  if (L.voyagePlusModuleUpdate !== 1 || !ID_RE.test(String(L.id)) || !VER_RE.test(String(L.version))) fail('The list is not a module update list.');
  const zp = path.join(dir, String(L.file));
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,120}\.zip$/.test(String(L.file)) || !fs.existsSync(zp)) fail('The zip the list names (' + L.file + ') is not in ' + dir + '.');
  const data = fs.readFileSync(zp);
  if (data.length !== L.bytes || sha256(data) !== L.sha256) fail('The zip is not the one the list was made for. Make the release again; never change one of the three files alone.');
  const files = unzip(data);
  if (!files['module.json']) fail('The zip has no module.json.');
  // the module inside, as a player's Voyage+ reads it
  let m;
  try {
    m = readJson(files['module.json']);
    for (const p of checkManifest(m)) {
      if (!files[p]) fail('module.json lists ' + p + ', and it is not in the zip.');
      if (!isText(files[p])) fail(notText(p));
    }
    if (data.length > MAX_ZIP) fail('The zip is over 64 MB.');
  } catch (e) { fail('Players could not use this release. ' + e.message + ' Correct it, then make the release again into a new folder.'); }
  if (m.id !== L.id || m.version !== L.version) fail('The zip is ' + m.id + ' ' + m.version + ', the list says ' + L.id + ' ' + L.version + '.');
  if (m.update.key !== pub) fail('The module inside names another key in "update.key".');
  for (const n of Object.keys(files)) if (/\.pem$/i.test(n) || /PRIVATE KEY/.test(files[n].slice(0, 200).toString('latin1'))) fail('The zip holds a private key (' + n + '). Do not publish it. Make a new key and a new release.');
  return { ok: true, id: L.id, version: L.version, zip: L.file, zip_bytes: L.bytes, files_in_the_zip: Object.keys(files).length, update_from: m.update.from, auto: m.update.auto === true };
}

module.exports = { keygen, make, check, zip, unzip, publicOf, LIST, USES };

if (require.main === module) {
  const a = process.argv.slice(2), cmd = a[0], pos = [], o = {};
  for (let i = 1; i < a.length; i++) { if (a[i].indexOf('--') === 0) { o[a[i].slice(2)] = a[i + 1]; i++; } else pos.push(a[i]); }
  try {
    const r = cmd === 'keygen' ? keygen(pos[0]) : cmd === 'make' ? make(pos[0], pos[1], o) : cmd === 'check' ? check(pos[0], o) : fail('Commands: keygen, make, check. The head of this file says how each is used.');
    console.log(JSON.stringify(r, null, 2));
  } catch (e) { console.error(e.message); process.exit(1); }
}
