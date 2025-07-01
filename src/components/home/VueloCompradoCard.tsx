import { formatearFechaUTC } from "../../utils/formatoFecha";
import avion from "../../assets/avion.png";
import type { FC } from "react";
import { useTranslation } from "react-i18next";
import type { Compra } from "../../interfaces/Compra";

interface Props {
    compra: Compra;
    zonaUsuario: string;
}

export const VueloCompradoCard: FC<Props> = ({ compra, zonaUsuario }) => {
    const { t } = useTranslation("vueloCard");
    const vuelo = compra.vueloId;

    const salidaUsuario = formatearFechaUTC(vuelo.salidaUTC, zonaUsuario);
    const llegadaUsuario = formatearFechaUTC(vuelo.llegadaUTC, zonaUsuario);
    const salidaOrigen = formatearFechaUTC(vuelo.salidaUTC, vuelo.origen.zonaHoraria);
    const llegadaDestino = formatearFechaUTC(vuelo.llegadaUTC, vuelo.destino.zonaHoraria);
    const fechaCompra = new Date(compra.fechaCompra).toLocaleString("es-CR", { hour12: false });

    return (
        <li className="bg-white/60 backdrop-blur-md shadow-lg rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                {/* Origen */}
                <div className="text-left space-y-1 text-blue-900 w-full sm:w-1/3">
                    <h3 className="text-lg font-bold uppercase">{vuelo.origen.pais}</h3>
                    <p className="font-medium text-gray-700">{vuelo.origen.aeropuerto}</p>
                    <p className="text-xs text-gray-500">{t("originAirport")}: {salidaOrigen}</p>
                    <p className="text-xs text-gray-500">{t("departureLocal")}: {salidaUsuario}</p>
                </div>

                {/* Avión */}
                <div className="text-center text-blue-800 w-full sm:w-1/3">
                    <img src={avion} alt="avion" className="h-[55px] w-auto mx-auto" />
                    <p className="text-xs text-gray-600 mt-1 font-semibold">
                        {t("AirWorld")} #{vuelo.codigo}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">{t("purchasedAt")}: {fechaCompra}</p>
                </div>

                {/* Destino */}
                <div className="text-right space-y-1 text-blue-900 w-full sm:w-1/3">
                    <h3 className="text-lg font-bold uppercase">{vuelo.destino.pais}</h3>
                    <p className="font-medium text-gray-700">{vuelo.destino.aeropuerto}</p>
                    <p className="text-xs text-gray-500">{t("arrivalDestination")}: {llegadaDestino}</p>
                    <p className="text-xs text-gray-500">{t("arrivalLocal")}: {llegadaUsuario}</p>
                </div>
            </div>
        </li>
    );
};
