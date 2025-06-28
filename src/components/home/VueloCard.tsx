import type { Vuelo } from "../../interfaces/vuelo";

interface Props {
    vuelo: Vuelo;
    zonaUsuario: string;
}

export const VueloCard = ({ vuelo, zonaUsuario }: Props) => {
    const salida = new Date(vuelo.salidaUTC);
    const llegada = new Date(vuelo.llegadaUTC);

    const salidaUsuario = salida.toLocaleString("es-CR", {
        timeZone: zonaUsuario,
    });

    const llegadaUsuario = llegada.toLocaleString("es-CR", {
        timeZone: zonaUsuario,
    });

    return (
        <div className="border border-black p-4 mb-4">
            <div className="flex justify-between">
                <div>
                    <h3 className="font-bold">Aeropuerto origen</h3>
                    <p>{vuelo.origen.aeropuerto} ({vuelo.origen.pais})</p>
                    <div className="text-sm mt-2">
                        <p><strong>Horario UTC aeropuerto:</strong> {salida.toUTCString()}</p>
                        <p><strong>Horario en tu zona:</strong> {salidaUsuario}</p>
                    </div>
                </div>
                <div className="text-right">
                    <h3 className="font-bold">DESTINO</h3>
                    <p>{vuelo.destino.aeropuerto} ({vuelo.destino.pais})</p>
                    <div className="text-sm mt-2">
                        <p><strong>Horario UTC aeropuerto:</strong> {llegada.toUTCString()}</p>
                        <p><strong>Horario en tu zona:</strong> {llegadaUsuario}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
