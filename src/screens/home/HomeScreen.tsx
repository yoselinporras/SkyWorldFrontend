import { useState } from "react";
import { VueloCard } from "../../components/home/VueloCard";
import { ZonaHorariaSelect } from "../../components/shared/ZonaHorariaSelect";
import { useUsuario } from "../../hooks/useUsuario";
import { useVuelos } from "../../hooks/useVuelos";
import { useCompras } from "../../hooks/useCompras";

const HomeScreen = () => {
    const { usuario, loadingUsuario } = useUsuario();
    const { vuelos, loadingVuelos } = useVuelos();
    const [zonaUsuario, setZonaUsuario] = useState("America/Costa_Rica");
    const {compras, loadingCompra,errorCompra, mensajeExito}=useCompras();


    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-4 text-center text-blue-700">Vuelos disponibles</h1>


            {!loadingUsuario && usuario && (
                <p className="text-center text-gray-600">Bienvenida, {usuario.nombre}</p>
            )}

            <ZonaHorariaSelect zonaSeleccionada={zonaUsuario} onChange={setZonaUsuario} />

            {loadingVuelos ? (
                <p>Cargando...</p>
            ) : vuelos.length === 0 ? (
                <p>No hay vuelos disponibles.</p>
            ) : (
                vuelos.map((vuelo) => (
                    <VueloCard key={vuelo._id} vuelo={vuelo} zonaUsuario={zonaUsuario} onComprar={()=>compras(usuario?._id!, vuelo._id)} />
                ))
            )}
             {loadingCompra && <p className="text-blue-500 text-center mt-4">Procesando compra...</p>}
            {errorCompra && <p className="text-red-500 text-center mt-4">{errorCompra}</p>}
            {mensajeExito && <p className="text-green-600 text-center mt-4">{mensajeExito}</p>}
        </div>
    );
};

export default HomeScreen;