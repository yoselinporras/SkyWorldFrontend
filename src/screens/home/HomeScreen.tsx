import { useEffect, useState } from "react";
import { VueloCard } from "../../components/home/VueloCard";
import { ZonaHorariaSelect } from "../../components/shared/ZonaHorariaSelect";
import { useUsuario } from "../../hooks/useUsuario";
import { useVuelos } from "../../hooks/useVuelos";
import { useCompras } from "../../hooks/useCompras";
import { useTranslation } from "react-i18next";
import { useCerrarSesion } from '../../hooks/useCerrarSesion';
import { Navigate } from "react-router";

const HomeScreen = () => {
    const { usuario, loadingUsuario } = useUsuario();
    const { vuelos, loadingVuelos } = useVuelos();
    const [zonaUsuario, setZonaUsuario] = useState("America/Costa_Rica");
    const { compras, loadingCompra } = useCompras();
    const { t } = useTranslation("homeScreen");
    const { cerrarSesion } = useCerrarSesion();

    // if (!loadingUsuario || !usuario) {
    //     cerrarSesion();
    //     return <Navigate to="/login" replace />;
    // }

    return (
        <>
            {/* {!usuario ? "" : cerrarSesion()} */}
            <div className="p-6 max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold mb-4 text-center text-blue-700">{t("availableFlights")}</h1>

                {!loadingUsuario && usuario && (
                    <p className="text-center text-gray-600">{t("welcome")}, {usuario.nombre}</p>
                )}

                <ZonaHorariaSelect zonaSeleccionada={zonaUsuario} onChange={setZonaUsuario} />

                {loadingVuelos ? (
                    <p>{t("loading")}...</p>
                ) : vuelos.length === 0 ? (
                    <p>{t("noFlightsAvailable")}</p>
                ) : (
                    vuelos.map((vuelo) => (
                        <VueloCard key={vuelo._id} vuelo={vuelo} zonaUsuario={zonaUsuario} onComprar={() => compras(usuario?._id!, vuelo._id)} />
                    ))
                )}
                {loadingCompra && <p className="text-blue-500 text-center mt-4">{t("processingPurchase")}</p>}
            </div>
        </>

    );
};

export default HomeScreen;