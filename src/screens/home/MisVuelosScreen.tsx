import { useState } from "react";
import { useUsuario } from "../../hooks/useUsuario";
import { useMisVuelos } from "../../hooks/useMisVuelos";
import avion from "../../assets/avion.png";
import { formatearFechaUTC } from "../../utils/formatoFecha";

const MisVuelosScreen = () => {
    const { usuario, loadingUsuario } = useUsuario();
    const { compras, loading } = useMisVuelos(usuario?._id);
    const [zonaUsuario, setZonaUsuario] = useState("America/Costa_Rica");

    if (loadingUsuario || loading) {
        return <p className="text-center mt-10">Loading your flights...</p>;
    }

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">My Flights</h1>

            {compras.length === 0 ? (
                <p className="text-center text-gray-600">You haven't purchased any flights yet.</p>
            ) : (
                <ul className="space-y-6">
                    {compras.map((compra) => {
                        const vuelo = compra.vueloId;
                        const salidaUsuario = formatearFechaUTC(vuelo.salidaUTC, zonaUsuario);
                        const llegadaUsuario = formatearFechaUTC(vuelo.llegadaUTC, zonaUsuario);
                        const salidaOrigen = formatearFechaUTC(vuelo.salidaUTC, vuelo.origen.zonaHoraria);
                        const llegadaDestino = formatearFechaUTC(vuelo.llegadaUTC, vuelo.destino.zonaHoraria);
                        const fechaCompra = new Date(compra.fechaCompra).toLocaleString("es-CR", { hour12: false });

                        return (
                            <li key={compra._id} className="bg-white/60 backdrop-blur-md shadow-lg rounded-2xl p-6">
                                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                                    {/* Origen */}
                                    <div className="text-left space-y-1 text-blue-900 w-full sm:w-1/3">
                                        <h3 className="text-lg font-bold uppercase">{vuelo.origen.pais}</h3>
                                        <p className="font-medium text-gray-700">{vuelo.origen.aeropuerto}</p>
                                        <p className="text-xs text-gray-500">Salida local: {salidaOrigen}</p>
                                        <p className="text-xs text-gray-500">Tu zona: {salidaUsuario}</p>
                                    </div>

                                    {/* Avión */}
                                    <div className="text-center text-blue-800 w-full sm:w-1/3">
                                        <img src={avion} alt="avion" className="h-[55px] w-auto mx-auto" />
                                        <p className="text-xs text-gray-600 mt-1 font-semibold">
                                            AirWorld #{vuelo.codigo}
                                        </p>
                                        <p className="text-xs text-gray-600 mt-1">Comprado: {fechaCompra}</p>
                                    </div>

                                    {/* Destino */}
                                    <div className="text-right space-y-1 text-blue-900 w-full sm:w-1/3">
                                        <h3 className="text-lg font-bold uppercase">{vuelo.destino.pais}</h3>
                                        <p className="font-medium text-gray-700">{vuelo.destino.aeropuerto}</p>
                                        <p className="text-xs text-gray-500">Llegada destino: {llegadaDestino}</p>
                                        <p className="text-xs text-gray-500">Tu zona: {llegadaUsuario}</p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
};

export default MisVuelosScreen;
