export default class Elem {
    #adat;
    #index;

    constructor(adat, index, szuloElem) {
        this.#adat = adat;
        this.#index = index;
        this.szuloElem = szuloElem;

        this.megjelenit();

        this.elem = this.szuloElem.querySelector(".elem:last-child");
        this.elem.addEventListener("click", () => {
            if (this.#adat === " ") {
                const esemeny = new CustomEvent("kivalaszt", {
                    detail: this.#index
                });
                window.dispatchEvent(esemeny);
            }
        });
    }

    megjelenit() {
        const html = `<div class="elem">${this.#adat}</div>`;
        this.szuloElem.insertAdjacentHTML("beforeend", html);
    }
}