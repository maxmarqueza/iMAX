import { maniobra, pinta } from "./camion.js";
export default ({ pon }) => { const m = maniobra({ hasta: 80, pasos: 22 }), T = m.DUR + 3; return (t) => { const u = (t + 1) % T; if (u < m.DUR) pinta(pon, 0, m.en(u)); }; };
