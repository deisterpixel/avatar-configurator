/* Deutsche Namen, Gruppen und geplante Teile. Die Schlüssel sind die Werte aus avatar_config. */
const Katalog = {
  neu: ['quiff', 'spaceBuns', 'bald', 'circleBeard', 'goatee', 'stubble',
    'cap', 'capTrucker', 'capBackwards', 'beanie', 'hardHat', 'beardLong', 'beardPointed', 'beardBraid', 'horseshoe', 'muttonChops', 'musketeer',
    'irisBlue', 'irisGreen', 'irisBrown', 'lashes', 'happyLashes', 'almond', 'sparkle', 'tired',
    'rectangle', 'square', 'oval', 'panto', 'hexagon', 'catEye', 'aviator', 'halfRim', 'safety',
    'polo', 'shirtAndTie', 'turtleneck', 'stripedShirt', 'zipHoodie', 'workJacket', 'hiVisVest',
    'softSmile', 'smirk', 'grin', 'laugh', 'teethSmile', 'gapTooth', 'dimples', 'rosy', 'rosyLaugh', 'undercutMessy', 'receding', 'retroTinted', 'plaidShirt', 'graphicSweater', 'star', 'bolt', 'heart', 'smiley', 'mountains', 'stripe', 'small', 'wide', 'button', 'snub', 'pointed', 'nostrils', 'bridge', 'long'],

  /* nicht mehr wählbar; die Bibliothek zeichnet sie weiter, damit alte Gesichter gleich bleiben */
  entfernt: { eyes: ['hearts', 'cry', 'xDizzy'], mouth: ['screamOpen', 'vomit', 'sad', 'grimace', 'disbelief', 'concerned', 'tongue'], style: ['transparent'] },

  farben: {
    hair: { black: 'Schwarz', brownDark: 'Dunkelbraun', brown: 'Braun', auburn: 'Kastanie', red: 'Rot', blonde: 'Dunkelblond', blondeGolden: 'Goldblond', platinum: 'Platin', silverGray: 'Silbergrau', pastelPink: 'Rosa' },
    skin: { porcelain: 'Porzellan', pale: 'Sehr hell', rose: 'Rosig', light: 'Hell', olive: 'Oliv', brown: 'Mittel', caramel: 'Karamell', darkBrown: 'Dunkel', bronze: 'Bronze', black: 'Sehr dunkel', espresso: 'Espresso', tanned: 'Orange', yellow: 'Gelb' },
    palette: { black: 'Schwarz', heather: 'Schiefer', gray02: 'Grau', gray01: 'Hellgrau', white: 'Weiß', blue03: 'Dunkelblau', blue02: 'Blau', blue01: 'Hellblau', pastelBlue: 'Zartblau', pastelGreen: 'Zartgrün', pastelYellow: 'Zartgelb', pastelOrange: 'Zartorange', pastelRed: 'Zartrosa', pink: 'Pink', red: 'Rot', pastelPurple: 'Zartlila', lilac: 'Flieder', purple: 'Lila', purpleDark: 'Dunkellila', plum: 'Pflaume' },
    hintergrund: { '#cbbcff': 'Flieder', '#8f7bf0': 'Violett', '#ffc9f3': 'Rosa', '#ffd9a8': 'Pfirsich', '#ffb454': 'Morgengelb', '#a8ecde': 'Mint', '#65c9ff': 'Himmelblau', '#c7ceff': 'Nebelblau', '#e8e2f3': 'Hellgrau', '#2b1f4d': 'Nachtviolett' },
  },

  /* feld = Schlüssel in avatar_config, bild = Ausschnitt der kleinen Bilder (viewBox) */
  gruppen: [
    { id: 'haare', name: 'Haare', feld: 'top', bild: '14 -6 252 252', farbe: ['hairColor', 'hair', 'Haarfarbe'],
      teile: { shortFlat: 'Kurz, glatt', shortRound: 'Kurz, rund', shortWaved: 'Kurz, gewellt', shortCurly: 'Kurz, lockig', theCaesar: 'Raspelkurz', theCaesarAndSidePart: 'Raspelkurz, Scheitel', sides: 'Haarkranz', quiff: 'Tolle', undercutMessy: 'Seiten kurz, oben wuschelig', receding: 'Geheimratsecken', bald: 'Glatze', frizzle: 'Locken oben', shaggy: 'Zottelig', shaggyMullet: 'Vokuhila', dreads01: 'Kurze Dreads', dreads02: 'Abstehende Dreads', spaceBuns: 'Zwei Dutts', bun: 'Dutt', bob: 'Bob', miaWallace: 'Bob mit Pony', longButNotTooLong: 'Schulterlang', straight01: 'Lang, glatt', straight02: 'Lang, Scheitel', straightAndStrand: 'Lang mit Strähne', curvy: 'Lang, geschwungen', curly: 'Lang, lockig', bigHair: 'Voluminös', shavedSides: 'Seiten rasiert', dreads: 'Lange Dreads', frida: 'Blumenkranz', fro: 'Afro', froAndBand: 'Afro mit Band' },
      geplant: ['Pferdeschwanz', 'Flechtzopf', 'Pixie', 'Cornrows', 'Undercut, glatt gekämmt'] },
    { id: 'hut', name: 'Kopfbedeckung', feld: 'top', bild: '14 -6 252 252', farbe: ['hatColor', 'palette', 'Farbe'],
      teile: { cap: 'Cappy', capTrucker: 'Trucker-Cappy', capBackwards: 'Cappy verkehrt', beanie: 'Beanie', hardHat: 'Schutzhelm', hat: 'Hut', winterHat01: 'Fellmütze', winterHat02: 'Strickmütze', winterHat03: 'Bommelmütze', winterHat04: 'Katzenmütze', hijab: 'Hidschab', turban: 'Turban', eyepatch: 'Augenklappe' },
      geplant: ['Kopfhörer', 'Schiebermütze', 'Stirnband'] },
    { id: 'bart', name: 'Bart', feld: 'facialHair', bild: '66 78 148 148', farbe: ['facialHairColor', 'hair', 'Bartfarbe'],
      teile: { none: 'Kein Bart', stubble: 'Dreitagebart', beardLight: 'Kurzer Vollbart', beardMedium: 'Vollbart', beardMagestic: 'Dichter Vollbart', beardLong: 'Langer Vollbart', beardPointed: 'Langer Spitzbart', beardBraid: 'Wikingerbart', circleBeard: 'Rundbart', goatee: 'Ziegenbart', moustacheMagnum: 'Schnauzer', moustaceFancy: 'Zwirbelbart', musketeer: 'Musketierbart', horseshoe: 'Hufeisenbart', muttonChops: 'Koteletten' },
      geplant: ['Kinnstreifen', 'Gegabelter Bart'] },
    { id: 'augen', name: 'Augen', feld: 'eyes', bild: '80 50 120 120',
      teile: { default: 'Neutral', happy: 'Lachend', irisBlue: 'Blau', irisGreen: 'Grün', irisBrown: 'Braun', almond: 'Mandelform', sparkle: 'Strahlend', lashes: 'Mit Wimpern', happyLashes: 'Lachend, Wimpern', tired: 'Müde', wink: 'Zwinkern', winkWacky: 'Schräg zwinkern', side: 'Seitenblick', squint: 'Zugekniffen', surprised: 'Überrascht', eyeRoll: 'Augenrollen', closed: 'Geschlossen' },
      geplant: ['Augenfarbe frei wählbar'] },
    { id: 'brauen', name: 'Brauen', feld: 'eyebrows', bild: '80 50 120 120',
      teile: { default: 'Neutral', defaultNatural: 'Neutral, voll', flatNatural: 'Gerade, voll', raisedExcited: 'Erhoben', raisedExcitedNatural: 'Erhoben, voll', upDown: 'Skeptisch', upDownNatural: 'Skeptisch, voll', angry: 'Streng', angryNatural: 'Streng, voll', frownNatural: 'Gerunzelt', sadConcerned: 'Besorgt', sadConcernedNatural: 'Besorgt, voll', unibrowNatural: 'Zusammengewachsen' },
      geplant: ['Buschig', 'Schmal', 'In Haarfarbe'] },
    { id: 'mund', name: 'Mund', feld: 'mouth', bild: '80 92 120 120',
      teile: { smile: 'Lachen', laugh: 'Herzhaft lachen', grin: 'Breites Grinsen', rosyLaugh: 'Lachen, rote Wangen', gapTooth: 'Zahnlücke', default: 'Lächeln', teethSmile: 'Lächeln mit Zähnen', dimples: 'Grübchen', softSmile: 'Sanftes Lächeln', rosy: 'Sanft, rote Wangen', smirk: 'Schiefes Lächeln', twinkle: 'Schmunzeln', serious: 'Ernst', eating: 'Kauen' },
      geplant: ['Pfeifen', 'Kussmund'] },
    { id: 'brille', name: 'Brille', feld: 'accessories', bild: '72 46 136 136', farbe: ['accessoriesColor', 'palette', 'Gestellfarbe'],
      teile: { none: 'Keine', prescription01: 'Lesebrille', prescription02: 'Kräftiges Gestell', rectangle: 'Rechteckig', square: 'Eckig, groß', oval: 'Oval', round: 'Rund', panto: 'Panto', hexagon: 'Sechseckig', halfRim: 'Halbrand', catEye: 'Katzenauge', aviator: 'Pilotenform', retroTinted: 'Pornobrille', safety: 'Schutzbrille', wayfarers: 'Wayfarer', sunglasses: 'Sonnenbrille', kurt: 'Kurt' },
      geplant: ['Randlos'] },
    { id: 'kleidung', name: 'Kleidung', feld: 'clothing', bild: '40 84 200 200', farbe: ['clothingColor', 'palette', 'Kleiderfarbe'],
      teile: { shirtCrewNeck: 'T-Shirt', shirtVNeck: 'V-Ausschnitt', shirtScoopNeck: 'Weiter Ausschnitt', graphicShirt: 'Shirt mit Aufdruck', graphicSweater: 'Pullover mit Aufdruck', plaidShirt: 'Karohemd', stripedShirt: 'Gestreift', polo: 'Poloshirt', shirtAndTie: 'Hemd mit Krawatte', turtleneck: 'Rollkragen', hoodie: 'Kapuzenpulli', zipHoodie: 'Kapuzenjacke', workJacket: 'Arbeitsjacke', hiVisVest: 'Warnweste', collarAndSweater: 'Pulli mit Kragen', overall: 'Latzhose', blazerAndShirt: 'Sakko mit Shirt', blazerAndSweater: 'Sakko mit Pulli' },
      geplant: ['Strickjacke', 'Eigener Text als Aufdruck'],
      dazu: { wenn: ['graphicShirt', 'graphicSweater'], name: 'Aufdruck', feld: 'clothingGraphic', bild: '78 200 124 80',
        teile: { star: 'Stern', bolt: 'Blitz', heart: 'Herz', smiley: 'Smiley', mountains: 'Berge', stripe: 'Brustringel', pizza: 'Pizza', bear: 'Bär', bat: 'Fledermaus', deer: 'Hirsch', diamond: 'Diamant', hola: 'Hola', resist: 'Resist', dumbia: 'Dumbia', skrull: 'Totenkopf', skrullOutline: 'Totenkopf, Linie' } } },
    { id: 'haut', name: 'Haut und Nase', feld: 'nose', bild: '80 72 120 120', farbe: ['skin', 'skin', 'Hautton'],
      teile: { default: 'Rundlich', small: 'Klein', wide: 'Breit', button: 'Knubbelnase', snub: 'Stupsnase', pointed: 'Spitz', nostrils: 'Mit Nasenlöchern', bridge: 'Mit Nasenrücken', long: 'Lang' },
      geplant: ['Sommersprossen', 'Kantiges Kinn', 'Hakennase'] },
    { id: 'grund', name: 'Hintergrund', farbe: ['background', 'hintergrund', 'Farbe'], geplant: [] },
  ],

  /* Zufall wählt bei Mimik nur Alltagstaugliches */
  zufall: {
    eyes: ['irisBlue', 'irisGreen', 'irisBrown', 'almond', 'sparkle', 'lashes', 'happyLashes', 'default', 'happy', 'wink', 'side', 'squint', 'surprised'],
    mouth: ['smile', 'laugh', 'grin', 'rosyLaugh', 'gapTooth', 'default', 'teethSmile', 'dimples', 'softSmile', 'rosy', 'smirk', 'twinkle'],
    eyebrows: ['default', 'defaultNatural', 'flatNatural', 'raisedExcited', 'raisedExcitedNatural', 'upDown', 'upDownNatural'],
  },

  start: { style: 'circle', background: '#cbbcff', top: 'quiff', hairColor: 'brownDark', hatColor: 'blue03', skin: 'light', eyes: 'happy', eyebrows: 'defaultNatural', mouth: 'smile', nose: 'default', facialHair: 'stubble', facialHairColor: 'brownDark', accessories: 'none', accessoriesColor: 'black', clothing: 'hoodie', clothingColor: 'blue02', clothingGraphic: 'pizza' },
};
