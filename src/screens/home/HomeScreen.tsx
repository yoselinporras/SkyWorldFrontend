import { useEffect, useState } from "react";
import { VueloCard } from "../../components/home/VueloCard";
import { ZonaHorariaSelect } from "../../components/shared/ZonaHorariaSelect";
import { useUsuario } from "../../hooks/useUsuario";
import { useVuelos } from "../../hooks/useVuelos";
import { useCompras } from "../../hooks/useCompras";
import { useTranslation } from "react-i18next";
import fondo from "../../assets/fondo3.jpg";

const HomeScreen = () => {
    const { usuario, loadingUsuario } = useUsuario();
    const { vuelos, loadingVuelos } = useVuelos();
    const [zonaUsuario, setZonaUsuario] = useState("America/Costa_Rica");
    const { compras, loadingCompra } = useCompras();
    const { t } = useTranslation("homeScreen");

    return (
        <>
            <div className="relative h-[180px] sm:h-[150px] md:h-[200px] lg:h-[250px] xl:h-[300px] mb-8 overflow-hidden shadow-md ">
                <img
                    src={fondo}
                    alt="Banner"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col items-center justify-end text-white text-center px-4 pb-12">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide drop-shadow-lg">{t("availableFlights")}</h1>
                    {!loadingUsuario && usuario && (
                        <p className="text-lg sm:text-xl mt-2 font-medium drop-shadow-md">{t("welcome")}  <span className="font-semibold">{usuario.nombre}</span></p>
                    )}

                </div>
            </div>
            {/* zona horaria del usuario */}
            <div className="px-5 max-w-5xl mx-auto">
                <ZonaHorariaSelect zonaSeleccionada={zonaUsuario} onChange={setZonaUsuario} />

                {loadingVuelos ? (
                    <p className="text-center text-blue-600">{t("loading")}...</p>
                ) : vuelos.length === 0 ? (
                    <p className="text-center text-gray-500">{t("noFlightsAvailable")}</p>
                ) : (
                    vuelos.map((vuelo) => (
                        <VueloCard
                            key={vuelo._id}
                            vuelo={vuelo}
                            zonaUsuario={zonaUsuario}
                            onComprar={() => compras(usuario?._id!, vuelo._id)}
                        />
                    ))
                )}

                {loadingCompra && (
                    <p className="text-blue-500 text-center mt-4">{t("processingPurchase")}</p>
                )}
            </div>
        </>
    );
};

export default HomeScreen;