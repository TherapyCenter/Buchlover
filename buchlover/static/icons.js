/* Buchlover – Symbole (24×24, in der aktuellen Textfarbe gezeichnet).
 * Aussehen (Linien, Kacheln, bunt …) steuern die --i-…-Variablen in themes.css.
 * Name: [Farbgruppe für „Farbige Kacheln“, Emoji für „Bunte Symbole“, SVG-Inhalt]; class="f" wird bei „Zweifarbig“ gefüllt.
 */
"use strict";
const ICONS = {
  buecher: [1, "📚", '<path class="f" d="M4 4h4v16H4zM8 6.5h4V20H8z"/><path class="f" d="m12.600 7.300 3.800-1 3.600 12.700-3.800 1z"/><path d="M4 8h4M8 10h4"/>'],
  buch: [1, "📕", '<path class="f" d="M6.5 3H19v14H6.5A1.5 1.5 0 0 0 5 18.5v-14A1.5 1.5 0 0 1 6.5 3z"/><path d="M5 18.5A2.5 2.5 0 0 0 7.5 21H19v-4M9 7h6"/>'],
  lesen: [1, "📖", '<path class="f" d="M12 6.5C10 5 7 4.5 3 4.5V18c4 0 7 .5 9 2 2-1.5 5-2 9-2V4.5c-4 0-7 .5-9 2z"/><path d="M12 6.5V20"/>'],
  personen: [2, "👥", '<circle class="f" cx="9" cy="8" r="3.5"/><path class="f" d="M2.5 20c.3-4 3-6 6.5-6s6.200 2 6.5 6z"/><path d="M15.5 4.800a3.5 3.5 0 0 1 0 6.400M18 14.600c2.100.9 3.300 2.700 3.5 5.400"/>'],
  historie: [2, "🕒", '<circle class="f" cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>'],
  verleih: [3, "🤝", '<path d="M4 8h14M14.5 4.5 18 8l-3.5 3.5M20 16H6M9.5 12.5 6 16l3.5 3.5"/>'],
  wunsch: [6, "⭐", '<path class="f" d="m12 3.5 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.5 9.700l5.900-.8z"/>'],
  zitat: [4, "💬", '<path class="f" d="M4 5h16v11h-8.5L7 20v-4H4z"/><path d="M8 9h8M8 12h5"/>'],
  gruppe: [4, "🗂️", '<path class="f" d="M3 6h6l2 2.5h10V19H3z"/><path d="M3 11.5h18"/>'],
  statistik: [5, "📊", '<path class="f" d="M5 12h3.5v8H5zM10.300 5h3.5v15h-3.5zM15.5 9H19v11h-3.5z"/><path d="M3 20h18"/>'],
  werkzeug: [3, "🛠️", '<path class="f" d="M20.5 7.5a5 5 0 0 1-6.700 5.600L7 20a2.100 2.100 0 0 1-3-3l6.900-6.800a5 5 0 0 1 5.600-6.700L13.5 6.5l.7 3.300 3.300.7z"/>'],
  suche: [2, "🔍", '<circle class="f" cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>'],
  palette: [6, "🎨", '<path class="f" d="M12 3a9 9 0 0 0 0 18c1.600 0 2.100-1.100 1.600-2.300-.6-1.400.3-2.5 1.800-2.5H17a4 4 0 0 0 4-4C21 6.900 17 3 12 3z"/><path d="M7.5 13h.01M9 8.5h.01M14 7.5h.01M17.5 10.800h.01"/>'],
  aus: [6, "🚪", '<path d="M12 3v9M6.300 6.800a8 8 0 1 0 11.400 0"/>'],
  hilfe: [2, "❔", '<path d="M8.5 9a3.5 3.5 0 1 1 5.200 3.100c-1.100.6-1.700 1.300-1.700 2.700M12 18.5h.01"/>'],
  filter: [4, "🔽", '<path class="f" d="M4 5h16l-6.200 7.5V19l-3.600-2v-4.5z"/>'],
  tabelle: [4, "☰", '<path d="M4 6h16M4 12h16M4 18h16"/>'],
  kacheln: [4, "▦", '<path class="f" d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z"/>'],
  export: [5, "📤", '<path d="M4 14v6h16v-6M12 15.5V4M8 8l4-4 4 4"/>'],
  laden: [5, "📥", '<path d="M4 14v6h16v-6M12 4v11.5M8 11.5l4 4 4-4"/>'],
  speichern: [5, "💾", '<path class="f" d="M4 4h13l3 3v13H4z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'],
  abfragen: [2, "🌐", '<circle class="f" cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17"/>'],
  kopieren: [4, "📑", '<path class="f" d="M8.5 8.5H20V20H8.5z"/><path d="M15.5 8.5V4H4v11.5h4.5"/>'],
  loeschen: [6, "🗑️", '<path class="f" d="M6 7h12l-1 13H7z"/><path d="M4 7h16M9.5 7V4h5v3M10.5 11v5.5M13.5 11v5.5"/>'],
  ordner: [3, "📁", '<path class="f" d="M3 5.5h6.5l2 2.5H21v11H3z"/>'],
  datei: [4, "📄", '<path class="f" d="M6 3h8l4.5 4.5V21H6z"/><path d="M14 3v4.5h4.5"/>'],
  start: [2, "🏠", '<path class="f" d="M5 10v10.5h14V10l-7-6z"/><path d="m3 11.5 9-7.700 9 7.700"/>'],
  links: [1, "◀", '<path d="m14.5 5-7 7 7 7"/>'],
  rechts: [1, "▶", '<path d="m9.5 5 7 7-7 7"/>'],
};
/** HTML eines Symbols. solo = Schaltfläche ohne Text: bleibt auch bei „Nur Text“ sichtbar. */
function iconHtml(name, solo) {
  const [group, emoji, svg] = ICONS[name];
  return `<span class="ico${solo ? " solo" : ""}" data-em="${emoji}" data-k="${group}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${svg}</svg></span>`;
}
function icon(name, solo) {
  const box = document.createElement("span");
  box.innerHTML = iconHtml(name, solo);
  return box.firstChild;
}
/** Statische Schaltflächen in index.html: data-icon="name" (nach applyI18n aufrufen, das den Text neu setzt). */
function applyIcons(root = document) {
  for (const el of root.querySelectorAll("[data-icon]")) {
    el.querySelector(":scope > .ico")?.remove();
    el.prepend(icon(el.dataset.icon, !el.textContent.trim()));
  }
}
