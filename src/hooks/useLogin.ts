import { useState } from "react";
import { useNavigate } from "react-router";
import { login, verifyOtp } from "../services/authService";
import { useTranslation } from "react-i18next";

export const useLogin = () => {
    const [token, setToken] = useState<string>("");
    const [mensaje, setMensaje] = useState<string>("");
    const [mostrarOtp, setMostrarOtp] = useState<boolean>(false);
    const navigate = useNavigate();
    const { t } = useTranslation("loginMessages");

    const handleLogin = async (correo: string, contrasena: string) => {
        setMensaje(t("starting"));
        try {
            const res = await login(correo, contrasena);
            setToken(res.tempToken); // Guarda en el estado
            localStorage.setItem("token", res.tempToken); // Guarda en localStorage para uso posterior
            localStorage.setItem("correo", correo);
            setMostrarOtp(true); // Muestra el form de OTP
            setMensaje(t("enterOtp"));
        } catch (err) {
            console.error(err);
            setMensaje(t("loginError"));
        }
    };

    const goToRegister = () => {
        navigate("/"); // Redirige al register
    };

    const handleVerifyOtp = async (otpCode: string) => {
        try {
            const otpSinEspacios = otpCode.replace(/\s/g, "");
            await verifyOtp(token, otpSinEspacios);
            setMensaje(t("loginSuccess"));
            navigate("/home"); // Redirige al Home
        } catch (err) {
            console.error(err);
            setMensaje(t("invalidOtp"));
        }
    };

    return {
        mensaje,
        mostrarOtp,
        handleLogin,
        goToRegister,
        handleVerifyOtp
    };
};
