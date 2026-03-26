import JatekTer from "./JatekTer.js";

const szuloElem = document.querySelector(".jatekter");
const infoElem = document.querySelector(".info");

const JATEKTER = [" ", " ", " ", " ", " ", " ", " ", " ", " "];
let lepes = 0;

new JatekTer(JATEKTER, lepes, szuloElem, infoElem);