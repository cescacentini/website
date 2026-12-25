/* ─────────────────────────────────────────────────────────────
   cescacentini.com — content
   everything you'd normally want to edit lives in this file.
   the pages that are plain text (mystory, coaching, people…)
   live directly in index.html.
   ───────────────────────────────────────────────────────────── */

window.SITE = {
  email: 'centini.cesca@gmail.com',

  /* ───────── WHERE ───────── */
  travel: {
    // where you are when you're not travelling
    home: { place: 'milan, it', note: 'home base.', match: ['milan', 'milano'] },

    // what you're doing at home, by month (1 = jan … 12 = dec).
    // months not listed use home.note.
    homeByMonth: {
      11: 'neurosurgical clerkship.',
      12: 'thesis in computational neuroscience.'
    },

    // home notes from an exact date on (these win over the month notes)
    homeFromDate: [
      { from: '2026-12-24', note: 'prepping for my last exams of medical school.' },
      { from: '2027-02-08', note: '' },
      { from: '2027-08-01', place: 'idk', note: '' } // place (optional): shown instead of home
    ],

    // one line per trip. dates are YYYY-MM-DD.
    // when (optional): replaces the exact dates on the page, for fuzzy plans.
    // match: words a visitor might type for this place.
    // hidden: true keeps a trip off the page without deleting it.
    trips: [
      { place: 'north goa, in', start: '2026-10-11', end: '2026-11-01', note: 'producing a creator residency with edge city.', match: ['goa', 'india'] },
      { place: 'morocco', start: '2026-11-05', end: '2026-11-09', note: 'catching some waves.', match: ['morocco', 'maroc', 'marrakech', 'casablanca', 'rabat', 'fez', 'tangier'] },
      { place: 'san francisco, us', start: '2026-11-26', end: '2026-12-05', when: 'late nov – early dec', note: 'work, and saying hi to friends.', match: ['san francisco', 'sf', 'bay area', 'oakland', 'berkeley'], hidden: true },
      { place: 'london, uk', start: '2026-12-18', end: '2026-12-23', note: 'celebrating my 25th bday.', match: ['london'] },
      { place: 'amsterdam, nl', start: '2027-02-01', end: '2027-02-07', when: 'first week of feb', note: '', match: ['amsterdam', 'netherlands', 'holland'] },
      { place: 'london, uk', start: '2027-03-01', end: '2027-07-31', when: 'march – july 2027', note: 'internship at imperial college.', match: ['london'] }
    ]
  },

  /* ───────── CASE FILES ─────────
     status: 'open' (looking for people), 'in progress' or 'dormant'.
     color: the folder's colour (any hex).
     files are put in the A–M or N–Z drawer by the first letter of the title. */
  cases: [
    { no: '001', title: 'neuroaesthetics', opened: '2026', status: 'open', color: '#e9dab6',
      summary: 'how the brain meets art: creativity, perception and emotion, studied across disciplines.',
      lookingFor: ['[who you want on this case]'],
      resources: [{ label: '[a paper, book or link]', url: '#' }],
      ideas: ['[a loose idea]'] },
    { no: '002', title: 'projection mapping × eeg', opened: '2026', status: 'open', color: '#e6cfc6',
      summary: 'connecting projection mapping to eeg: projections that move with the brain.',
      lookingFor: ['[who you want on this case]'],
      resources: [{ label: '[a paper, book or link]', url: '#' }],
      ideas: ['[a loose idea]'] },
    { no: '003', title: 'highlighter, physical to digital', opened: '2026', status: 'open', color: '#cfdcc6',
      summary: 'a physical highlighter that makes what you highlight on paper digital.',
      lookingFor: ['[who you want on this case]'],
      resources: [{ label: '[a paper, book or link]', url: '#' }],
      ideas: ['[a loose idea]'] },
    { no: '004', title: 'reimagining videogames', opened: '2026', status: 'open', color: '#cdd7e2',
      summary: 'reimagining what videogames can be.',
      lookingFor: ['[who you want on this case]'],
      resources: [{ label: '[a paper, book or link]', url: '#' }],
      ideas: ['[a loose idea]'] },
    { no: '005', title: 'pop-up cafés for polymaths', opened: '2026', status: 'open', color: '#ecd28f',
      summary: 'pop-up cafés for multidisciplinary people, built around skill-exchange meetings.',
      lookingFor: ['[who you want on this case]'],
      resources: [{ label: '[a paper, book or link]', url: '#' }],
      ideas: ['[a loose idea]'] }
  ],

  // proposals visitors emailed you that you want to show.
  // same fields as a case, plus by: 'their name'. they get a "proposed" stamp. e.g.
  // { no: 'P01', title: '...', opened: '2026', by: '...', color: '#efe6d2', summary: '...', lookingFor: [], resources: [], ideas: [] }
  proposals: [],

  /* ───────── CURRENTLY READING (home + library) ─────────
     img: a cover in assets/img/books/. without one, a small cover is drawn
     from color (background) and ink (text). finished it? move it to library. */
  reading: [
    { title: 'near to the wild heart', author: 'clarice lispector', cover: 'near-to-the-wild-heart.jpg' },
    { title: 'the law of the sublime', author: 'robert greene', cover: 'the-law-of-the-sublime.jpg' },
    { title: 'discipline is destiny', author: 'ryan holiday', cover: 'discipline-is-destiny.jpg' }
  ],

  /* ───────── LIBRARY ─────────
     from the Resources database in notion (dec 2026). one line per book:
       status: leave it out for a finished book, or "started" / "to read"
       cover:  a file in assets/img/books/ (portrait jpg, about 190px wide).
               leave it out and the site draws a cover with the title on it. */
  library: [
    { shelf: "novels", books: [
      { title: "the hour of the star", author: "clarice lispector", cover: "the-hour-of-the-star.jpg" },
      { title: "orlando", author: "virginia woolf", cover: "orlando.jpg" },
      { title: "flush: una biografia", author: "virginia woolf", cover: "flush-una-biografia.jpg" },
      { title: "orbital", author: "samantha harvey", cover: "orbital.jpg" },
      { title: "l'arte della gioia", author: "goliarda sapienza", cover: "l-arte-della-gioia.jpg" },
      { title: "cecità", author: "josé saramago", cover: "cecita.jpg" },
      { title: "le intermittenze della morte", author: "josé saramago", cover: "le-intermittenze-della-morte.jpg" },
      { title: "la coscienza di zeno", author: "italo svevo", cover: "la-coscienza-di-zeno.jpg" },
      { title: "il fu mattia pascal", author: "luigi pirandello", cover: "il-fu-mattia-pascal.jpg" },
      { title: "quaderni di serafino gubbio operatore", author: "luigi pirandello" },
      { title: "la casa in collina", author: "cesare pavese", cover: "la-casa-in-collina.jpg" },
      { title: "la luna e i falò", author: "cesare pavese", cover: "la-luna-e-i-falo.jpg" },
      { title: "dialoghi con leucò", author: "cesare pavese" },
      { title: "l'antagonista", author: "carlo cassola" },
      { title: "la solitudine dei numeri primi", author: "paolo giordano", cover: "la-solitudine-dei-numeri-primi.jpg" },
      { title: "ciò che inferno non è", author: "alessandro d'avenia" },
      { title: "delitto e castigo", author: "fëdor dostoevskij", cover: "delitto-e-castigo.jpg" },
      { title: "notti bianche", author: "fëdor dostoevskij", cover: "notti-bianche.jpg" },
      { title: "il coccodrillo", author: "fëdor dostoevskij" },
      { title: "padri e figli", author: "ivan turgenev", cover: "padri-e-figli.jpg" },
      { title: "le affinità elettive", author: "johann wolfgang goethe", cover: "le-affinita-elettive.jpg" },
      { title: "la signorina else", author: "arthur schnitzler", cover: "la-signorina-else.jpg" },
      { title: "l'insostenibile leggerezza dell'essere", author: "milan kundera", cover: "l-insostenibile-leggerezza-dell-essere.jpg" },
      { title: "la lentezza", author: "milan kundera", cover: "la-lentezza.jpg" },
      { title: "la festa dell'insignificanza", author: "milan kundera", cover: "la-festa-dell-insignificanza.jpg" },
      { title: "la pietra della follia", author: "benjamín labatut", cover: "la-pietra-della-follia.jpg" },
      { title: "il vecchio che leggeva romanzi d'amore", author: "luis sepúlveda", cover: "il-vecchio-che-leggeva-romanzi-d-amore.jpg" },
      { title: "eva luna racconta", author: "isabel allende", cover: "eva-luna-racconta.jpg" },
      { title: "la città di vapore", author: "carlos ruiz zafón", cover: "la-citta-di-vapore.jpg" },
      { title: "kitchen", author: "banana yoshimoto", cover: "kitchen.jpg" },
      { title: "high and dry", author: "banana yoshimoto" },
      { title: "il giardino segreto", author: "banana yoshimoto" },
      { title: "after dark", author: "haruki murakami", cover: "after-dark.jpg" },
      { title: "la ragazza dello sputnik", author: "haruki murakami", cover: "la-ragazza-dello-sputnik.jpg" },
      { title: "i miei giorni alla libreria morisaki", author: "satoshi yagisawa", cover: "i-miei-giorni-alla-libreria-morisaki.jpg" },
      { title: "se i gatti scomparissero dal mondo", author: "genki kawamura", cover: "se-i-gatti-scomparissero-dal-mondo.jpg" },
      { title: "piccolo principe", author: "antoine de saint-exupéry", cover: "piccolo-principe.jpg" },
      { title: "il gabbiano jonathan livingston", author: "richard bach", cover: "il-gabbiano-jonathan-livingston.jpg" },
      { title: "l'alchimista", author: "paulo coelho", cover: "l-alchimista.jpg" },
      { title: "la liberazione del gigante", author: "luis de wohl" },
      { title: "l'avventurosa vita di sant'agostino", author: "luis de wohl" },
      { title: "il vecchio e il mare", author: "ernest hemingway", cover: "il-vecchio-e-il-mare.jpg" },
      { title: "1984", author: "george orwell", cover: "1984.jpg" },
      { title: "animal farm", author: "george orwell", cover: "animal-farm.jpg" },
      { title: "il giovane holden", author: "j.d. salinger", cover: "il-giovane-holden.jpg" },
      { title: "il buio oltre la siepe", author: "harper lee", cover: "il-buio-oltre-la-siepe.jpg" },
      { title: "il colore viola", author: "alice walker", cover: "il-colore-viola.jpg" },
      { title: "carol", author: "patricia highsmith", cover: "carol.jpg" },
      { title: "affinità", author: "sarah waters", cover: "affinita.jpg" },
      { title: "carezze di velluto", author: "sarah waters", cover: "carezze-di-velluto.jpg" },
      { title: "ladra", author: "sarah waters", cover: "ladra.jpg" },
      { title: "non ci sono solo arance", author: "jeanette winterson", cover: "non-ci-sono-solo-arance.jpg" },
      { title: "pomodori verdi fritti al caffè di whistle stop", author: "fannie flagg", cover: "pomodori-verdi-fritti-al-caffe-di-whistle-stop.jpg" },
      { title: "never anyone but you", author: "rupert thomson", cover: "never-anyone-but-you.jpg" },
      { title: "last night at the telegraph club", author: "malinda lo", cover: "last-night-at-the-telegraph-club.jpg" },
      { title: "questo dolore un giorno ti sarà utile", author: "peter cameron", cover: "questo-dolore-un-giorno-ti-sara-utile.jpg" },
      { title: "le nostre anime di notte", author: "kent haruf", cover: "le-nostre-anime-di-notte.jpg" },
      { title: "lezioni di chimica", author: "bonnie garmus", cover: "lezioni-di-chimica.jpg" },
      { title: "memorie di una geisha", author: "arthur golden", cover: "memorie-di-una-geisha.jpg" },
      { title: "la tredicesima storia", author: "diane setterfield", cover: "la-tredicesima-storia.jpg" },
      { title: "follia", author: "patrick mcgrath", cover: "follia.jpg" },
      { title: "cercando alaska", author: "john green", cover: "cercando-alaska.jpg" },
      { title: "città di carta", author: "john green", cover: "citta-di-carta.jpg" },
      { title: "colpa delle stelle", author: "john green", cover: "colpa-delle-stelle.jpg" },
      { title: "teorema catherine", author: "john green", cover: "teorema-catherine.jpg" },
      { title: "il sosia", author: "fëdor dostoevskij", status: "to read", cover: "il-sosia.jpg" },
      { title: "la montagna incantata", author: "thomas mann", status: "to read", cover: "la-montagna-incantata.jpg" },
      { title: "emma", author: "jane austen", status: "to read", cover: "emma.jpg" },
      { title: "l'isola di arturo", author: "elsa morante", status: "to read", cover: "l-isola-di-arturo.jpg" },
      { title: "il gattopardo", author: "giuseppe tomasi di lampedusa", status: "to read", cover: "il-gattopardo.jpg" },
      { title: "il cavaliere inesistente", author: "italo calvino", status: "to read", cover: "il-cavaliere-inesistente.jpg" },
      { title: "i dolori del giovane werther", author: "johann wolfgang goethe", status: "to read", cover: "i-dolori-del-giovane-werther.jpg" },
      { title: "amore", author: "yasushi inoue", status: "to read", cover: "amore.jpg" },
      { title: "fictions", author: "jorge luis borges", status: "to read", cover: "fictions.jpg" },
      { title: "abbiamo sempre vissuto nel castello", author: "shirley jackson", status: "to read", cover: "abbiamo-sempre-vissuto-nel-castello.jpg" },
      { title: "paura della matematica", author: "peter cameron", status: "to read" },
      { title: "l'anno del giardiniere", author: "karel čapek", status: "to read", cover: "l-anno-del-giardiniere.jpg" },
      { title: "elogio del bar", author: "goliarda sapienza", status: "to read" }
    ] },
    { shelf: "classics, poetry & theatre", books: [
      { title: "iliade", author: "omero" },
      { title: "eneide", author: "publio virgilio marone", cover: "eneide.jpg" },
      { title: "metamorfosi", author: "ovidio", cover: "metamorfosi.jpg" },
      { title: "liriche e frammenti", author: "saffo" },
      { title: "medea", author: "euripide", cover: "medea.jpg" },
      { title: "aulularia, miles gloriosus", author: "plauto", cover: "aulularia-miles-gloriosus.jpg" },
      { title: "divina commedia", author: "dante alighieri", cover: "divina-commedia.jpg" },
      { title: "vita nova", author: "dante alighieri", cover: "vita-nova.jpg" },
      { title: "l'orlando furioso", author: "ludovico ariosto", cover: "l-orlando-furioso.jpg" },
      { title: "lancelot", author: "chrétien de troyes", cover: "lancelot.jpg" },
      { title: "mandragola", author: "niccolò machiavelli", cover: "mandragola.jpg" },
      { title: "hamlet", author: "william shakespeare", cover: "hamlet.jpg" },
      { title: "macbeth", author: "william shakespeare", cover: "macbeth.jpg" },
      { title: "romeo e giulietta", author: "william shakespeare", cover: "romeo-e-giulietta.jpg" },
      { title: "canti", author: "giacomo leopardi", cover: "canti.jpg" },
      { title: "operette morali", author: "giacomo leopardi", cover: "operette-morali.jpg" },
      { title: "ossi di seppia", author: "eugenio montale" },
      { title: "tutte le poesie", author: "eugenio montale" },
      { title: "le ceneri di gramsci", author: "pier paolo pasolini", cover: "le-ceneri-di-gramsci.jpg" },
      { title: "autobiografia del rosso", author: "anne carson", cover: "autobiografia-del-rosso.jpg" },
      { title: "home body", author: "rupi kaur", cover: "home-body.jpg" },
      { title: "sei personaggi in cerca d'autore", author: "luigi pirandello", status: "started", cover: "sei-personaggi-in-cerca-d-autore.jpg" },
      { title: "sonetti", author: "william shakespeare", status: "to read", cover: "sonetti.jpg" },
      { title: "sillabe di seta", author: "emily dickinson", status: "to read" },
      { title: "il mio felice niente", author: "patrizia cavalli", status: "to read" },
      { title: "farfalla di dinard", author: "eugenio montale", status: "to read" },
      { title: "technicians of the sacred", author: "jerome rothenberg", status: "to read", cover: "technicians-of-the-sacred.jpg" }
    ] },
    { shelf: "other worlds & dark nights", books: [
      { title: "il signore degli anelli", author: "j.r.r. tolkien", cover: "il-signore-degli-anelli.jpg" },
      { title: "la storia infinita", author: "michael ende", cover: "la-storia-infinita.jpg" },
      { title: "harry potter, all seven", author: "j.k. rowling", cover: "harry-potter-all-seven.jpg" },
      { title: "le nebbie di avalon", author: "marion zimmer bradley", cover: "le-nebbie-di-avalon.jpg" },
      { title: "eragon", author: "christopher paolini", cover: "eragon.jpg" },
      { title: "eldest", author: "christopher paolini", cover: "eldest.jpg" },
      { title: "viaggio al centro della terra", author: "jules verne", cover: "viaggio-al-centro-della-terra.jpg" },
      { title: "io, robot", author: "isaac asimov", cover: "io-robot.jpg" },
      { title: "annientamento", author: "jeff vandermeer", cover: "annientamento.jpg" },
      { title: "autorità", author: "jeff vandermeer", cover: "autorita.jpg" },
      { title: "accettazione", author: "jeff vandermeer", cover: "accettazione.jpg" },
      { title: "maze runner", author: "james dashner", cover: "maze-runner.jpg" },
      { title: "carmilla", author: "sheridan le fanu", cover: "carmilla.jpg" },
      { title: "l'incubo di hill house", author: "shirley jackson", cover: "l-incubo-di-hill-house.jpg" },
      { title: "shining", author: "stephen king", cover: "shining.jpg" },
      { title: "doctor sleep", author: "stephen king", cover: "doctor-sleep.jpg" },
      { title: "mr mercedes", author: "stephen king", cover: "mr-mercedes.jpg" },
      { title: "l'ipnotista", author: "lars kepler", cover: "l-ipnotista.jpg" },
      { title: "porto delle anime", author: "lars kepler" },
      { title: "almost blue", author: "carlo lucarelli" },
      { title: "la ragazza del treno", author: "paula hawkins", cover: "la-ragazza-del-treno.jpg" },
      { title: "beautiful malice", author: "rebecca james", cover: "beautiful-malice.jpg" }
    ] },
    { shelf: "comics & manga", books: [
      { title: "maus", author: "art spiegelman", cover: "maus.jpg" },
      { title: "buonanotte, punpun", author: "inio asano", cover: "buonanotte-punpun.jpg" },
      { title: "bloom into you", author: "nio nakatani", cover: "bloom-into-you.jpg" },
      { title: "citrus+", author: "saburouta", cover: "citrus.jpg" },
      { title: "run away with me, girl", author: "battan", cover: "run-away-with-me-girl.jpg" },
      { title: "my lesbian experience with loneliness", author: "nagata kabi", cover: "my-lesbian-experience-with-loneliness.jpg" }
    ] },
    { shelf: "mind, brain & consciousness", books: [
      { title: "nulla di più grande", author: "giulio tononi & marcello massimini", cover: "nulla-di-piu-grande.jpg" },
      { title: "the tell-tale brain", author: "v.s. ramachandran", cover: "the-tell-tale-brain.jpg" },
      { title: "l'uomo che scambiò sua moglie per un cappello", author: "oliver sacks", cover: "l-uomo-che-scambio-sua-moglie-per-un-cappello.jpg" },
      { title: "the strange order of things", author: "antonio damasio", cover: "the-strange-order-of-things.jpg" },
      { title: "thinking, fast and slow", author: "daniel kahneman", status: "started", cover: "thinking-fast-and-slow.jpg" },
      { title: "phi", author: "giulio tononi", status: "to read", cover: "phi.jpg" },
      { title: "a universe of consciousness", author: "gerald edelman & giulio tononi", status: "to read", cover: "a-universe-of-consciousness.jpg" },
      { title: "then i am myself the world", author: "christof koch", status: "to read" },
      { title: "consciousness: confessions of a romantic reductionist", author: "christof koch", status: "to read", cover: "consciousness-confessions-of-a-romantic-reductionist.jpg" },
      { title: "sentirsi vivi", author: "christof koch", status: "to read", cover: "sentirsi-vivi.jpg" },
      { title: "being you", author: "anil seth", status: "to read", cover: "being-you.jpg" },
      { title: "the hidden spring", author: "mark solms", status: "to read", cover: "the-hidden-spring.jpg" },
      { title: "descartes' error", author: "antonio damasio", status: "to read", cover: "descartes-error.jpg" },
      { title: "self comes to mind", author: "antonio damasio", status: "to read", cover: "self-comes-to-mind.jpg" },
      { title: "emozione e coscienza", author: "antonio damasio", status: "to read", cover: "emozione-e-coscienza.jpg" },
      { title: "surfing uncertainty", author: "andy clark", status: "to read", cover: "surfing-uncertainty.jpg" },
      { title: "active inference", author: "parr, pezzulo & friston", status: "to read" },
      { title: "theoretical neuroscience", author: "dayan & abbott", status: "to read", cover: "theoretical-neuroscience.jpg" },
      { title: "principles of neural design", author: "sterling & laughlin", status: "to read", cover: "principles-of-neural-design.jpg" },
      { title: "free will and neuroscience", author: "andrea lavazza", status: "to read" },
      { title: "how to change your mind", author: "michael pollan", status: "to read", cover: "how-to-change-your-mind.jpg" },
      { title: "lsd", author: "albert hofmann", status: "to read", cover: "lsd.jpg" },
      { title: "dreams of light", author: "andrew holecek", status: "to read", cover: "dreams-of-light.jpg" },
      { title: "spirit tech", author: "wesley wildman & kate stockly", status: "to read", cover: "spirit-tech.jpg" },
      { title: "why we remember", author: "charan ranganath", status: "to read", cover: "why-we-remember.jpg" },
      { title: "la fioritura dei neuroni", author: "michela matteoli", status: "to read", cover: "la-fioritura-dei-neuroni.jpg" },
      { title: "fisiologia dell'anima", author: "riccardo fesce", status: "to read" },
      { title: "perché alle zebre non viene l'ulcera?", author: "robert sapolsky", status: "to read", cover: "perche-alle-zebre-non-viene-l-ulcera.jpg" },
      { title: "ogni cosa al suo posto", author: "oliver sacks", status: "to read", cover: "ogni-cosa-al-suo-posto.jpg" },
      { title: "the myth of normal", author: "gabor maté", status: "to read", cover: "the-myth-of-normal.jpg" }
    ] },
    { shelf: "philosophy & inner life", books: [
      { title: "repubblica", author: "platone", cover: "repubblica.jpg" },
      { title: "simposio", author: "platone", cover: "simposio.jpg" },
      { title: "le confessioni", author: "agostino", cover: "le-confessioni.jpg" },
      { title: "la brevità della vita", author: "seneca", cover: "la-brevita-della-vita.jpg" },
      { title: "lezioni sulla storia della filosofia", author: "hegel", cover: "lezioni-sulla-storia-della-filosofia.jpg" },
      { title: "arte nuova di pensare", author: "jean guitton", cover: "arte-nuova-di-pensare.jpg" },
      { title: "pagani e cristiani", author: "giancarlo rinaldi" },
      { title: "invecchiare come problema per artisti", author: "gottfried benn" },
      { title: "l'ignoto ignoto", author: "mark forsyth" },
      { title: "la strada che porta al vero", author: "dalai lama", cover: "la-strada-che-porta-al-vero.jpg" },
      { title: "il tramonto birmano", author: "inge sargent", cover: "il-tramonto-birmano.jpg" },
      { title: "kintsukuroi", author: "tomás navarro", cover: "kintsukuroi.jpg" },
      { title: "the four agreements", author: "don miguel ruiz", cover: "the-four-agreements.jpg" },
      { title: "the surrender experiment", author: "michael a. singer", cover: "the-surrender-experiment.jpg" },
      { title: "the perfection trap", author: "thomas curran", cover: "the-perfection-trap.jpg" },
      { title: "the pivot year", author: "brianna wiest", status: "started", cover: "the-pivot-year.jpg" },
      { title: "the mountain is you", author: "brianna wiest", status: "to read", cover: "the-mountain-is-you.jpg" },
      { title: "a path with heart", author: "jack kornfield", status: "to read", cover: "a-path-with-heart.jpg" },
      { title: "the no-nonsense meditation book", author: "steven laureys", status: "to read" },
      { title: "the lion tracker's guide to life", author: "boyd varty", status: "to read", cover: "the-lion-tracker-s-guide-to-life.jpg" },
      { title: "the earth has a soul", author: "c.g. jung", status: "to read" },
      { title: "the world of perception", author: "maurice merleau-ponty", status: "to read" },
      { title: "the meaning of the body", author: "mark johnson", status: "to read", cover: "the-meaning-of-the-body.jpg" },
      { title: "a sacred unity", author: "gregory bateson", status: "to read" },
      { title: "una stanza tutta per sé", author: "virginia woolf", status: "to read", cover: "una-stanza-tutta-per-se.jpg" }
    ] },
    { shelf: "art, music & making", books: [
      { title: "big magic", author: "elizabeth gilbert", cover: "big-magic.jpg" },
      { title: "storyworthy", author: "matthew dicks", cover: "storyworthy.jpg" },
      { title: "show your work!", author: "austin kleon", cover: "show-your-work.jpg" },
      { title: "make your own rules", author: "andrew huang", cover: "make-your-own-rules.jpg" },
      { title: "making comics", author: "scott mccloud", cover: "making-comics.jpg" },
      { title: "color and light", author: "james gurney", cover: "color-and-light.jpg" },
      { title: "figure drawing", author: "michael hampton", cover: "figure-drawing.jpg" },
      { title: "how to draw", author: "scott robertson", cover: "how-to-draw.jpg" },
      { title: "how to render", author: "scott robertson", cover: "how-to-render.jpg" },
      { title: "morpho", author: "michel lauricella", cover: "morpho.jpg" },
      { title: "monet", author: "simona bartolena", cover: "monet.jpg" },
      { title: "wright", author: "bruce brooks pfeiffer", cover: "wright.jpg" },
      { title: "psicologia della musica", author: "daniele schön" },
      { title: "the piano handbook", author: "carl humphries", cover: "the-piano-handbook.jpg" },
      { title: "improvisation at the piano", author: "brian chung", cover: "improvisation-at-the-piano.jpg" },
      { title: "guitar fretboard workbook", author: "barrett tagliarino", cover: "guitar-fretboard-workbook.jpg" },
      { title: "bobby fischer teaches chess", author: "bobby fischer", cover: "bobby-fischer-teaches-chess.jpg" },
      { title: "the creative act", author: "rick rubin", status: "started", cover: "the-creative-act.jpg" },
      { title: "the artist's way", author: "julia cameron", status: "started", cover: "the-artist-s-way.jpg" },
      { title: "on writing", author: "stephen king", status: "started", cover: "on-writing.jpg" },
      { title: "composition of outdoor painting", author: "edgar payne", status: "started", cover: "composition-of-outdoor-painting.jpg" },
      { title: "music theory 101", author: "brian boone", status: "started", cover: "music-theory-101.jpg" },
      { title: "we need your art", author: "amie mcnee", status: "to read", cover: "we-need-your-art.jpg" },
      { title: "l'ala del turbine intelligente", author: "glenn gould", status: "to read" },
      { title: "art and artist", author: "otto rank", status: "to read", cover: "art-and-artist.jpg" },
      { title: "inner vision", author: "semir zeki", status: "to read", cover: "inner-vision.jpg" },
      { title: "the aesthetic brain", author: "anjan chatterjee", status: "to read", cover: "the-aesthetic-brain.jpg" },
      { title: "the age of insight", author: "eric kandel", status: "to read", cover: "the-age-of-insight.jpg" },
      { title: "mind in architecture", author: "sarah robinson & juhani pallasmaa", status: "to read", cover: "mind-in-architecture.jpg" },
      { title: "the eyes of the skin", author: "juhani pallasmaa", status: "to read", cover: "the-eyes-of-the-skin.jpg" },
      { title: "architecture and the brain", author: "john p. eberhard", status: "to read", cover: "architecture-and-the-brain.jpg" },
      { title: "the architect's brain", author: "harry francis mallgrave", status: "to read", cover: "the-architect-s-brain.jpg" },
      { title: "the design of everyday things", author: "don norman", status: "to read", cover: "the-design-of-everyday-things.jpg" },
      { title: "visual thinking for design", author: "colin ware", status: "to read" },
      { title: "100 things every designer needs to know about people", author: "susan weinschenk", status: "to read", cover: "100-things-every-designer-needs-to-know-about-people.jpg" },
      { title: "neuro design", author: "darren bridger", status: "to read" },
      { title: "the healing flow", author: "martina schnetz", status: "to read", cover: "the-healing-flow.jpg" }
    ] },
    { shelf: "renaissance & polymaths", books: [
      { title: "mastery", author: "robert greene", status: "started", cover: "mastery.jpg" },
      { title: "the polymath", author: "peter burke", status: "started", cover: "the-polymath-burke.jpg" },
      { title: "the polymath", author: "waqas ahmed", status: "to read", cover: "the-polymath-ahmed.jpg" },
      { title: "range", author: "david epstein", status: "to read", cover: "range.jpg" },
      { title: "how to think like leonardo da vinci", author: "michael gelb", status: "to read", cover: "how-to-think-like-leonardo-da-vinci.jpg" },
      { title: "how to be a renaissance woman", author: "jill burke", status: "to read" },
      { title: "inventing the renaissance", author: "ada palmer", status: "to read", cover: "inventing-the-renaissance.jpg" },
      { title: "rinascimento al femminile", author: "ottavia niccoli", status: "to read" },
      { title: "rebel talent", author: "francesca gino", status: "to read", cover: "rebel-talent.jpg" }
    ] },
    { shelf: "science & machines", books: [
      { title: "sette brevi lezioni di fisica", author: "carlo rovelli", status: "started", cover: "sette-brevi-lezioni-di-fisica.jpg" },
      { title: "buchi bianchi", author: "carlo rovelli", status: "started", cover: "buchi-bianchi.jpg" },
      { title: "six unanswered questions", author: "jeremy bernstein", status: "to read" },
      { title: "complexity: a guided tour", author: "melanie mitchell", status: "to read", cover: "complexity-a-guided-tour.jpg" },
      { title: "artificial intelligence", author: "melanie mitchell", status: "to read", cover: "artificial-intelligence.jpg" },
      { title: "deep learning", author: "goodfellow, bengio & courville", status: "to read", cover: "deep-learning.jpg" },
      { title: "the light eaters", author: "zoë schlanger", status: "to read", cover: "the-light-eaters.jpg" },
      { title: "sound medicine", author: "kulreet chaudhary", status: "to read", cover: "sound-medicine.jpg" }
    ] },
    { shelf: "learning & work", books: [
      { title: "deep work", author: "cal newport", cover: "deep-work.jpg" },
      { title: "make it stick", author: "brown, roediger & mcdaniel", cover: "make-it-stick.jpg" },
      { title: "make time", author: "jake knapp & john zeratsky", cover: "make-time.jpg" },
      { title: "feel-good productivity", author: "ali abdaal", cover: "feel-good-productivity.jpg" },
      { title: "the productivity project", author: "chris bailey", cover: "the-productivity-project.jpg" },
      { title: "the power of when", author: "michael breus", cover: "the-power-of-when.jpg" },
      { title: "il potere del sonno", author: "richard wiseman", cover: "il-potere-del-sonno.jpg" },
      { title: "known", author: "mark schaefer", cover: "known.jpg" },
      { title: "you are the brand", author: "mike kim", cover: "you-are-the-brand.jpg" },
      { title: "il metodo geniale", author: "giulio deangeli", cover: "il-metodo-geniale.jpg" },
      { title: "the only study guide you'll ever need", author: "jade bowler" },
      { title: "the guide to academic success", author: "jun yuh" },
      { title: "protocols", author: "andrew huberman", status: "started", cover: "protocols.jpg" },
      { title: "rich dad poor dad", author: "robert kiyosaki", status: "started", cover: "rich-dad-poor-dad.jpg" },
      { title: "the 4-hour work week", author: "timothy ferriss", status: "started" },
      { title: "the future of the professions", author: "richard & daniel susskind", status: "started", cover: "the-future-of-the-professions.jpg" },
      { title: "the 12 week year", author: "brian moran", status: "to read", cover: "the-12-week-year.jpg" },
      { title: "designing your life", author: "bill burnett & dave evans", status: "to read", cover: "designing-your-life.jpg" },
      { title: "dopamine nation", author: "anna lembke", status: "to read", cover: "dopamine-nation.jpg" },
      { title: "the hard thing about hard things", author: "ben horowitz", status: "to read", cover: "the-hard-thing-about-hard-things.jpg" },
      { title: "how to win friends & influence people", author: "dale carnegie", status: "to read", cover: "how-to-win-friends-influence-people.jpg" },
      { title: "how to live on 24 hours a day", author: "arnold bennett", status: "to read" },
      { title: "the life-changing magic of tidying up", author: "marie kondo", status: "to read", cover: "the-life-changing-magic-of-tidying-up.jpg" },
      { title: "sergio marchionne", author: "tommaso ebhardt", status: "to read" }
    ] }
  ],

  /* ───────── TOOLS I LOVE ───────── */
  tools: [
    { name: 'notion', img: 'assets/img/tools/notion.png', pad: true },
    { name: 'notion calendar', img: 'assets/img/tools/notion-calendar.png', pad: true },
    { name: 'moleskine notebooks', img: 'assets/img/tools/moleskine.png', pad: true },
    { name: 'opal', img: 'assets/img/tools/opal.svg', pad: true },
    { name: 'metricool', img: 'assets/img/tools/metricool.png' },
    { name: 'forest', img: 'assets/img/tools/forest.png' },
    { name: 'declutter the mind', img: 'assets/img/tools/declutter-the-mind.png' },
    { name: 'wispr flow', img: 'assets/img/tools/wispr-flow.png' }
  ]
};
