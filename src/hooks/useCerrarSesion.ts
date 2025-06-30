import { useNavigate } from "react-router";

export const useCerrarSesion = () => {
    const navigate = useNavigate();

    const cerrarSesion = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("correo");
        navigate("/login");
    };

    return { cerrarSesion };
};
