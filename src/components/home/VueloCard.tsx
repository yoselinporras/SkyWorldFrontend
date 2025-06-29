import { useTranslation } from "react-i18next";
import type { Vuelo } from "../../interfaces/vuelo";

interface Props {
    vuelo: Vuelo;
    zonaUsuario: string;
    onComprar: (vuelo: Vuelo) => void;
}

export const VueloCard = ({ vuelo, zonaUsuario, onComprar }: Props) => {
    const salida = new Date(vuelo.salidaUTC);
    const llegada = new Date(vuelo.llegadaUTC);

    const salidaUsuario = salida.toLocaleString("es-CR", {
        timeZone: zonaUsuario,
    });

    const llegadaUsuario = llegada.toLocaleString("es-CR", {
        timeZone: zonaUsuario,
    });

    const { t } = useTranslation("vueloCard");

    return (
        <div className="border border-black p-4 mb-4">
            <div className="flex justify-between">
                <div>
                    <h3 className="font-bold">{t("originAirport")}</h3>
                    <p>{vuelo.origen.aeropuerto} ({vuelo.origen.pais})</p>
                    <div className="text-sm mt-2">
                        <p><strong>{t("departureUTC")}</strong> {salida.toUTCString()}</p>
                        <p><strong>{t("departureLocal")}</strong> {salidaUsuario}</p>
                    </div>
                </div>
                <div className="text-right">
                    <h3 className="font-bold">{t("destination")}</h3>
                    <p>{vuelo.destino.aeropuerto} ({vuelo.destino.pais})</p>
                    <div className="text-sm mt-2">
                        <p><strong>{t("departureUTC")}</strong> {llegada.toUTCString()}</p>
                        <p><strong>{t("departureLocal")}</strong> {llegadaUsuario}</p>
                    </div>
                </div>
            </div>
             <div className="mt-4 text-center">
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    onClick={()=> onComprar(vuelo)}
                >
                    {t("buyTicket")}
                </button>
            </div>
        </div>
    );
};
