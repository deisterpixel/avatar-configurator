/* Neue Teile für Avataaars. Wird nach avataaars.js geladen und hängt Teile hinten an.
 *
 * Regeln, damit gespeicherte Gesichter gleich bleiben:
 * - nur neue Namen, vorhandene nie umbenennen, ändern oder umsortieren
 *   (für unbekannte Werte zeichnet die Bibliothek das erste Teil der Liste)
 * - den Namen "noHair" nicht vergeben: ältere gespeicherte Gesichter enthalten ihn, gezeichnet wird dafür shortWaved
 *
 * Ebene (nur Frisuren): 0 = unter Bart, 1 = über Bart, 2 = über Brille
 * Koordinaten: Frisuren – Kopfmitte x=133, Scheitel y=36; Bärte – Gesichtsmitte x=84, Mund y=75–94, Kinn y=114
 */
{
  const ebenen = {};
  const frisur = (name, ebene, zeichne) => { ebenen[name] = ebene; Avataaars.paths.top[name] = zeichne; };
  const bart = (name, zeichne) => { Avataaars.paths.facialHair[name] = zeichne; };

  const altesTop = Avataaars._getTopType;
  Avataaars._getTopType = function (name) {
    return Object.hasOwn(ebenen, name) ? [this.paths.top[name], false, ebenen[name]] : altesTop.call(this, name);
  };

  /* Tolle: kurze Seiten, nach hinten gekämmtes Volumen */
  frisur('quiff', 1, (hut, haar) => `
        <path fill-rule="evenodd" clip-rule="evenodd" d="M76 98c-1.4-15-.6-31.500 5.200-42.500C75.500 41 84 25.500 100 20.500c5-7.500 19-12.500 33-12 7-3.500 26-2.500 37 5 14 5.500 22 24 15.300 41.500C190.700 66 191.400 83 190 98c-.4 1.300-1.600 1.300-2 0-.3-13-3.500-26.500-11-34.500-6.500-3.800-12.500-6.200-18-7-14 7.800-39 9.300-58.500 3.500C85 67 78.300 84 78 98c-.4 1.300-1.600 1.300-2 0z" fill="${haar}"/>
        <path d="M100.500 60c-6.500-9-5.500-21 3-28.500-3.500 9.500-1 18 7 23.500 14 4 34 2.500 48.500 1.500-14 7.800-39 9.300-58.500 3.500zM128 47c17-1.500 33-9 41-21.500-2.500 15-20 25-41 21.500z" fill="#000" fill-opacity=".14"/>
      `);

  /* Zwei Dutts mit Mittelscheitel */
  frisur('spaceBuns', 1, (hut, haar) => `
        <path d="M110 27c0 10.500-8 18.500-18.500 18.500S73 37.500 73 27 81 8.500 91.500 8.500 110 16.500 110 27zm83 0c0 10.500-8 18.500-18.500 18.500S156 37.500 156 27s8-18.500 18.500-18.500S193 16.500 193 27z" fill="${haar}"/>
        <path d="M80 36c5 6.500 16.500 7.500 24.500 3.200-1.500 2.500-5 7.800-12.500 9.300-8 1-12-6-12-12.500zm106 0c-5 6.500-16.500 7.500-24.500 3.200 1.500 2.500 5 7.800 12.500 9.300 8 1 12-6 12-12.500zM84 21c3-6 10-8 15-4.500-6-1-11 1-15 4.500zm83 0c3-6 10-8 15-4.500-6-1-11 1-15 4.500z" fill="#000" fill-opacity=".14"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M76 98c-3.500-41 20-64.500 57-64.500S193.500 57 190 98c-.4 1.300-1.600 1.300-2 0-2-21-18-42.500-55-49.500C96 55.500 80 77 78 98c-.4 1.300-1.600 1.300-2 0z" fill="${haar}"/>
        <path d="M132.300 34h1.400l.5 14.800-1.200-.3-1.200.3z" fill="#000" fill-opacity=".22"/>
      `);

  /* Glatze: bewusst leer */
  frisur('bald', 1, () => '');

  /* Rundbart: Schnurrbart und Kinnbart geschlossen um den Mund */
  bart('circleBeard', (farbe) => `
        <path fill-rule="evenodd" clip-rule="evenodd" d="M84 67.500c-4-4.500-15-4.500-21.500.5C56 73 54.500 82 55 91c.6 12 6.500 20.500 14 25 4.500 2.700 9.500 4 15 4s10.500-1.300 15-4c7.500-4.500 13.400-13 14-25 .5-9-1-18-7.500-23-6.500-5-17.500-5-21.500-.5zm0 7.500c6 2 13.500.5 18 2 3.500 1.500 4.500 6 4 11-.7 7-7 10.500-13 10.500-3.500 0-5.500-1.500-9-1.500s-5.500 1.500-9 1.500c-6 0-12.300-3.500-13-10.500-.5-5 .5-9.500 4-11 4.500-1.500 12 0 18-2z" fill="${farbe}"/>
      `);

  /* Ziegenbart: spitz auslaufend, ohne Schnurrbart */
  bart('goatee', (farbe) => `
        <path d="M84 99c4.500-2.500 11-2 14.500 1 3 8-2 20-14.500 30-12.500-10-17.500-22-14.500-30 3.500-3 10-3.500 14.500-1z" fill="${farbe}"/>
        <path d="M84.500 105c1.500 7 1 15-.5 21-2.500-6-2.500-14 .5-21z" fill="#000" fill-opacity=".14"/>
      `);

  /* Dreitagebart: Form des kurzen Vollbarts, durchscheinend */
  bart('stubble', (farbe) => `<g opacity=".38">${Avataaars.paths.facialHair.beardLight(farbe)}</g>`);

  /* ==== Zweite Runde ==== */
  /* zeichnet etwas doppelt, die Kopie gespiegelt; summe = zweimal die Mittelachse */
  const paar = (t, summe) => `${t}<g transform="matrix(-1 0 0 1 ${summe} 0)">${t}</g>`;
  const teil = (art, name, zeichne) => { Avataaars.paths[art][name] = zeichne; };

  /* ---- Kopfbedeckungen: hutfarbe, dazu kurze Haare an den Seiten in Haarfarbe ---- */
  const seiten = (haar) => paar(`<path d="M76 98c-1-13-.5-27 3-38h12c-7 10-12.600 22-13 38-.4 1.300-1.600 1.300-2 0z" fill="${haar}"/>`, 266);
  const kuppel = 'M75 74c-4-34 20-55 58-55s62 21 58 55z';
  const schirm = 'M72 72c14-9 37-13 61-13s47 4 61 13c5 5 3 13-3 12-17-7-37-10-58-10s-41 3-58 10c-6 1-8-7-3-12z';
  const schirmSchatten = '<path d="M77 85c16-7 35-10 56-10s40 3 56 10c-1 3-1 5-1 8-16-8-34-11-55-11s-39 3-55 11c0-3 0-5-1-8z" fill="#000" fill-opacity=".13"/>';
  const naehte = '<path d="M133 19c-13 9-20 23-21 41M133 19c13 9 20 23 21 41" stroke="#000" stroke-opacity=".16" stroke-width="2"/><path d="M126 20c1-5 13-5 14 0z" fill="#000" fill-opacity=".25"/>';

  frisur('cap', 1, (hut, haar) => `${seiten(haar)}${schirmSchatten}<path d="${kuppel}" fill="${hut}"/>${naehte}<path d="${schirm}" fill="${hut}"/><path d="${schirm}" fill="#000" fill-opacity=".2"/>`);
  frisur('capTrucker', 1, (hut, haar) => `${seiten(haar)}${schirmSchatten}<path d="${kuppel}" fill="${hut}"/><path d="M102 66c0-22 11-40 31-45 20 5 31 23 31 45z" fill="#F4F4F4"/><circle cx="133" cy="44" r="9" fill="${hut}"/><path d="M126 20c1-5 13-5 14 0z" fill="#000" fill-opacity=".25"/><path d="${schirm}" fill="${hut}"/><path d="${schirm}" fill="#000" fill-opacity=".12"/>`);
  frisur('capBackwards', 1, (hut, haar) => `${seiten(haar)}<path d="M75 76c-5-36 20-57 58-57s63 21 58 57c-17-7-37-10-58-10s-41 3-58 10z" fill="${hut}"/>${naehte}<path d="M112 67c0-13 9-21 21-21s21 8 21 21c-14-1.300-28-1.300-42 0z" fill="${haar}"/><path d="M75 76c17-7 37-10 58-10s41 3 58 10v-9c-17-6-37-9-58-9s-41 3-58 9z" fill="${hut}"/><path d="M75 76c17-7 37-10 58-10s41 3 58 10v-9c-17-6-37-9-58-9s-41 3-58 9z" fill="#000" fill-opacity=".2"/>`);
  frisur('beanie', 1, (hut, haar) => `${seiten(haar)}<path d="M76 66c-4-34 20-54 57-54s61 20 57 54z" fill="${hut}"/><path d="M80 56c17-4 35-6 53-6s36 2 53 6c5 1 8 4 8 9v8c0 5-3 8-8 7-17-3-35-5-53-5s-36 2-53 5c-5 1-8-2-8-7v-8c0-5 3-8 8-9z" fill="${hut}"/><path d="M80 56c17-4 35-6 53-6s36 2 53 6c5 1 8 4 8 9v8c0 5-3 8-8 7-17-3-35-5-53-5s-36 2-53 5c-5 1-8-2-8-7v-8c0-5 3-8 8-9z" fill="#000" fill-opacity=".16"/><path d="M90 58v15M104 56v15M118 55v15M133 54v15M148 55v15M162 56v15M176 58v15" stroke="#000" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/>`);
  frisur('hardHat', 1, (hut, haar) => `${seiten(haar)}<path d="M77 80c17-5 36-7 56-7s39 2 56 7v9c-17-6-36-8-56-8s-39 2-56 8z" fill="#000" fill-opacity=".13"/><path d="M76 68c-2-32 21-52 57-52s59 20 57 52z" fill="${hut}"/><path d="M121 17c1-7 23-7 24 0l3 51h-30z" fill="${hut}"/><path d="M121 17c1-7 23-7 24 0l3 51h-30z" fill="#fff" fill-opacity=".28"/><path d="M101 26c-6 11-9 25-9 42M165 26c6 11 9 25 9 42" stroke="#000" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/><path d="M71 66c18-5 40-7 62-7s44 2 62 7c6 2 6 15-1 14-18-4-39-6-61-6s-43 2-61 6c-7 1-7-12-1-14z" fill="${hut}"/><path d="M71 66c18-5 40-7 62-7s44 2 62 7c6 2 6 15-1 14-18-4-39-6-61-6s-43 2-61 6c-7 1-7-12-1-14z" fill="#000" fill-opacity=".14"/>`);

  /* ---- Bärte: die langen setzen am vorhandenen Vollbart an ---- */
  const voll = (f) => Avataaars.paths.facialHair.beardMedium(f);
  bart('beardLong', (f) => `<path d="M30 74c5 21 24 28 54 28s49-7 54-28c4 26 3 58-15 73-10 8-24 11-39 11s-29-3-39-11C27 132 26 100 30 74z" fill="${f}"/>${voll(f)}<path d="M66 122c0 12 2 22 6 30M84 124c0 12 0 22 0 31M102 122c0 12-2 22-6 30" stroke="#000" stroke-opacity=".14" stroke-width="2.500" stroke-linecap="round"/>`);
  bart('beardPointed', (f) => `<path d="M30 74c5 21 24 28 54 28s49-7 54-28c4 34-22 66-54 94-32-28-58-60-54-94z" fill="${f}"/>${voll(f)}<path d="M84 124c1.500 12 1.500 24 0 36" stroke="#000" stroke-opacity=".14" stroke-width="2.500" stroke-linecap="round"/>`);
  bart('beardBraid', (f) => `<path d="M66 108h36c2 8-3 14-7 16 6 5 5 13-1 16 4 5 2 11-4 13H78c-6-2-8-8-4-13-6-3-7-11-1-16-4-2-9-8-7-16zM78 159h12c3 6 2 12-6 18-8-6-9-12-6-18z" fill="${f}"/>${voll(f)}<path d="M73 124c8 1 15 4 21 10M95 124c-5 1-9 3-12 5M74 140c7 1 12 4 16 9M94 140c-4 1-7 2-9 4" stroke="#000" stroke-opacity=".2" stroke-width="2.500" stroke-linecap="round"/><rect x="76" y="152" width="16" height="8" rx="3" fill="#D6B370"/>`);
  bart('horseshoe', (f) => `<path d="M84 67.500c-6-4.500-18-4.500-24 3-6 8-6 26-5 42 .4 5 10 5 10.500 0 .5-13-.5-24 2.500-31 3-5.500 10-4.500 16-6 6 1.500 13 .5 16 6 3 7 2 18 2.500 31 .5 5 10.100 5 10.500 0 1-16 1-34-5-42-6-7.500-18-7.500-24-3z" fill="${f}"/>`);
  bart('muttonChops', (f) => paar(`<path d="M27.600 26c-1 20-2 40 1.400 55 4 14 16 23 29 27 7-4 6-15-1-23-11-4-19-14-22-30-1.500-10-4-20-7.400-29z" fill="${f}"/>`, 168));
  bart('musketeer', (f) => Avataaars.paths.facialHair.moustaceFancy(f) + Avataaars.paths.facialHair.goatee(f));

  /* ---- Augen: linkes Auge um x=30, y=22; das rechte ist gespiegelt oder um 52 verschoben ---- */
  const zwei = (t) => `${t}<g transform="translate(52 0)">${t}</g>`;
  const lid = '<path d="M16 21c4-9 24-9 28 0" stroke="#000" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/>';
  const wimpern = (y) => paar(`<path d="M16.500 ${y}l-4.500-1.500M19 ${y - 3.5}l-3.500-3.500" stroke="#000" stroke-opacity=".65" stroke-width="2.500" stroke-linecap="round"/>`, 112);
  const iris = (farbe) => () => zwei(`<path d="M16 22c4-10 24-10 28 0-4 9-24 9-28 0z" fill="#fff"/><circle cx="30" cy="21.500" r="7" fill="${farbe}"/><circle cx="30" cy="21.500" r="3.500" fill="#000" fill-opacity=".8"/><circle cx="32.500" cy="19" r="1.800" fill="#fff"/>${lid}`);
  teil('eyes', 'irisBlue', iris('#4A90D9'));
  teil('eyes', 'irisGreen', iris('#4F9A5B'));
  teil('eyes', 'irisBrown', iris('#8A5530'));
  teil('eyes', 'lashes', () => Avataaars.paths.eyes.default() + zwei(lid) + wimpern(20));
  teil('eyes', 'happyLashes', () => Avataaars.paths.eyes.happy() + wimpern(21));
  teil('eyes', 'almond', () => paar('<path d="M14 25c5-12 22-15 31-5-5 11-22 14-31 5z" fill="#fff"/><circle cx="31" cy="21" r="5.800" fill="#000" fill-opacity=".7"/><path d="M14 25c5-12 22-15 31-5" stroke="#000" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/>', 112));
  teil('eyes', 'sparkle', () => zwei('<circle cx="30" cy="22" r="10" fill="#000" fill-opacity=".72"/><circle cx="33.500" cy="18" r="3.500" fill="#fff"/><circle cx="26.500" cy="26" r="1.800" fill="#fff"/>'));
  teil('eyes', 'tired', () => zwei('<path d="M23.500 20h13a6.500 6.500 0 01-13 0z" fill="#000" fill-opacity=".6"/><path d="M17 19.500h26" stroke="#000" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/><path d="M21 32c5 3.500 13 3.500 18 0" stroke="#000" stroke-opacity=".18" stroke-width="2.500" stroke-linecap="round"/>'));

  /* ---- Brillen: linkes Glas um x=45, y=27; Mitte x=71 ---- */
  const brille = (name, glas, staerke, steg = 'M66 24c3-4 7-4 10 0', oben = 20) => teil('accessories', name, (f) => {
    const linie = (farbe, deckung) => `<g stroke="${farbe}" stroke-opacity="${deckung}" stroke-width="${staerke}" stroke-linecap="round" stroke-linejoin="round">${paar(`<path d="${glas}"/><path d="M9 ${oben - 2}l14 2"/>`, 142)}<path d="${steg}"/></g>`;
    return `${paar(`<path d="${glas}" fill="#fff" fill-opacity=".22"/>`, 142)}<g transform="translate(0 2)">${linie('#000', .12)}</g>${linie(f, 1)}`;
  });
  brille('rectangle', 'M28 15h33a5 5 0 015 5v13a6 6 0 01-6 6H30a7 7 0 01-7-7V20a5 5 0 015-5z', 4);
  brille('square', 'M31 9h27a8 8 0 018 8v19a9 9 0 01-9 9H32a9 9 0 01-9-9V17a8 8 0 018-8z', 4.5);
  brille('oval', 'M45 12c12 0 21 6.500 21 15s-9 15-21 15-22-6.500-22-15 10-15 22-15z', 3);
  brille('panto', 'M45 8c14 0 21 5 21 15 0 13-9 23-21 23S23 36 23 23C23 13 31 8 45 8z', 3.5);
  brille('hexagon', 'M34 10h22l10 17-10 17H34L23 27z', 3);
  brille('catEye', 'M17 9c15 4 34 4 49 9 1 15-6 25-20 25C30 43 22 30 17 9z', 4.5, undefined, 16);
  brille('aviator', 'M24 14c12-4 30-4 41 1 3 16-6 31-20 31S20 32 24 14z', 2.5, 'M65 15c4-2 8-2 12 0M66 23c3-3 7-3 10 0', 17);
  teil('accessories', 'halfRim', (f) => `${paar('<path d="M23 16h43v12c0 8-7 13-18 13H41c-12 0-18-6-18-14z" fill="#fff" fill-opacity=".25" stroke="#000" stroke-opacity=".2" stroke-width="1.500"/>', 142)}<g stroke="${f}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${paar('<path d="M9 16l14 1M23 25v-9h43v7"/>', 142)}<path d="M66 20c3-3 7-3 10 0"/></g>`);
  teil('accessories', 'safety', (f) => `<path d="M20 12c32-6 70-6 102 0 6 16 1 33-17 34-16 1-24-7-34-12-10 5-18 13-34 12-18-1-23-18-17-34z" fill="#B1E2FF" fill-opacity=".45"/><path d="M28 18c8-2 15-3 22-3L36 38c-7-3-10-11-8-20z" fill="#fff" fill-opacity=".45"/><path d="M20 12c32-6 70-6 102 0 6 16 1 33-17 34-16 1-24-7-34-12-10 5-18 13-34 12-18-1-23-18-17-34zM8 19l11 1M134 19l-11 1" stroke="${f}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);

  /* ---- Kleidung: Halsmitte x=132, unterer Rand y=110 ---- */
  const rumpf = (f, tief = 64) => `<path d="M102 29C62 32 32 63 32 101v9h200v-9c0-38-30-69-70-72l-30 ${tief - 29}z" fill="${f}"/>`;
  const kragen = (f, dunkel = .14) => paar(`<path d="M107 19c-7 4-12 10-13 17l22 30 16-13c-14-6-24-16-25-34z" fill="${f}"/><path d="M107 19c-7 4-12 10-13 17l22 30 16-13c-14-6-24-16-25-34z" fill="#000" fill-opacity="${dunkel}"/>`, 264);
  teil('clothing', 'polo', (f) => `${rumpf(f)}<path d="M126 58h12v32h-12z" fill="#000" fill-opacity=".1"/>${kragen(f)}<circle cx="132" cy="69" r="2" fill="#fff"/><circle cx="132" cy="80" r="2" fill="#fff"/>`);
  teil('clothing', 'shirtAndTie', (f) => `${rumpf('#F4F4F4')}<path d="M128 64h8l8 46h-24z" fill="${f}"/>${kragen('#fff', .07)}<path d="M124 53h16l-4 13h-8z" fill="${f}"/><path d="M124 53h16l-4 13h-8z" fill="#000" fill-opacity=".18"/>`);
  teil('clothing', 'turtleneck', (f) => `${rumpf(f, 44)}<path d="M106 17c10 9 42 9 52 0 3 8 5 16 5 24-14 10-48 10-62 0 0-8 2-16 5-24z" fill="${f}"/><path d="M106 17c10 9 42 9 52 0 3 8 5 16 5 24-14 10-48 10-62 0 0-8 2-16 5-24z" fill="#000" fill-opacity=".14"/>`);
  teil('clothing', 'stripedShirt', (f) => `${Avataaars.paths.clothing.shirtCrewNeck(f)}<path d="M41 68h182l4 8H37zM34 84h196l1 8H33zM32 100h200v8H32z" fill="#fff" fill-opacity=".72"/>`);
  teil('clothing', 'zipHoodie', (f) => `${Avataaars.paths.clothing.hoodie(f)}<path d="M132 68v42" stroke="#000" stroke-opacity=".3" stroke-width="5"/><path d="M132 68v42" stroke="#F4F4F4" stroke-width="2" stroke-dasharray="2 2"/>`);
  teil('clothing', 'workJacket', (f) => `${rumpf(f)}<path d="M102 29C74 31 50 47 39 70h76zM162 29c28 2 52 18 63 41h-76z" fill="#000" fill-opacity=".18"/>${paar('<path d="M74 82h34v28H74z" fill="#000" fill-opacity=".1"/><path d="M72 80h38v9H72z" fill="#000" fill-opacity=".2"/>', 264)}<path d="M132 62v48" stroke="#000" stroke-opacity=".35" stroke-width="3"/>${kragen(f, .28)}`);
  teil('clothing', 'hiVisVest', (f) => `${Avataaars.paths.clothing.shirtCrewNeck(f)}${paar('<path d="M91 31l-22 7c-5 22-7 47-7 72h66V88L101 47z" fill="#E4F222"/><path d="M75 36l11-3.500 9 53.500H83zM63 86h65v11H62z" fill="#C9CED3"/><path d="M63 86h65v2H63zM62 95h66v2H62z" fill="#000" fill-opacity=".1"/>', 264)}`);

  /* ---- Hauttöne ---- */
  Object.assign(Avataaars.colors.skin, { porcelain: '#FBE3D4', rose: '#F3C1A5', olive: '#D3A878', caramel: '#BD7D4F', bronze: '#8C5433', espresso: '#46302A' });

  /* ---- Münder: Mitte x=54, Oberkante y=13 ---- */
  const mund = (name, zeichne) => teil('mouth', name, zeichne);
  const strich = (d, breite = 4) => `<path d="${d}" stroke="#000" stroke-opacity=".7" stroke-width="${breite}" stroke-linecap="round"/>`;
  const alt = (name) => Avataaars.paths.mouth[name]();
  const wangen = paar('<ellipse cx="16" cy="6" rx="10" ry="6.500" fill="#FF4F6D" fill-opacity=".28"/>', 108);
  mund('softSmile', () => strich('M40 17c4 7.500 24 7.500 28 0'));
  mund('smirk', () => strich('M41 21c9 4 20 2 27-8'));
  mund('grin', () => `<path d="M31 13h46c2 0 3.200 1.500 2.600 3.200C76 27 66 33.500 54 33.500S32 27 28.400 16.200C27.800 14.500 29 13 31 13z" fill="#000" fill-opacity=".7"/><path d="M33.500 16.500h41C71 25 63.500 30 54 30s-17-5-20.500-13.500z" fill="#fff"/><path d="M36.500 22.500h35" stroke="#000" stroke-opacity=".14" stroke-width="1.500"/>`);
  mund('laugh', () => `<path fill-rule="evenodd" clip-rule="evenodd" d="M29 15.609C30.410 25.230 41.062 33 54 33c12.968 0 23.646-7.817 25-18.260.101-.4-.225-1.740-2.174-1.740H31.174c-1.790 0-2.304 1.240-2.174 2.609z" fill="#000" fill-opacity=".7"/><path d="M73 13H35a5 5 0 005 5h28a5 5 0 005-5z" fill="#fff"/><path d="M39 27.500c3.500-3.500 9.500-4.500 15-2.300 5.500-2.200 11.500-1.200 15 2.300C65 31 59.800 33 54 33s-11-2-15-5.500z" fill="#FF4F6D"/>`);
  mund('teethSmile', () => `${alt('default')}<path d="M42.500 15h23c-.6 3.200-2.200 5.500-4.500 7H47c-2.300-1.500-3.900-3.800-4.500-7z" fill="#fff"/>`);
  mund('gapTooth', () => `${alt('smile')}<path d="M53 13h2v5h-2z" fill="#000" fill-opacity=".55"/>`);
  mund('dimples', () => `${alt('default')}${paar('<path d="M33.500 11c-3 3.500-3 8.500 0 12" stroke="#000" stroke-opacity=".22" stroke-width="2.500" stroke-linecap="round"/>', 108)}`);
  mund('rosy', () => `${wangen}${strich('M40 17c4 7.500 24 7.500 28 0')}`);
  mund('rosyLaugh', () => `${wangen}${alt('smile')}`);

  /* ---- Frisuren, dritte Runde ---- */
  /* Seiten kurz rasiert, oben lang und verwuschelt */
  frisur('undercutMessy', 1, (hut, haar) => `
        ${paar(`<path d="M76 98c-1.400-15-.6-31 5-42h13c-9 9-15 26-16 42-.4 1.300-1.600 1.300-2 0z" fill="${haar}" fill-opacity=".55"/>`, 266)}
        <path d="M110 12c-3-5-1-10 4-12M131 7c0-5 3-8 8-8M153 10c3-5 8-6 12-3" stroke="${haar}" stroke-width="6" stroke-linecap="round"/>
        <path d="M82 56c-6-14-3-30 8-38-2-6 4-10 9-7 4-8 14-10 20-5 6-6 17-6 22 0 8-5 18-2 21 5 7-3 14 2 13 9 9 6 13 20 9 34l-9-6-5 8-10-9-6 10-11-10-7 11-11-11-8 11-10-10-7 10-9-8z" fill="${haar}" stroke="${haar}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M103 22c6 8 8 17 6 26M127 14c2 10 1 21-3 32M150 17c-1 10 1 20 6 28M170 26c1 7 0 13-2 19" stroke="#000" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/>
      `);
  /* Geheimratsecken: kurzes Haar, Haaransatz weicht an den Schläfen zurück */
  frisur('receding', 1, (hut, haar) => `
        <path fill-rule="evenodd" clip-rule="evenodd" d="M76 98c-1-12-.5-26 3-37C84 44 104 33 133 33s49 11 54 28c3.500 11 4 25 3 37-.4 1.300-1.600 1.300-2 0-.3-13-3-26-9-35C176 56 169 52 159 51 150 51 141 54 133 61 125 54 116 51 107 51 97 52 90 56 87 63c-6 9-8.700 22-9 35-.4 1.300-1.600 1.300-2 0z" fill="${haar}"/>
        <path d="M133 61c-2-5-2-10 0-15 2 5 2 10 0 15z" fill="#000" fill-opacity=".12"/>
      `);

  /* ---- Lila Töne für Kopfbedeckung, Kleidung und Brille ---- */
  Object.assign(Avataaars.colors.palette, { pastelPurple: '#D9CCFF', lilac: '#B19EEF', purple: '#7C5CE0', purpleDark: '#4B2E9E', plum: '#7A2E72' });

  /* ---- Siebziger-Brille: großes Gestell, doppelter Steg, getönte Gläser ---- */
  teil('accessories', 'retroTinted', (f) => {
    const glas = 'M22 12c14-4 32-4 45 0 3 19-5 36-22 36S18 31 22 12z';
    return `<defs><linearGradient id="siebziger-toenung" x1="0" y1="10" x2="0" y2="48" gradientUnits="userSpaceOnUse"><stop stop-color="#5A3410" stop-opacity=".85"/><stop offset="1" stop-color="#E8A63C" stop-opacity=".35"/></linearGradient></defs>
      ${paar(`<path d="${glas}" fill="url(#siebziger-toenung)"/><path d="M29 17c5-1.500 10-2 15-2l-9 14c-5-2-7-6-6-12z" fill="#fff" fill-opacity=".22"/>`, 142)}
      <g stroke="${f}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round">${paar(`<path d="${glas}"/><path d="M8 13l14 1"/>`, 142)}<path d="M67 13c3-1.500 5-1.500 8 0M67 23c2.500-3 5.500-3 8 0"/></g>`;
  });

  /* ---- Kleidung, zweite Runde ---- */
  const rumpfForm = 'M102 29C62 32 32 63 32 101v9h200v-9c0-38-30-69-70-72l-30 35z';
  teil('clothing', 'plaidShirt', (f) => `<defs><clipPath id="karo-rumpf"><path d="${rumpfForm}"/></clipPath></defs>${rumpf(f)}
        <g clip-path="url(#karo-rumpf)"><path d="M44 20h9v90h-9zM70 20h9v90h-9zM96 20h9v90h-9zM159 20h9v90h-9zM185 20h9v90h-9zM211 20h9v90h-9zM30 44h204v9H30zM30 66h204v9H30zM30 88h204v9H30z" fill="#000" fill-opacity=".2"/><path d="M60 20h2v90h-2zM86 20h2v90h-2zM112 20h2v90h-2zM150 20h2v90h-2zM176 20h2v90h-2zM202 20h2v90h-2zM30 59h204v2H30zM30 81h204v2H30zM30 103h204v2H30z" fill="#fff" fill-opacity=".55"/></g>
        <path d="M126 58h12v52h-12z" fill="${f}"/><path d="M126 58h12v52h-12z" fill="#000" fill-opacity=".1"/>${kragen(f)}<circle cx="132" cy="72" r="2" fill="#fff"/><circle cx="132" cy="86" r="2" fill="#fff"/><circle cx="132" cy="100" r="2" fill="#fff"/>`);
  /* Pullover mit Aufdruck: nutzt wie das Shirt das Feld clothingGraphic */
  teil('clothing', 'graphicSweater', (f, motiv) => `${Avataaars.paths.clothing.shirtCrewNeck(f)}<path d="M32 100h200v10H32z" fill="#000" fill-opacity=".14"/><path d="M48 101v9M64 101v9M80 101v9M96 101v9M112 101v9M128 101v9M144 101v9M160 101v9M176 101v9M192 101v9M208 101v9M224 101v9" stroke="#000" stroke-opacity=".12" stroke-width="2"/><g transform="translate(77, 57)">${motiv}</g>`);

  /* ---- Motive: weiß, Mitte x=55, y=22 ---- */
  teil('clothingGraphic', 'star', () => '<path d="M55.0 7.0L58.8 16.7L69.3 17.4L61.2 24.0L63.8 34.1L55.0 28.5L46.2 34.1L48.8 24.0L40.7 17.4L51.2 16.7z" fill="#fff"/>');
  teil('clothingGraphic', 'bolt', () => '<path d="M59 5L43 25h10l-5 15 17-21H55z" fill="#fff"/>');
  teil('clothingGraphic', 'heart', () => '<path d="M55 37C45 29 40 23 40 16.500a8 8 0 0115-4 8 8 0 0115 4C70 23 65 29 55 37z" fill="#fff"/>');
  teil('clothingGraphic', 'smiley', () => '<circle cx="55" cy="22" r="15" fill="#fff"/><circle cx="49.500" cy="18" r="2.500" fill="#000" fill-opacity=".6"/><circle cx="60.500" cy="18" r="2.500" fill="#000" fill-opacity=".6"/><path d="M47 25c4 6 12 6 16 0" stroke="#000" stroke-opacity=".6" stroke-width="2.500" stroke-linecap="round"/>');
  teil('clothingGraphic', 'mountains', () => '<path d="M33 37l14-24 7 12 5-8 13 20z" fill="#fff"/><circle cx="68" cy="10" r="4.500" fill="#fff"/>');
  teil('clothingGraphic', 'stripe', () => '<path d="M-30 14h170v9H-30z" fill="#fff"/><path d="M-30 27h170v4H-30z" fill="#fff" fill-opacity=".7"/>');

  /* ---- Nasen: neues Feld "nose". Mitte x=28, Unterkante y=16; die Augen liegen bei y=-10 ----
     Die Bibliothek setzt immer paths.nose.default ein. Für die Dauer eines Bildes wird die
     gewählte Nase dort eingehängt. Ohne Feld "nose" bleibt es bei der bisherigen Nase. */
  const standardNase = Avataaars.paths.nose.default, zeichneBild = Avataaars._createAvataaar;
  Avataaars._createAvataaar = function (o) {
    const n = o.nose;
    if (typeof n !== 'string' || n === 'default' || !Object.hasOwn(this.paths.nose, n)) return zeichneBild.call(this, o);
    this.paths.nose.default = this.paths.nose[n];
    try { return zeichneBild.call(this, o); } finally { this.paths.nose.default = standardNase; }
  };
  const nase = (name, zeichne) => teil('nose', name, zeichne);
  const schatten = (d) => `<path fill-rule="evenodd" clip-rule="evenodd" d="${d}" fill="#000" fill-opacity=".16"/>`;
  const linie = (d, breite = 3) => `<path d="${d}" stroke="#000" stroke-opacity=".17" stroke-width="${breite}" stroke-linecap="round" stroke-linejoin="round"/>`;
  nase('small', () => schatten('M21 10c0 3 3.100 5.500 7 5.500s7-2.500 7-5.500'));
  nase('wide', () => schatten('M11 7c0 5 7.600 9 17 9s17-4 17-9'));
  nase('pointed', () => schatten('M19 7c3 .5 6 8.500 9 8.500S34 7.500 37 7c-1.500 6-5 12-9 12s-7.500-6-9-12z'));
  nase('button', () => `<ellipse cx="28" cy="9" rx="9.500" ry="7.500" fill="#000" fill-opacity=".13"/><ellipse cx="25" cy="6.500" rx="3" ry="2" fill="#fff" fill-opacity=".3"/>`);
  nase('nostrils', () => `${standardNase()}<circle cx="22.500" cy="11.500" r="1.800" fill="#000" fill-opacity=".28"/><circle cx="33.500" cy="11.500" r="1.800" fill="#000" fill-opacity=".28"/>`);
  nase('snub', () => linie('M20 8c0 4.500 3.500 7.500 8 7.500s8-3 8-7.500', 3.500));
  nase('bridge', () => `${linie('M24 -3c-.5 4.500-1.500 8-3 11')}${standardNase()}`);
  nase('long', () => `${linie('M24 -5c-.5 6-2 11-4 15')}${schatten('M18 12c0 4 4.500 7 10 7s10-3 10-7')}`);
}
