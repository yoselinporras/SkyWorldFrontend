import { useTranslation } from "react-i18next";
import type { Vuelo } from "../../interfaces/vuelo";
import avion from "../../assets/avion.png";
import { formatearFechaUTC } from "../../utils/formatoFecha";

interface Props {
    vuelo: Vuelo;
    zonaUsuario: string;
    onComprar: (vuelo: Vuelo) => void;
}

export const VueloCard = ({ vuelo, zonaUsuario, onComprar }: Props) => {
    const salidaUsuario = formatearFechaUTC(vuelo.salidaUTC, zonaUsuario);
    const llegadaUsuario = formatearFechaUTC(vuelo.llegadaUTC, zonaUsuario);

    const salidaOrigen = formatearFechaUTC(vuelo.salidaUTC, vuelo.origen.zonaHoraria);
    const llegadaDestino = formatearFechaUTC(vuelo.llegadaUTC, vuelo.destino.zonaHoraria);

    const { t } = useTranslation("vueloCard");

    return (
        <div className="bg-white/60 backdrop-blur-md shadow-xl rounded-2xl p-6 transition hover:scale-[1.01] hover:shadow-2xl mb-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                {/* Origen */}
                <div className="text-left space-y-1 text-blue-900 w-full sm:w-1/3">
                    <h3 className="text-lg font-bold uppercase">{vuelo.origen.pais}</h3>
                    <p className="font-medium text-gray-700">{vuelo.origen.aeropuerto}</p>
                    <p className="text-xs text-gray-500">
                        {t("originAirport")}: {salidaOrigen}
                    </p>
                    <p className="text-xs text-gray-500">
                        {t("departureLocal")}: {salidaUsuario}
                    </p>
                </div>

                {/* Avión */}
                <div className="text-center text-blue-800 w-full sm:w-1/3">
                    <img src={avion} alt="avion" className="h-[55px] w-auto" />
                    <p className="text-xs text-gray-600 mt-1 font-semibold">
                        {t("AirWorld")} #{vuelo.codigo}
                    </p>
                </div>

                {/* Destino */}
                <div className="text-right space-y-1 text-blue-900 w-full sm:w-1/3">
                    <h3 className="text-lg font-bold uppercase">{vuelo.destino.pais}</h3>
                    <p className="font-medium text-gray-700">{vuelo.destino.aeropuerto}</p>
                    <p className="text-xs text-gray-500">
                        {t("arrivalDestination")}: {llegadaDestino}
                    </p>
                    <p className="text-xs text-gray-500">
                        {t("departureLocal")}: {llegadaUsuario}
                    </p>
                </div>
            </div>

            <div className="w-full h-px bg-blue-100 my-4" />

            <div className="text-center">
                <button
                    className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition font-medium"
                    onClick={() => onComprar(vuelo)}
                >
                    {t("buyTicket")}
                </button>
            </div>
        </div>
    );
};
