import { entra } from "./camion.js";
export default ({ pon }) => (t) => { entra(pon, (t + .5) % 26, { desde: 70 }); };
