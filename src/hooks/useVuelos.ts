import { useEffect, useState } from "react";
import { getVuelos } from "../services/vueloService";
import type { Vuelo } from "../interfaces/vuelo";
import { useAuthToken } from "./useAuthToken";

export const useVuelos = () => {
    const [vuelos, setVuelos] = useState<Vuelo[]>([]);
    const [loadingVuelos, setLoadingVuelos] = useState(true);
    const token = useAuthToken();

    useEffect(() => {
        const fetchVuelos = async () => {
            try {
                if (!token) return;
                const data = await getVuelos(token);
                setVuelos(data);
            } catch (error) {
                console.error("Error al cargar vuelos:", error);
            } finally {
                setLoadingVuelos(false);
            }
        };

        fetchVuelos();
    }, [token]);

    return { vuelos, loadingVuelos };
};
