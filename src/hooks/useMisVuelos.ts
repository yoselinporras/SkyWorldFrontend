import { useEffect, useState } from "react";
import { getComprasPorUsuario } from "../services/compraService";
import type { Compra } from "../interfaces/Compra";
import { useAuthToken } from "./useAuthToken";

export const useMisVuelos = (usuarioId?: string) => {
    const token = useAuthToken();
    const [compras, setCompras] = useState<Compra[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCompras = async () => {
            if (!usuarioId || !token) return;

            try {
                const data = await getComprasPorUsuario(usuarioId, token);
                setCompras(data);
            } catch (error) {
                console.error("Error al cargar las compras del usuario:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCompras();
    }, [usuarioId, token]);

    return {
        compras,
        loading
    };
};
