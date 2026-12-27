/* Buchlover – Darstellung dieses Arbeitsplatzes: Design, Helligkeit, Farbe und Symbole.
 * Wird im <head> geladen, damit die Seite nie kurz im falschen Aussehen erscheint. Jede Auswahl steht als
 * data-…-Attribut an <html>; die Regeln dazu stehen in themes.css (Farben, Maße) und style.css (Bauteile).
 * data-theme ist immer „light“ oder „dark“ – „auto“ wird hier aufgelöst.
 */
"use strict";
const Theme = (() => {
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  // Auswahl -> [Wert, Bezeichnung, Beschreibung bzw. Farbe]; der erste Wert ist der Standard
  const CHOICES = {
    design: [
      ["modern", "Modern", "dunkle Navigation, ruhige Flächen"],
      ["hell", "Hell", "helle Navigation, viel Weiß"],
      ["klassisch", "Klassisch", "wie bis Version 1.2: Registerkarten oben, Papierton"],
      ["kompakt", "Kompakt", "mehr Zeilen auf kleinen Bildschirmen"],
      ["weich", "Weich", "große Rundungen, große Schaltflächen"],
      ["kontrast", "Hoher Kontrast", "kräftige Linien, größere Schrift"],
    ],
    theme: [["auto", "automatisch"], ["light", "hell"], ["dark", "dunkel"]],
    farbe: [
      ["blau", "Blau", "#1b5fc4"], ["petrol", "Petrol", "#0b7285"], ["gruen", "Grün", "#17734c"],
      ["oliv", "Oliv", "#5f6b1c"], ["orange", "Orange", "#b34a00"], ["rot", "Rot", "#c0241c"],
      ["bordeaux", "Bordeaux", "#9e2339"], ["violett", "Violett", "#6a42b8"], ["mokka", "Mokka", "#79533a"],
      ["graphit", "Graphit", "#44546a"],
    ],
    symbole: [
      ["linie", "Linien"], ["fein", "Fein"], ["kraeftig", "Kräftig"], ["zweifarbig", "Zweifarbig"],
      ["kacheln", "Farbige Kacheln"], ["bunt", "Bunte Symbole"], ["ohne", "Nur Text"],
    ],
  };
  const KEYS = Object.keys(CHOICES);
  function get(key) {
    let v = null;
    try { v = localStorage.getItem("bl." + key); } catch (e) { /* gesperrt */ }
    return CHOICES[key].some((c) => c[0] === v) ? v : CHOICES[key][0][0];
  }
  function apply() {
    for (const key of KEYS) {
      let v = get(key);
      if (key === "theme" && v === "auto") v = system.matches ? "dark" : "light";
      root.setAttribute("data-" + key, v);
    }
    // Titelleiste des Programmfensters (Edge/Chrome im App-Modus) in der Farbe der Navigation
    const meta = document.querySelector('meta[name="theme-color"]');
    const top = document.querySelector("header.top");
    if (meta && top) meta.content = getComputedStyle(top).backgroundColor;
  }
  function set(key, value) {
    try { localStorage.setItem("bl." + key, value); } catch (e) { /* gesperrt */ }
    apply();
  }
  const reset = () => { for (const key of KEYS) set(key, CHOICES[key][0][0]); };
  system.addEventListener("change", apply);
  window.addEventListener("storage", apply);   // Handbuch und weitere Fenster ziehen mit
  window.addEventListener("load", apply);
  apply();
  return { CHOICES, get, set, reset };
})();
