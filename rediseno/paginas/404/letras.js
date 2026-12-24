// Letra de cuadros: cada letra son renglones de cinco cuadros escritos en base 32 (de «0» a «v»). Los acentos y la tilde se ponen encima.
const L = {
  A: "ehhvhhh", B: "uhhuhhu", C: "ehggghe", D: "uhhhhhu", E: "vggugg" + "v", F: "vgguggg", G: "ehgnhhf", H: "hhhvhhh", I: "e44444e", J: "72222ic", K: "hikokih", L: "ggggggv", M: "hrllhhh",
  N: "hpljhhh", O: "ehhhhhe", P: "uhhuggg", Q: "ehhhlid", R: "uhhukih", S: "fgge11u", T: "v444444", U: "hhhhhhe", V: "hhhhha4", W: "hhhllla", X: "hha4ahh", Y: "hhha444", Z: "v1248gv",
  a: "00e1fhf", b: "ggmphhu", c: "00egghe", d: "11djhhf", e: "00ehvge", f: "698s888", g: "00fhhf1e", h: "ggmphhh", i: "40c444e", j: "20622" + "ic", k: "889aca9", l: "c44444e", m: "00qllhh",
  n: "00mphhh", o: "00ehhhe", p: "00uhhugg", q: "00djhf11", r: "00mpggg", s: "00ege1u", t: "88s8896", u: "00hhhjd", v: "00hhha4", w: "00hhlla", x: "00ha4ah", y: "00hhhf1e", z: "00v248v",
  0: "ehjlphe", 1: "4c4444e", 2: "eh1248v", 3: "v2421he", 4: "26aiv22", 5: "vgu11he", 6: "68guhhe", 7: "v124888", 8: "ehhehhe", 9: "ehhf12c", "!": "4444404", "¡": "4044444", ".": "00000cc", ",": "00000c48", "-": "000v000", _: "000000v", "?": "eh12404", "¿": "4048gh" + "e"
};
const MARCA = { "\u0301": ["2", "4"], "\u0303": ["9", "m"] }, hechas = new Map();
// Regresa los cuadros de un texto como [columna, renglón, número de letra]; el renglón 0 es la parte alta de las mayúsculas
export function cuadros(t) {
  if (hechas.has(t)) return hechas.get(t); const r = []; let k = 0;
  for (const c of t.normalize("NFC")) { const [base, ...m] = c.normalize("NFD"), f = L[base], pon = (s, y) => { const n = parseInt(s, 32); for (let i = 0; i < 5; i++) if (n >> (4 - i) & 1) r.push([k * 6 + i, y, k]); };
    if (f) { [...f].forEach((s, y) => pon(s, y)); for (const x of m) MARCA[x]?.forEach((s, y) => pon(s, base === base.toUpperCase() ? y - 3 : y - (base === "i" ? 1 : 0))); } k++; }
  const v = { lista: r, ancho: Math.max(0, k * 6 - 1), letras: k }; hechas.set(t, v); return v;
}
