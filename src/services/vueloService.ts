import type { Vuelo } from "../interfaces/vuelo";

const API_URL = "http://localhost:3000/vuelos";


// Función para manejar la respuesta y errores
async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(url, options);
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Error en la solicitud");
    }
    return res.json();
}

// Obtener todos los vuelos
export const getVuelos = async (): Promise<Vuelo[]> => {
    return fetchJson<Vuelo[]>(API_URL, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
};

