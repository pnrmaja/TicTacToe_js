import Elem from "./Elem.js";
import Info from "./Info.js";

export default class JatekTer {
    #lista = [];
    #lepes = 0;

    constructor(lista, lepes, szuloElem, infoElem) {
        this.#lista = lista;
        this.#lepes = lepes;
        this.szuloElem = szuloElem;
        this.info = new Info(infoElem);

        this.info.megjelenit("X");
        this.esemenyKezelo();
        this.megjelenit();
    }

    esemenyKezelo() {
        window.addEventListener("kivalaszt", (event) => {
            if (this.#lista[event.detail] === " ") {
                if (this.#lepes % 2 === 0) {
                    this.#lista[event.detail] = "X";
                    this.info.megjelenit("O");
                } else {
                    this.#lista[event.detail] = "O";
                    this.info.megjelenit("X");
                }

                this.#lepes++;
                this.megjelenit();
            }
        });
    }

    megjelenit() {
        this.szuloElem.innerHTML = "";
        for (let index = 0; index < this.#lista.length; index++) {
            new Elem(this.#lista[index], index, this.szuloElem);
        }
    }
}