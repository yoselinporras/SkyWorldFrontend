import { useState } from "react";
import { useNavigate } from "react-router";
import { login, verifyOtp } from "../services/authService";

export const useLogin = () => {
    const [token, setToken] = useState<string>("");
    const [mensaje, setMensaje] = useState<string>("");
    const [mostrarOtp, setMostrarOtp] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleLogin = async (correo: string, contrasena: string) => {
        setMensaje("Iniciando sesión...");
        try {
            const res = await login(correo, contrasena);
            setToken(res.tempToken); // Guarda en el estado
            localStorage.setItem("token", res.tempToken); // Guarda en localStorage para uso posterior
            setMostrarOtp(true); // Muestra el form de OTP
            setMensaje("Ingresa el OTP generado en tu app");
        } catch (err) {
            console.error(err);
            setMensaje("Error en el login");
        }
    };

    const handleVerifyOtp = async (otpCode: string) => {
        try {
            await verifyOtp(token, otpCode);
            setMensaje("Login exitoso. Redirigiendo...");
            navigate("/home"); // Redirige al Home
        } catch (err) {
            console.error(err);
            setMensaje("OTP inválido");
        }
    };

    return {
        mensaje,
        mostrarOtp,
        handleLogin,
        handleVerifyOtp
    };
};
