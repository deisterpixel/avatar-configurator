/* Prüft, dass jede alte avatar_config weiter genau dasselbe Bild ergibt.
 * Vergleich mit dem Stand des Originals (Commit 2ee514d) aus der Git-Historie.
 * Starten: node tests/alte-gesichter.js */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const wurzel = path.join(__dirname, '..');
const lade = (code) => new Function(code + ';return Avataaars')();
const alt = lade(execFileSync('git', ['show', '2ee514d:avataaars.js'], { cwd: wurzel, encoding: 'utf8', maxBuffer: 1e7 }));
const neu = lade(['avataaars.js', 'js/neue-teile.js'].map((f) => fs.readFileSync(path.join(wurzel, f), 'utf8')).join('\n'));
const bild = (a, c) => { const s = a.create({ ...c }), id = /mask id="([^"]+)"/.exec(s)?.[1]; return id ? s.replaceAll(id, 'M') : s; };

const p = alt.paths, c = alt.colors, werte = {
  top: Object.keys(p.top), eyes: Object.keys(p.eyes), eyebrows: Object.keys(p.eyebrows), mouth: Object.keys(p.mouth),
  facialHair: Object.keys(p.facialHair), accessories: Object.keys(p.accessories), clothing: Object.keys(p.clothing), clothingGraphic: Object.keys(p.clothingGraphic),
  skin: Object.keys(c.skin), hairColor: Object.keys(c.hair), facialHairColor: Object.keys(c.hair),
  hatColor: Object.keys(c.palette), accessoriesColor: Object.keys(c.palette), clothingColor: Object.keys(c.palette), style: ['circle', 'transparent'],
};
/* dazu Werte aus älteren gespeicherten Gesichtern, die die Bibliothek nicht kennt */
for (const f in werte) werte[f].push(undefined, null, 'gibtEsNicht');
werte.top.push('noHair', 'ShortHairShortFlat');

let zahl = 0, fehler = 0;
const pruefe = (cfg) => { zahl++; if (bild(alt, cfg) !== bild(neu, cfg)) { fehler++; if (fehler < 6) console.error('Anders:', JSON.stringify(cfg)); } };
const basis = { style: 'circle', top: 'shortCurly', hairColor: 'brownDark', skin: 'light', eyes: 'default', mouth: 'smile', clothing: 'graphicShirt', clothingColor: 'blue01', facialHair: 'beardLight', accessories: 'round' };
pruefe({}); pruefe({ ...basis, nose: 'default' }); pruefe({ ...basis, nose: 'gibtEsNicht' }); pruefe({ style: 'circle', top: 'ShortHairShortFlat', hairColor: 'BrownDark', skin: 'Light', eyes: 'Default', mouth: 'Default', clothing: 'ShirtCrewNeck', clothingColor: 'Blue03' });
for (const f in werte) for (const w of werte[f]) pruefe({ ...basis, [f]: w });
let z = 7; const zufall = (n) => (z = (z * 48271) % 2147483647) % n;
for (let i = 0; i < 3000; i++) { const k = {}; for (const f in werte) k[f] = werte[f][zufall(werte[f].length)]; pruefe(k); }
console.log(`${zahl} Gesichter verglichen, ${fehler} anders`);
process.exit(fehler ? 1 : 0);
