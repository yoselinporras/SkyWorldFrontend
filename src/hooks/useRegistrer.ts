import { useState } from "react";
import { useNavigate } from "react-router";
import { register } from "../services/authService";

export const useRegister = () => {
    const [qrCode, setQrCode] = useState<string>("");
    const [mensaje, setMensaje] = useState<string>("");
    const navigate = useNavigate();

    const handleRegister = async (
        nombre: string,
        correo: string,
        contrasena: string
    ) => {
        setMensaje("Registrando...");
        try {
            const res = await register(nombre, correo, contrasena);
            setQrCode(res.qrCode); // Guarda el QR que nos da el backend
            setMensaje("Registro exitoso. Escanea el QR.");
        } catch (err) {
            console.error(err);
            setMensaje("Error al registrar.");
        }
    };

    const goToLogin = () => {
        navigate("/login"); // Redirige al login
    };

    return {
        qrCode,
        mensaje,
        handleRegister,
        goToLogin
    };
};
