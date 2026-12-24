import { grua } from "./grua.js";
export default ({ J }) => { const g = grua({ fig: document.querySelector(".sv__tramo--medida"), J }); return (t) => g.en(t); };
