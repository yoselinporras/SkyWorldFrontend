import type { Vuelo } from "./vuelo";

export interface Compra {
    _id: string;
    vueloId: Vuelo; // poblado desde backend
    fechaCompra: string;
}
