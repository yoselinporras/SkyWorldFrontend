import { useState } from "react";
import { useNavigate } from "react-router";
import { register } from "../services/authService";
import { useTranslation } from "react-i18next";

export const useRegister = () => {
    const [qrCode, setQrCode] = useState<string>("");
    const [mensaje, setMensaje] = useState<string>("");
    const navigate = useNavigate();
    const { t } = useTranslation("hoockRegistrer");

    const handleRegister = async (
        nombre: string,
        correo: string,
        contrasena: string
    ) => {
        setMensaje(t("registering"));

        try {
            const res = await register(nombre, correo, contrasena);
            setQrCode(res.qrCode); // Guarda el QR que nos da el backend
            setMensaje(t("success"));
        } catch (err: any) {
            console.error(t("error"), err);

            if (err.message) {
                setMensaje(err.message);
            } else {
                setMensaje(t("unexpected"));
            }
        }
    };

    const goToLogin = () => {
        navigate("/login"); // Redirige al login
    };

    return {
        qrCode,
        mensaje,
        handleRegister,
        goToLogin,
    };
};
