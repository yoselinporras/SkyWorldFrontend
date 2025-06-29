export const registrarCompra = async (usuarioId: string, vueloId: string) => {
    const response = await fetch("http://localhost:3000/compras", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ usuarioId, vueloId }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Error al registrar la compra");
    }

    return response.json(); // { mensaje: "...", ... }
};
