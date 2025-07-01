import type { Compra } from "../interfaces/Compra";

const COMPRAS_URL = "http://localhost:3000/compras";

interface CompraPayload {
    usuarioId: string;
    vueloId: string;
}

async function fetchJson<T>(url: string, token: string | null, options?: RequestInit): Promise<T> {
    const res = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options?.headers,
        },
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Error en la solicitud");
    }
    return res.json();
}

// Registrar una compra
export const registrarCompra = async (
    usuarioId: string,
    vueloId: string,
    token: string | null
): Promise<{ code: string }> => {
    const payload: CompraPayload = { usuarioId, vueloId };

    return fetchJson<{ code: string }>(COMPRAS_URL, token, {
        method: "POST",
        body: JSON.stringify(payload),
    });
};


export const getComprasPorUsuario = async (
    usuarioId: string,
    token: string | null
): Promise<Compra[]> => {
    const url = `${COMPRAS_URL}/usuario/${usuarioId}`;
    return fetchJson<Compra[]>(url, token);
};