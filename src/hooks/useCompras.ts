import { useState } from "react";
import { useAuthToken } from "./useAuthToken";
import { registrarCompra } from "../services/compraService";

export const useCompras = () => {
    const token = useAuthToken();
    const [loadingCompra, setLoadingCompra] = useState(false);
    const [errorCompra, setErrorCompra] = useState<string | null>(null);
    const [mensajeExito, setMensajeExito] = useState<string | null>(null);

    const compras = async (usuarioId: string, vueloId: string) => {
        if (!token) {
            setErrorCompra("Token de autenticación no disponible.");
            return;
        }

        setLoadingCompra(true);
        setErrorCompra(null);
        setMensajeExito(null);

        try {
            const res = await registrarCompra(usuarioId, vueloId, token);
            setMensajeExito(res.mensaje || "Compra realizada con éxito.");
        } catch (error: any) {
            console.error("Error al comprar tiquete:", error);
            setErrorCompra(error.message || "No se pudo completar la compra.");
        } finally {
            setLoadingCompra(false);
        }
    };

    return {
        compras,
        loadingCompra,
        errorCompra,
        mensajeExito,
    };
};
