/* Avatar-Konfigurator als eigenständiger Baustein.
 *
 * Einbau:
 *   const k = AvatarKonfigurator.mount(element, {
 *     value: {...},            // gespeicherte avatar_config, optional
 *     eingabe: inputElement,   // verstecktes Formularfeld, bekommt bei jeder Änderung das JSON
 *     onChange: (config) => {},
 *     onSave: (config, svg) => {},
 *     speichernText: 'Speichern',
 *     speicher: 'avatar-konfigurator',  // Schlüssel im Browser-Speicher, false = nichts merken
 *     oben: 0,                 // Pixel, die eine feste Kopfzeile der Seite verdeckt
 *   });
 *   k.get(), k.set(config), k.svg(280), k.png()
 *
 * Ereignisse am Element: "avatar:change" und "avatar:save", jeweils mit detail.config.
 * Aussehen: alle Klassen beginnen mit "ak-", alle Farben sind Variablen "--ak-…".
 */
const AvatarKonfigurator = (() => {
  const { gruppen, farben, start } = Katalog;
  const FELDER = Object.keys(start);
  const HAARE = Object.keys(gruppen.find((g) => g.id === 'haare').teile);
  const icon = (inhalt) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inhalt}</svg>`;
  const ICON = {
    schloss: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 7V5a4 4 0 018 0v2h.5A1.500 1.500 0 0114 8.500v5a1.500 1.500 0 01-1.500 1.500h-9A1.500 1.500 0 012 13.500v-5A1.500 1.500 0 013.500 7H4zm2 0h4V5a2 2 0 00-4 0v2z"/></svg>',
    wuerfel: icon('<rect x="1.800" y="1.800" width="12.400" height="12.400" rx="3.500"/><g fill="currentColor" stroke="none"><circle cx="5.300" cy="5.300" r="1.200"/><circle cx="8" cy="8" r="1.200"/><circle cx="10.700" cy="10.700" r="1.200"/></g>'),
    zurueck: icon('<path d="M6 3.500L2.500 7 6 10.500M2.500 7h7a4 4 0 010 8H8"/>'),
    vor: icon('<path d="M10 3.500L13.500 7 10 10.500M13.500 7h-7a4 4 0 000 8H8"/>'),
    haken: icon('<path d="M3.500 8.500l3 3 6-7"/>'),
    links: icon('<path d="M9.500 3.500L5 8l4.500 4.500"/>'),
    rechts: icon('<path d="M6.500 3.500L11 8l-4.500 4.500"/>'),
  };
  /* Zeichen der Kategorien, Schlüssel = id der Gruppe im Katalog */
  const zeichen = (inhalt) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inhalt}</svg>`;
  const KATEGORIE = {
    haare: zeichen('<path d="M5.500 13.500C3.500 7 7 3 12.500 3c5 0 7.500 4 6 10.500-.8-1.500-1.300-3-1.500-4.500-3.500.6-6.500-.2-8.500-2-.3 2.500-1.300 4.500-3 6.500z" fill="currentColor" fill-opacity=".22"/><path d="M6.500 13.500c.3 4.300 2.500 7.500 5.500 7.500s5.200-3.200 5.500-7.500"/>'),
    hut: zeichen('<path d="M4 15.500V13a7.500 7.500 0 0115 0v2.500z" fill="currentColor" fill-opacity=".22"/><path d="M4 15.500h15c1.800 0 3 .9 3 2.500H9.500c-2.500 0-4.500-.8-5.500-2.500zM11.500 5.500V4"/>'),
    bart: zeichen('<path d="M5 11V9.500a7 7 0 0114 0V11"/><path d="M5 11c1.300 1.800 2.700 2.300 4 1.800 1.200-.5 2-.8 3-.8s1.800.3 3 .8c1.300.5 2.700 0 4-1.800.3 6-2.300 10.500-7 10.500S4.700 17 5 11z" fill="currentColor" fill-opacity=".22"/><path d="M10 15.500c1.300.8 2.700.8 4 0"/>'),
    augen: zeichen('<path d="M2 12c2.500-4.300 5.800-6.500 10-6.500S19.500 7.700 22 12c-2.500 4.300-5.800 6.500-10 6.500S4.500 16.300 2 12z"/><circle cx="12" cy="12" r="3.200" fill="currentColor" fill-opacity=".22"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>'),
    brauen: zeichen('<path d="M2 11.500C3.800 8 6.500 6.800 10 8.300c-.1 1-.4 1.600-.9 2.100C6.500 9.600 4.200 10 2 11.500zM22 11.500c-1.800-3.500-4.500-4.700-8-3.200.1 1 .4 1.600.9 2.100 2.600-.8 4.900-.4 7.100 1.100z" fill="currentColor" fill-opacity=".22"/><path d="M4 16.500c1.300-1.300 3.200-1.300 4.500 0M15.500 16.500c1.300-1.300 3.200-1.300 4.500 0"/>'),
    mund: zeichen('<path d="M2.500 11C5 8.300 7.500 6.500 9.500 6.500c1 0 1.700.7 2.500.7s1.500-.7 2.500-.7c2 0 4.500 1.800 7 4.500-2.300 4.300-5.500 7-9.500 7s-7.200-2.700-9.500-7z" fill="currentColor" fill-opacity=".22"/><path d="M2.500 11c3.200.9 6.300 1.200 9.500 1.200s6.300-.3 9.500-1.200"/>'),
    brille: zeichen('<circle cx="6.700" cy="13.500" r="4.200" fill="currentColor" fill-opacity=".22"/><circle cx="17.300" cy="13.500" r="4.200" fill="currentColor" fill-opacity=".22"/><path d="M10.900 13c.6-.7 1.600-.7 2.200 0M2.500 13L4 7.500M21.500 13L20 7.500"/>'),
    kleidung: zeichen('<path d="M8.500 3.500L2.500 6.500l1.700 5 2.800-.8V20.500h10v-9.800l2.800.8 1.700-5-6-3c-.5 1.900-1.700 2.900-3.500 2.900S9 5.400 8.500 3.500z" fill="currentColor" fill-opacity=".22"/>'),
    haut: zeichen('<path d="M10 3.500c0 4-1 6.800-3 9.300-1.600 2-.7 4.700 1.700 4.700.8 0 1.300.2 1.800.8.9 1 2.100 1 3 0 .5-.6 1-.8 1.800-.8 2.400 0 3.300-2.700 1.700-4.700-2-2.500-3-5.300-3-9.300" fill="currentColor" fill-opacity=".22"/><path d="M9.700 15h.01M14.300 15h.01" stroke-width="2.200"/>'),
    grund: zeichen('<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity=".22"/><circle cx="12" cy="10" r="3"/><path d="M6.300 18.900c.8-2.900 2.900-4.400 5.700-4.400s4.900 1.500 5.700 4.400"/>'),
  };
  const farbwert = (art, k) => (art === 'hintergrund' ? k : Avataaars.colors[art][k]);
  const istHell = (hex) => { const n = parseInt(hex.slice(1, 7), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) > 150; };
  const gruppeVon = (id) => gruppen.find((g) => g.id === id);
  let zaehler = 0;

  /* Alte oder unvollständige avatar_config so ergänzen, dass genau dasselbe Gesicht entsteht:
     fehlende und unbekannte Werte werden zu dem Teil, das die Bibliothek dafür zeichnet. */
  function lesen(roh) {
    const q = roh && typeof roh === 'object' ? roh : {};
    const name = (liste, wert) => {
      if (typeof wert === 'string' && Object.hasOwn(liste, wert)) return wert;
      return 'default' in liste ? 'default' : Object.keys(liste)[0];
    };
    const p = Avataaars.paths, c = Avataaars.colors, n = {};
    n.style = 'circle'; /* der Hintergrund ist immer der Kreis */
    if (typeof q.background === 'string' && /^#[0-9a-f]{3,8}$/i.test(q.background)) n.background = q.background.toLowerCase();
    n.top = typeof q.top === 'string' && Object.hasOwn(p.top, q.top) ? q.top : 'shortWaved';
    for (const f of ['eyes', 'eyebrows', 'mouth', 'nose', 'facialHair', 'accessories', 'clothing', 'clothingGraphic']) n[f] = name(p[f], q[f]);
    n.skin = name(c.skin, q.skin);
    for (const f of ['hairColor', 'facialHairColor']) n[f] = name(c.hair, q[f]);
    for (const f of ['hatColor', 'accessoriesColor', 'clothingColor']) n[f] = name(c.palette, q[f]);
    return n;
  }

  const zeichnen = (c, bild) => {
    const svg = Avataaars.create({ ...c, ...(bild ? { style: 'transparent' } : {}) });
    return (bild ? svg.replace('viewBox="0 0 280 280"', `viewBox="${bild}"`) : svg).replace('<svg', '<svg aria-hidden="true"');
  };

  function mount(wurzel, opt = {}) {
    const o = { speicher: 'avatar-konfigurator', speichernText: 'Speichern', oben: 0, ...opt };
    const nr = ++zaehler, id = (n) => `ak${nr}-${n}`;
    wurzel.classList.add('ak-huelle');
    wurzel.style.setProperty('--ak-oben', o.oben + 'px');
    wurzel.innerHTML = `<div class="ak">
      <div class="ak-links"><div class="ak-kleber">
        <section class="ak-buehne" aria-label="Vorschau">
          <div class="ak-bild" data-ak="vorschau" role="img" aria-label="Dein Avatar"></div>
          <div class="ak-reihe">
            <button type="button" class="ak-knopf ak-haupt" data-ak="zufall">${ICON.wuerfel}Zufall</button>
            <button type="button" class="ak-knopf" data-ak="zurueck">${ICON.zurueck}Rückgängig</button>
            <button type="button" class="ak-knopf" data-ak="vor">${ICON.vor}Wiederholen</button>
          </div>
          <p class="ak-hinweis" data-ak="festinfo"></p>
        </section>
        <section class="ak-ablage" aria-label="Speichern und Export">
          <div class="ak-klein" data-ak="klein"></div>
          <button type="button" class="ak-knopf ak-haupt ak-gross" data-ak="speichern">${ICON.haken}<span></span></button>
          <div class="ak-reihe">
            <button type="button" class="ak-knopf ak-leise" data-ak="merken">Variante merken</button>
            <button type="button" class="ak-knopf ak-leise" data-ak="export">Exportieren</button>
            <button type="button" class="ak-knopf ak-leise" data-ak="laden">JSON laden</button>
            <button type="button" class="ak-knopf ak-leise" data-ak="reset">Zurücksetzen</button>
          </div>
          <div class="ak-gemerkt" data-ak="gemerkt"></div>
        </section>
      </div></div>
      <section class="ak-wahl" aria-label="Merkmale">
        <div class="ak-reiter" role="tablist" aria-label="Merkmal" data-ak="reiter"></div>
        <div class="ak-feld" role="tabpanel" tabindex="-1" id="${id('feld')}" data-ak="feld"></div>
        <div class="ak-schritt">
          <button type="button" class="ak-knopf ak-leise" data-ak="davor"></button>
          <span data-ak="stand"></span>
          <button type="button" class="ak-knopf" data-ak="danach"></button>
        </div>
      </section>
      <p class="ak-meldung" role="status" aria-live="polite" data-ak="meldung"></p>
      <dialog class="ak-dialog" data-ak="dlgExport" aria-labelledby="${id('tExport')}">
        <h2 id="${id('tExport')}">Exportieren</h2>
        <div class="ak-reihe">
          <button type="button" class="ak-knopf ak-haupt" data-export="svg">SVG</button>
          <button type="button" class="ak-knopf ak-haupt" data-export="png">PNG, 1024 Pixel</button>
          <button type="button" class="ak-knopf ak-haupt" data-export="json">JSON</button>
        </div>
        <label for="${id('jsonAus')}">Einstellung als <code>avatar_config</code></label>
        <textarea id="${id('jsonAus')}" data-ak="jsonAus" readonly rows="8"></textarea>
        <div class="ak-reihe">
          <button type="button" class="ak-knopf" data-ak="kopieren">JSON kopieren</button>
          <button type="button" class="ak-knopf" data-zu>Schließen</button>
        </div>
      </dialog>
      <dialog class="ak-dialog" data-ak="dlgLaden" aria-labelledby="${id('tLaden')}">
        <h2 id="${id('tLaden')}">JSON laden</h2>
        <label for="${id('jsonEin')}">Gespeicherte <code>avatar_config</code> einfügen</label>
        <textarea id="${id('jsonEin')}" data-ak="jsonEin" rows="8" spellcheck="false"></textarea>
        <p class="ak-fehler" role="alert" data-ak="ladeFehler"></p>
        <div class="ak-reihe">
          <button type="button" class="ak-knopf ak-haupt" data-ak="uebernehmen">Übernehmen</button>
          <button type="button" class="ak-knopf" data-zu>Abbrechen</button>
        </div>
      </dialog>
    </div>`;
    const ak = wurzel.firstElementChild, $ = (n) => ak.querySelector(`[data-ak="${n}"]`);
    $('speichern').lastElementChild.textContent = o.speichernText;

    /* ---- Zustand ---- */
    let cfg = { ...start }, tab = gruppen[0].id, fest = new Set(), gemerkt = [];
    let undo = [], redo = [], letzte = { feld: '', zeit: 0 }, gitterStand = '', frisur = start.top;
    try {
      const s = (o.speicher && JSON.parse(localStorage.getItem(o.speicher))) || {};
      if (s.cfg) cfg = lesen(s.cfg);
      if (Array.isArray(s.saved)) gemerkt = s.saved.map(lesen);
      if (Array.isArray(s.fest)) fest = new Set(s.fest.filter((f) => FELDER.includes(f)));
    } catch { /* ohne Speicher weiter */ }
    try {
      if (o.value) cfg = lesen(typeof o.value === 'string' ? JSON.parse(o.value) : o.value);
      else if (o.eingabe?.value) cfg = lesen(JSON.parse(o.eingabe.value));
    } catch { /* unlesbarer Wert: beim Startgesicht bleiben */ }
    const merken = () => {
      if (!o.speicher) return false;
      try { localStorage.setItem(o.speicher, JSON.stringify({ cfg, saved: gemerkt, fest: [...fest] })); return true; } catch { return false; }
    };
    const melde = (art, extra) => wurzel.dispatchEvent(new CustomEvent('avatar:' + art, { bubbles: true, detail: { config: { ...cfg }, ...extra } }));

    function setzen(neu, feld = '') {
      if (FELDER.every((f) => neu[f] === cfg[f])) return;
      const jetzt = Date.now();
      /* schnelles Blättern mit den Pfeiltasten zählt als ein Schritt */
      if (!(feld && feld === letzte.feld && jetzt - letzte.zeit < 700)) undo.push(cfg);
      letzte = { feld, zeit: jetzt };
      redo = []; cfg = neu; zeigen(true);
    }
    function schritt(von, nach) {
      if (!von.length) return;
      nach.push(cfg); cfg = von.pop(); letzte = { feld: '', zeit: 0 }; zeigen(true);
    }

    /* ---- Anzeige ---- */
    function zeigen(plopp, still) {
      if (HAARE.includes(cfg.top)) frisur = cfg.top;
      const v = $('vorschau');
      v.innerHTML = zeichnen(cfg);
      if (plopp) { v.classList.remove('ak-plopp'); void v.offsetWidth; v.classList.add('ak-plopp'); }
      $('zurueck').disabled = !undo.length; $('vor').disabled = !redo.length;
      $('klein').innerHTML = [56, 40, 28].map((g) => `<i style="width:${g}px;height:${g}px">${zeichnen(cfg)}</i>`).join('') + '<span>So sieht dein Avatar in klein aus</span>';
      zeigeReiter(); zeigeFeld(); merken();
      if (o.eingabe) o.eingabe.value = JSON.stringify(cfg);
      if (!still) { o.onChange?.({ ...cfg }); melde('change'); }
    }
    const festName = (f) => {
      for (const g of gruppen) {
        if (g.farbe?.[0] === f) return g.id === 'hut' ? 'Hutfarbe' : g.id === 'grund' ? 'Hintergrundfarbe' : g.farbe[2];
        if (g.feld === f) return f === 'top' ? 'Haare und Kopfbedeckung' : g.id === 'haut' ? 'Nase' : g.name;
        if (g.dazu?.feld === f) return g.dazu.name;
      }
      return f;
    };
    function zeigeReiter() {
      $('festinfo').textContent = fest.size ? `Bleibt beim Zufall: ${[...fest].map(festName).join(', ')}` : 'Tipp: „Festhalten“ schützt ein Merkmal vor dem Zufall.';
      for (const b of $('reiter').children) {
        const g = gruppeVon(b.dataset.tab), zu = (g.feld && fest.has(g.feld)) || fest.has(g.farbe?.[0]);
        b.innerHTML = `<span class="ak-zeichen">${KATEGORIE[g.id] || ''}</span><span>${g.name}</span>${zu ? `<span class="ak-zu">${ICON.schloss}</span>` : ''}`;
        b.setAttribute('aria-label', g.name + (zu ? ', festgehalten' : ''));
        b.setAttribute('aria-selected', g.id === tab); b.tabIndex = g.id === tab ? 0 : -1;
      }
      const i = gruppen.findIndex((g) => g.id === tab), vor = gruppen[i - 1], nach = gruppen[i + 1];
      $('davor').innerHTML = vor ? `${ICON.links}${vor.name}` : ''; $('davor').hidden = !vor;
      $('danach').innerHTML = nach ? `Weiter: ${nach.name}${ICON.rechts}` : ''; $('danach').hidden = !nach;
      $('stand').textContent = `${i + 1} von ${gruppen.length}`;
    }
    const festKnopf = (f, was) => `<button type="button" class="ak-fest" data-fest="${f}" aria-pressed="${fest.has(f)}" aria-label="${was} festhalten">${ICON.schloss}Festhalten</button>`;
    const kachel = (g, k, n, extra = '') => `<button type="button" class="ak-teil" role="radio" data-wert="${k}"${extra}><span class="ak-bildchen">${zeichnen({ ...cfg, [g.feld]: k }, g.bild)}${Katalog.neu.includes(k) ? '<span class="ak-neu">Neu</span>' : ''}</span>${n}</button>`;
    const gitter = (g) => `<div class="ak-gitter" role="radiogroup" aria-label="${g.name}" data-feld="${g.feld}">${g.id === 'hut' ? kachel(g, frisur, 'Keine', ' data-keine') : ''}${Object.entries(g.teile).map(([k, n]) => kachel(g, k, n)).join('')}</div>`;

    function zeigeFeld() {
      const g = gruppeVon(tab), dazu = g.dazu?.wenn.includes(cfg[g.feld]) ? g.dazu : null;
      const mitHut = g.id === 'haare' && !HAARE.includes(cfg.top);
      const stand = JSON.stringify([tab, !!dazu, mitHut, g.id === 'hut' && frisur, FELDER.filter((f) => f !== g.feld && f !== dazu?.feld).map((f) => cfg[f]), dazu && cfg[dazu.feld], dazu && cfg[g.feld]]);
      const el = $('feld');
      el.setAttribute('aria-labelledby', id('tab-' + tab));
      if (stand !== gitterStand) {
        gitterStand = stand;
        const a = document.activeElement, war = el.contains(a) && { feld: a.closest('[data-feld]')?.dataset.feld, wert: a.dataset.wert };
        let h = '';
        if (g.farbe) {
          const [f, art, titel] = g.farbe;
          h += `<div class="ak-kopf"><h3>${titel}<small data-name="${f}"></small></h3>${festKnopf(f, titel)}</div>
            <div class="ak-farben" role="radiogroup" aria-label="${titel}" data-feld="${f}">${Object.entries(farben[art]).map(([k, n]) => `<button type="button" role="radio" data-wert="${k}" aria-label="${n}" class="${istHell(farbwert(art, k)) ? 'ak-hell' : ''}" style="--f:${farbwert(art, k)}">${ICON.haken}</button>`).join('')}</div>`;
        }
        if (g.feld) {
          const titel = g.id === 'haut' ? 'Nase' : g.name;
          h += `<div class="ak-kopf"><h3>${titel}<small data-name="${g.feld}"></small></h3>${festKnopf(g.feld, titel)}</div>`;
          if (mitHut) h += '<p class="ak-notiz">Gerade trägst du eine Kopfbedeckung. Wählst du eine Frisur, ersetzt sie die Kopfbedeckung.</p>';
          h += gitter(g);
        }
        if (dazu) h += `<div class="ak-kopf"><h3>${dazu.name}<small data-name="${dazu.feld}"></small></h3></div>${gitter(dazu)}`;
        if (g.geplant.length) h += `<p class="ak-geplant-titel">Geplant, noch nicht gezeichnet</p><ul class="ak-geplant">${g.geplant.map((n) => `<li>${n}</li>`).join('')}</ul>`;
        el.innerHTML = h;
        if (war?.wert) el.querySelector(`[data-feld="${war.feld}"] [data-wert="${war.wert}"]`)?.focus({ preventScroll: true });
      }
      for (const r of el.querySelectorAll('[role=radiogroup]')) {
        const alle = [...r.children], an = alle.find((b) => b.dataset.wert === cfg[r.dataset.feld]);
        alle.forEach((b, i) => { b.setAttribute('aria-checked', b === an); b.tabIndex = b === an || (!an && i === 0) ? 0 : -1; });
        const s = el.querySelector(`[data-name="${r.dataset.feld}"]`);
        if (s) s.textContent = an ? (an.getAttribute('aria-label') || an.lastChild.textContent.trim()) : '';
      }
      for (const b of el.querySelectorAll('[data-fest]')) b.setAttribute('aria-pressed', fest.has(b.dataset.fest));
    }
    function zeigeGemerkt() {
      $('gemerkt').innerHTML = gemerkt.map((c, i) => `<div><button type="button" data-lade="${i}" aria-label="Gemerkte Variante ${i + 1} laden">${zeichnen(c)}</button><button type="button" data-weg="${i}" aria-label="Gemerkte Variante ${i + 1} entfernen">Entfernen</button></div>`).join('');
    }
    let uhr;
    const melden = (t) => { $('meldung').textContent = t; clearTimeout(uhr); uhr = setTimeout(() => { $('meldung').textContent = ''; }, 2600); };

    /* ---- Bedienung ---- */
    $('reiter').innerHTML = gruppen.map((g) => `<button type="button" role="tab" id="${id('tab-' + g.id)}" data-tab="${g.id}" aria-controls="${id('feld')}"></button>`).join('');
    const buehne = ak.querySelector('.ak-buehne');
    const buehnenMass = new ResizeObserver(() => ak.style.setProperty('--ak-bh', buehne.offsetHeight + 'px'));
    buehnenMass.observe(buehne);
    const schmal = () => getComputedStyle(buehne).position === 'sticky';
    const zuTab = (name, nachOben) => {
      tab = name; zeigeReiter(); zeigeFeld();
      const b = ak.querySelector(`[data-tab="${name}"]`), leiste = $('reiter');
      if (leiste.scrollWidth > leiste.clientWidth) leiste.scrollTo({ left: b.offsetLeft - (leiste.clientWidth - b.offsetWidth) / 2 });
      /* nach dem Wechsel wieder oben in der Kategorie anfangen */
      const oben = $('feld').getBoundingClientRect().top, grenze = o.oben + (schmal() ? buehne.offsetHeight + leiste.offsetHeight : 0);
      if (oben < grenze || nachOben) scrollBy({ top: oben - grenze - (schmal() ? 0 : leiste.offsetHeight + 40) });
      return b;
    };
    $('reiter').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) zuTab(b.dataset.tab); });
    const nachbar = (d) => gruppen[gruppen.findIndex((g) => g.id === tab) + d];
    $('davor').onclick = () => { const g = nachbar(-1); if (g) zuTab(g.id, true); };
    $('danach').onclick = () => { const g = nachbar(1); if (g) zuTab(g.id, true); };

    const waehlen = (b) => { const f = b.closest('[data-feld]').dataset.feld; setzen({ ...cfg, [f]: b.dataset.wert }, f); };
    $('feld').addEventListener('click', (e) => {
      const w = e.target.closest('[data-wert]'), f = e.target.closest('[data-fest]')?.dataset.fest;
      if (w) { letzte.feld = ''; waehlen(w); }
      if (f) { fest.has(f) ? fest.delete(f) : fest.add(f); zeigeReiter(); zeigeFeld(); merken(); }
    });

    ak.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.target.closest('textarea,input')) { e.preventDefault(); e.shiftKey ? schritt(redo, undo) : schritt(undo, redo); return; }
      const b = e.target.closest('[role=tab],[role=radio]');
      if (!b || e.metaKey || e.ctrlKey || e.altKey) return;
      const alle = [...b.parentElement.children], i = alle.indexOf(b), oben = alle[0].offsetTop;
      const spalten = Math.max(1, alle.filter((x) => x.offsetTop === oben).length);
      const ziel = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + spalten, ArrowUp: i - spalten, Home: 0, End: alle.length - 1 }[e.key];
      if (ziel === undefined) return;
      e.preventDefault();
      const z = e.key === 'ArrowDown' || e.key === 'ArrowUp' ? alle[ziel] : alle[(ziel + alle.length) % alle.length];
      if (!z) return;
      if (z.dataset.tab) zuTab(z.dataset.tab).focus();
      else { const f = b.closest('[data-feld]').dataset.feld, w = z.dataset.wert; z.focus(); waehlen(z); $('feld').querySelector(`[data-feld="${f}"] [data-wert="${w}"]`)?.focus(); }
    });

    const eins = (a) => a[Math.floor(Math.random() * a.length)];
    $('zufall').onclick = () => {
      const n = { ...cfg }, haar = eins(Object.keys(farben.hair)), los = {};
      for (const g of gruppen) {
        if (g.feld && g.feld !== 'top') los[g.feld] = eins(Katalog.zufall[g.feld] || Object.keys(g.teile));
        if (g.farbe) los[g.farbe[0]] = eins(Object.keys(farben[g.farbe[1]]));
        if (g.dazu) los[g.dazu.feld] = eins(Object.keys(g.dazu.teile));
      }
      los.top = eins(Object.keys(gruppeVon(Math.random() < .85 ? 'haare' : 'hut').teile));
      if (Math.random() < .55) los.facialHair = 'none';
      if (Math.random() < .6) los.accessories = 'none';
      los.hairColor = haar;
      /* Bart passt zur Haarfarbe, auch zur festgehaltenen */
      los.facialHairColor = fest.has('hairColor') ? cfg.hairColor : haar;
      for (const f in los) if (!fest.has(f)) n[f] = los[f];
      setzen(n);
    };
    $('zurueck').onclick = () => schritt(undo, redo);
    $('vor').onclick = () => schritt(redo, undo);
    $('reset').onclick = () => { setzen({ ...start }); melden('Auf den Anfang zurückgesetzt'); };
    $('merken').onclick = () => {
      if (gemerkt.some((s) => FELDER.every((f) => s[f] === cfg[f]))) return melden('Schon gemerkt');
      gemerkt = [{ ...cfg }, ...gemerkt].slice(0, 8); zeigeGemerkt(); merken();
      melden('Variante gemerkt');
    };
    $('gemerkt').onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.lade) setzen({ ...gemerkt[b.dataset.lade] });
      if (b.dataset.weg) { gemerkt.splice(b.dataset.weg, 1); zeigeGemerkt(); merken(); $('merken').focus(); }
    };

    /* ---- Speichern, Export und Laden ---- */
    const json = () => JSON.stringify(cfg, null, 2);
    const svgText = (g = 280) => Avataaars.create({ ...cfg, width: g, height: g }).trim();
    const png = (g = 1024) => new Promise((ok, nein) => {
      const bild = new Image();
      bild.onload = () => { const c = document.createElement('canvas'); c.width = c.height = g; c.getContext('2d').drawImage(bild, 0, 0, g, g); c.toBlob((b) => (b ? ok(b) : nein(new Error('PNG'))), 'image/png'); };
      bild.onerror = nein; bild.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText(g));
    });
    $('speichern').onclick = () => {
      o.onSave?.({ ...cfg }, svgText());
      melde('save', { svg: svgText() });
      melden(o.onSave || o.eingabe ? 'Gespeichert' : 'Avatar übernommen');
    };
    let ablage = null;
    window.claude?.use?.('downloads').then((d) => { ablage = d; }).catch(() => {});
    async function sichern(art) {
      try {
        const data = art === 'png' ? await png() : new Blob([art === 'svg' ? svgText() : json()], { type: art === 'svg' ? 'image/svg+xml' : 'application/json' });
        const filename = 'avatar.' + art;
        if (window.claude) {
          if (!ablage) return melden('Herunterladen geht in dieser Ansicht nicht');
          await ablage.save({ filename, data });
        } else {
          const a = document.createElement('a'), url = URL.createObjectURL(data);
          a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
        }
        melden(filename + ' erstellt');
      } catch { melden('Nicht heruntergeladen'); }
    }
    $('export').onclick = () => { $('jsonAus').value = json(); $('dlgExport').showModal(); };
    $('laden').onclick = () => { $('ladeFehler').textContent = ''; $('dlgLaden').showModal(); };
    for (const d of ak.querySelectorAll('dialog')) d.addEventListener('click', (e) => {
      if (e.target === d || e.target.closest('[data-zu]')) d.close();
      const x = e.target.closest('[data-export]'); if (x) { d.close(); sichern(x.dataset.export); }
    });
    $('kopieren').onclick = async () => {
      try { await navigator.clipboard.writeText(json()); $('dlgExport').close(); melden('JSON kopiert'); } catch { $('jsonAus').select(); }
    };
    $('uebernehmen').onclick = () => {
      try {
        let w = JSON.parse($('jsonEin').value); if (typeof w === 'string') w = JSON.parse(w);
        if (!w || typeof w !== 'object' || Array.isArray(w)) throw 0;
        $('dlgLaden').close(); setzen(lesen(w)); melden('Avatar geladen');
      } catch { $('ladeFehler').textContent = 'Das ist kein gültiges JSON-Objekt.'; }
    };

    zeigeGemerkt(); zeigen(false, true);
    return { get: () => ({ ...cfg }), set: (c) => setzen(lesen(c)), svg: svgText, png, element: ak };
  }

  return { mount, lesen };
})();
