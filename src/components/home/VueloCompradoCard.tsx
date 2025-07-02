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
    const costo = (Math.random() * (900 - 150) + 150).toFixed(2);

    return (
        <li className="bg-white shadow-lg rounded-xl p-6 flex flex-col justify-between w-full max-w-sm h-[380px]">
            <div className="flex flex-col gap-4 flex-grow">
                <div className="flex justify-between items-start text-blue-900">
                    {/* Origen */}
                    <div className="text-left space-y-1 w-1/2">
                        <h3 className="text-lg font-bold uppercase">{vuelo.origen.pais}</h3>
                        <p className="font-medium text-gray-700">{vuelo.origen.aeropuerto}</p>
                        <p className="text-xs text-gray-500">{t("originAirport")}: {salidaOrigen}</p>
                        <p className="text-xs text-gray-500">{t("departureLocal")}: {salidaUsuario}</p>
                    </div>

                    {/* Llegada */}
                    <div className="text-right space-y-1 w-1/2">
                        <h3 className="text-lg font-bold uppercase">{vuelo.destino.pais}</h3>
                        <p className="font-medium text-gray-700">{vuelo.destino.aeropuerto}</p>
                        <p className="text-xs text-gray-500">{t("arrivalDestination")}: {llegadaDestino}</p>
                        <p className="text-xs text-gray-500">{t("arrivalLocal")}: {llegadaUsuario}</p>
                    </div>
                </div>

                <div className="text-center text-blue-800">
                    <img src={avion} alt="avion" className="h-[45px] w-auto mx-auto" />
                    <p className="text-xs text-gray-600 mt-1 font-semibold">
                        {t("AirWorld")} #{vuelo.codigo}
                    </p>
                    <p className="text-xs text-gray-600">{t("purchasedAt")}: {fechaCompra}</p>

                </div>
            </div>

            {/* simulacion de cod de barras */}
            <div className="w-full h-20 mt-4 bg-[repeating-linear-gradient(90deg,black_0,black_2px,transparent_2px,transparent_4px)] rounded-sm" />

            {/* simulacion deprecio */}
            <div className="text-center mt-4 border-t border-blue-200 pt-2">
                <p className="text-sm text-blue-900 font-semibold">
                    {t("price")}: <span className="text-blue-700">${costo}</span>
                </p>
            </div>
        </li>
    );
};
