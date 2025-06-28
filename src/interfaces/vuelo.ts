export interface Vuelo {
    _id: string;
    codigo: string;
    origen: {
        aeropuerto: string;
        pais: string;
        zonaHoraria: string;
    };
    destino: {
        aeropuerto: string;
        pais: string;
        zonaHoraria: string;
    };
    salidaUTC: string;
    llegadaUTC: string;
}