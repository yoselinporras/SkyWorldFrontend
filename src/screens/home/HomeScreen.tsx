import { useEffect, useState } from "react";
import { getVuelos } from "../../services/vueloService";
import { VueloCard } from "../../components/home/VueloCard";
import { ZonaHorariaSelect } from "../../components/shared/ZonaHorariaSelect";
import type { Vuelo } from "../../interfaces/vuelo";

const HomeScreen = () => {
    const [vuelos, setVuelos] = useState<Vuelo[]>([]);
    const [loading, setLoading] = useState(true);
    const [zonaUsuario, setZonaUsuario] = useState<string>("America/Costa_Rica");

    useEffect(() => {
        const cargarVuelos = async () => {
            try {
                const data = await getVuelos();
                setVuelos(data);
            } catch (error) {
                console.error("Error:", error);
            } finally {
                setLoading(false);
            }
        };
        cargarVuelos();
    }, []);

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-4 text-center text-blue-700">Vuelos disponibles</h1>

            <ZonaHorariaSelect zonaSeleccionada={zonaUsuario} onChange={setZonaUsuario} />

            {loading ? (
                <p>Cargando...</p>
            ) : vuelos.length === 0 ? (
                <p>No hay vuelos disponibles.</p>
            ) : (
                vuelos.map((vuelo) => (
                    <VueloCard key={vuelo._id} vuelo={vuelo} zonaUsuario={zonaUsuario} />
                ))
            )}
        </div>
    );
};

export default HomeScreen;