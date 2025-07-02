import type { Vuelo } from "./vuelo";

export interface Compra {
    _id: string;
    vueloId: Vuelo;
    fechaCompra: string;
}
