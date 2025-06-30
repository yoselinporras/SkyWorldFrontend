import { useEffect, useState } from "react";
import type { Usuario } from "../interfaces/Usuario";
import { getUsuarioPorCorreo } from "../services/authService";

export const useUsuario = () => {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [loadingUsuario, setLoadingUsuario] = useState(true);

    useEffect(() => {
        const correo = localStorage.getItem("correo");
        if (!correo) return;

        const fetchUsuario = async () => {
            try {
                const user = await getUsuarioPorCorreo(correo);
                setUsuario(user);
            } catch (error) {
                console.error("Error al cargar usuario:", error);
            } finally {
                setLoadingUsuario(false);
            }
        };

        fetchUsuario();
        console.log(usuario);

    }, []);

    return { usuario, loadingUsuario };
};
