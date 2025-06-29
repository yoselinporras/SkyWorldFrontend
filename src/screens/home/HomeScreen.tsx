import { useEffect, useState } from "react";
import { getVuelos } from "../../services/vueloService";
import { VueloCard } from "../../components/home/VueloCard";
import { ZonaHorariaSelect } from "../../components/shared/ZonaHorariaSelect";
import type { Vuelo } from "../../interfaces/vuelo";
import { registrarCompra } from "../../services/compraService";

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

    const handleComprar = async (vuelo: Vuelo) => {
        try {
            //if (!correo) throw new Error("Correo no disponible en localStorage");
            //const usuario = await obtenerUsuarioPorCorreo(correo);
            //await registrarCompra(usuario._id, vuelo._id);
            //alert("Compra realizada con éxito");
        } catch (error) {
            alert("Error al comprar: " + (error as Error).message);
        }
    };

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
                    <VueloCard key={vuelo._id} vuelo={vuelo} zonaUsuario={zonaUsuario} onComprar={handleComprar}/>
                ))
            )}
        </div>
    );
};

export default HomeScreen;