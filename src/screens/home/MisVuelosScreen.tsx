import { useState } from "react";
import { useUsuario } from "../../hooks/useUsuario";
import { useMisVuelos } from "../../hooks/useMisVuelos";
import { VueloCompradoCard } from "../../components/home/VueloCompradoCard";
import { useTranslation } from "react-i18next";
import fondo from "../../assets/fondo1.jpg";

const MisVuelosScreen = () => {
    const { usuario, loadingUsuario } = useUsuario();
    const { compras, loading } = useMisVuelos(usuario?._id);
    const [zonaUsuario, setZonaUsuario] = useState("America/Costa_Rica");
    const { t } = useTranslation("vueloCard");

    if (loadingUsuario || loading) {
        return <p className="text-center mt-10">{t("loadingFlights")}</p>;
    }

    return (
        <>
            <div className="relative h-[80px] sm:h-[100px] md:h-[120px] lg:h-[140px] xl:h-[160px] mb-8 overflow-hidden shadow-md ">
                <img
                    src={fondo}
                    alt="Banner"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex items-center justify-center text-white text-center px-4">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide drop-shadow-lg">{t("myFlights")}</h1>

                </div>
            </div>
            <div className="p-6 max-w-5xl mx-auto">


                {compras.length === 0 ? (
                    <p className="text-center text-gray-600">{t("noPurchasedFlights")}</p>
                ) : (
                    <ul className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center">
                        {compras.map((compra) => (
                            <VueloCompradoCard key={compra._id} compra={compra} zonaUsuario={zonaUsuario} />
                        ))}
                    </ul>
                )}
            </div>
        </>

    );
};

export default MisVuelosScreen;
