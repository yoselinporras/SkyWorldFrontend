import { useState } from "react";
import { useUsuario } from "../../hooks/useUsuario";
import { useMisVuelos } from "../../hooks/useMisVuelos";
import { VueloCompradoCard } from "../../components/home/VueloCompradoCard";
import { useTranslation } from "react-i18next";

const MisVuelosScreen = () => {
    const { usuario, loadingUsuario } = useUsuario();
    const { compras, loading } = useMisVuelos(usuario?._id);
    const [zonaUsuario, setZonaUsuario] = useState("America/Costa_Rica");
    const { t } = useTranslation("vueloCard");

    if (loadingUsuario || loading) {
        return <p className="text-center mt-10">{t("loadingFlights")}</p>;
    }

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">{t("myFlights")}</h1>

            {compras.length === 0 ? (
                <p className="text-center text-gray-600">{t("noPurchasedFlights")}</p>
            ) : (
                <ul className="space-y-6">
                    {compras.map((compra) => (
                        <VueloCompradoCard key={compra._id} compra={compra} zonaUsuario={zonaUsuario} />
                    ))}
                </ul>
            )}
        </div>
    );
};

export default MisVuelosScreen;
