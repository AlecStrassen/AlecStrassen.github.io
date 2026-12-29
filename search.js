/* Veröffentlichte Themen und Materialien. Neue Einträge hier ergänzen. */
(() => {
  'use strict';
  const stageNames = { gymnasium: 'Gymnasium', fms: 'FMS' };
  const materials = [
    {
      title: 'Kinematik', type: 'Thema',
      description: 'Materialien zu Ort, Weg, Geschwindigkeit, Bewegungsdiagrammen und gleichförmiger Bewegung.',
      keywords: 'Mechanik Weg Zeit Strecke Beschleunigung',
      links: { gymnasium: 'physik/gymi/kinematik/', fms: 'physik/fms/kinematik/' }
    },
    {
      title: 'Kinematik-Labor', type: 'Simulation',
      description: 'Bewegungen untersuchen und Orts-, Geschwindigkeits- und Beschleunigungsdiagramme vergleichen.',
      keywords: 'Mechanik Kinematik Ort Weg Zeit Geschwindigkeit Beschleunigung gleichförmige gleichmässig beschleunigte Bewegung Quiz',
      links: { gymnasium: 'https://alecstrassen.github.io/Simulationen/Kinematik_Labor.html?from=gymnasium', fms: 'https://alecstrassen.github.io/Simulationen/Kinematik_Labor.html?from=fms' }
    },
    {
      title: 'Kräfte-Labor', type: 'Simulation',
      description: 'Kräfte addieren, Seil und Rolle, schiefe Ebene und Reibung untersuchen und Freikörperbilder zeichnen.',
      keywords: 'Mechanik Dynamik Kraft resultierende Vektoren Vektoraddition Seilkraft Flaschenzug Atwood Fallmaschine Normalkraft Haftreibung Gleitreibung Winkel Quiz',
      links: { gymnasium: 'https://alecstrassen.github.io/Simulationen/Kr%C3%A4fte_Labor.html?from=gymnasium' }
    },
    {
      title: 'Newton-Labor', type: 'Simulation',
      description: 'Untersuchen, wie Kräfte Bewegungen verändern: Trägheit, Kraft und Masse, Wechselwirkung.',
      keywords: 'Mechanik Dynamik Newton Newtonsche Gesetze Kraft Kräfte Masse Beschleunigung Trägheit Wechselwirkung Quiz',
      links: { fms: 'https://alecstrassen.github.io/Simulationen/Newton_Labor.html?from=fms' }
    },
    {
      title: 'Arbeit-Labor', type: 'Simulation',
      description: 'Beim Ziehen, Heben und Spannen einer Feder untersuchen, wie viel Arbeit verrichtet wird.',
      keywords: 'Mechanik Arbeit Kraft Weg Joule Hubarbeit Rampe Reibungsarbeit Spannarbeit Feder Quiz',
      links: { fms: 'https://alecstrassen.github.io/Simulationen/Arbeit_Labor.html?from=fms' }
    },
    {
      title: 'Energie-Labor', type: 'Simulation',
      description: 'An Halfpipe, Achterbahn und Trampolin beobachten, wie sich Energie umwandelt.',
      keywords: 'Mechanik Energie potenzielle kinetische Energie Spannenergie Energieerhaltung Energieumwandlung Joule Quiz',
      links: { fms: 'https://alecstrassen.github.io/Simulationen/Energie_Labor.html?from=fms' }
    },
    {
      title: 'Von Beobachtungen zu einem Modell', type: 'Simulation',
      description: 'Mit einer Feder experimentieren und aus Beobachtungen ein physikalisches Modell entwickeln.',
      keywords: 'Feder Federkraft Hooke Hookesches Gesetz Experiment Messung Dehnung',
      links: { gymnasium: 'https://alecstrassen.github.io/Simulationen/Feder.html?from=gymnasium', fms: 'https://alecstrassen.github.io/Simulationen/Feder.html?from=fms' }
    },
    {
      title: 'Labor für lineare Funktionen', type: 'Simulation',
      description: 'Geraden, Steigung und Achsenabschnitt in Mathematik und Physik untersuchen.',
      keywords: 'Gerade Geraden Steigungsdreieck Diagramm lineare Funktion Funktionen Mathematik Quiz',
      links: { gymnasium: 'https://alecstrassen.github.io/Simulationen/Lineare_Funktionen.html?from=gymnasium', fms: 'https://alecstrassen.github.io/Simulationen/Lineare_Funktionen.html?from=fms' }
    },
    {
      title: 'Reibungselektrizität', type: 'Simulation',
      description: 'Gegenstände am Tuch reiben und beobachten, welche Ladungen wandern und welche bleiben.',
      keywords: 'Elektrizität statische Elektrizität Elektrostatik Ladung Ladungen Elektronen Glasstab Seide Erdung',
      links: { fms: 'https://alecstrassen.github.io/Simulationen/Statische_Elektrizitaet.html?from=fms' }
    },
    {
      title: 'Stromkreis-Labor', type: 'Simulation',
      description: 'Spannung und Widerstände verändern, Messgeräte ablesen und eigene Schaltungen bauen.',
      keywords: 'Elektrizität Strom Stromstärke Spannung Widerstand Ohmsches Gesetz Kirchhoff Maschenregel Knotenregel Serieschaltung Parallelschaltung Baukasten',
      links: { fms: 'https://alecstrassen.github.io/Simulationen/Stromkreis_Labor.html?from=fms' }
    },
    {
      title: 'Widerstand eines Drahtes', type: 'Simulation',
      description: 'Untersuchen, wie der Widerstand eines Drahtes von Material, Länge und Durchmesser abhängt.',
      keywords: 'Elektrizität spezifischer Widerstand Querschnitt Leiter Praktikum Rätsel',
      links: { fms: 'https://alecstrassen.github.io/Simulationen/Spezifischer_Widerstand.html?from=fms' }
    },
    {
      title: 'Organisation', type: 'PDF',
      description: 'PDF-Skript aus dem Bereich Kinematik am Gymnasium.',
      keywords: 'Organisationsunterlagen Unterricht Physik',
      links: { gymnasium: 'downloads/physik/gymi/kinematik/0%20Organisation.pdf' },
      download: '0 Organisation.pdf'
    }
  ];

  const form = document.getElementById('material-search');
  if (!form) return;
  const query = document.getElementById('search-query');
  const stage = document.getElementById('search-stage');
  const results = document.getElementById('search-results');
  const count = document.getElementById('search-count');
  const empty = document.getElementById('search-empty');
  const root = new URL('../', document.baseURI);
  const normalize = text => text.toLocaleLowerCase('de-CH').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const entries = materials.map(item => ({
    ...item,
    heading: normalize(item.title),
    searchable: normalize([item.title, item.type, item.description, item.keywords, 'Physik', ...Object.keys(item.links).map(key => key === 'gymnasium' ? 'Gymnasium Gymi' : 'FMS Fachmittelschule')].join(' '))
  }));

  function readUrl() {
    const params = new URLSearchParams(location.search);
    query.value = (params.get('q') || '').slice(0, 200);
    stage.value = Object.hasOwn(stageNames, params.get('stufe')) ? params.get('stufe') : 'alle';
  }

  function updateUrl() {
    const url = new URL(location.href);
    const term = query.value.trim();
    if (term) url.searchParams.set('q', term); else url.searchParams.delete('q');
    if (stage.value !== 'alle') url.searchParams.set('stufe', stage.value); else url.searchParams.delete('stufe');
    if (url.href !== location.href) history.replaceState(null, '', url);
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function render(syncUrl = true) {
    const tokens = normalize(query.value).match(/[a-z0-9]+/g) || [];
    const matches = entries.filter(item => (stage.value === 'alle' || Object.hasOwn(item.links, stage.value)) && tokens.every(token => item.searchable.includes(token)));
    matches.sort((a, b) => tokens.filter(token => b.heading.includes(token)).length - tokens.filter(token => a.heading.includes(token)).length);
    const fragment = document.createDocumentFragment();
    for (const item of matches) {
      const row = element('li', 'search-result');
      row.append(element('div', 'result-type', item.type + ' · Physik'));
      row.append(element('h3', '', item.title));
      row.append(element('p', '', item.description));
      const links = element('div', 'result-links');
      for (const [key, path] of Object.entries(item.links)) {
        if (stage.value !== 'alle' && stage.value !== key) continue;
        const text = item.download ? 'PDF herunterladen · ' + stageNames[key] : stageNames[key];
        const link = element('a', '', text);
        link.href = new URL(path, root).href;
        link.setAttribute('aria-label', item.title + ' · ' + stageNames[key] + (item.download ? ' · PDF herunterladen' : ' öffnen'));
        if (item.download) link.download = item.download;
        links.append(link);
      }
      row.append(links);
      fragment.append(row);
    }
    results.replaceChildren(fragment);
    count.textContent = matches.length === 1 ? '1 Inhalt gefunden' : matches.length + ' Inhalte gefunden';
    empty.hidden = matches.length > 0;
    if (syncUrl) updateUrl();
  }

  form.addEventListener('submit', event => { event.preventDefault(); render(); });
  query.addEventListener('input', () => render());
  stage.addEventListener('change', () => render());
  document.getElementById('search-reset').addEventListener('click', () => {
    query.value = ''; stage.value = 'alle'; render(); query.focus();
  });
  addEventListener('popstate', () => { readUrl(); render(false); });
  readUrl();
  render();
})();
