import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import LoginForm from "../../components/autenticar/LoginForm";
import OtpForm from "../../components/autenticar/OtpForm";
import { useLogin } from "../../hooks/useLogin";
import logo from "../../assets/logoLetras.png";
import fondo from "../../assets/fondo2.jpg";

export const LoginScreen = () => {
    const [correo, setCorreo] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");
    const [otpCode, setOtpCode] = useState<string>("");

    const { mensaje, mostrarOtp, handleLogin, goToRegister, handleVerifyOtp } = useLogin();

    const { t, i18n } = useTranslation("login");
    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    const onLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleLogin(correo, contrasena);
    };

    const onOtpSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleVerifyOtp(otpCode);
    };

    return (
        <div className="min-h-screen flex items-center justify-center h-screen w-screen overflow-hidden relative bg-cover bg-center" style={{ backgroundImage: `url(${fondo})` }}>
            <div className="fixed top-4 right-4 flex gap-2 z-50">
                <button
                    onClick={() => changeLanguage("es")}
                    className={`px-3 py-1 rounded text-sm font-semibold transition ${i18n.language === "es"
                        ? "bg-blue-900 text-white"
                        : "bg-white text-blue-900 border border-blue-900"
                        }`}
                >
                    {t("spanish")}
                </button>
                <button
                    onClick={() => changeLanguage("en")}
                    className={`px-3 py-1 rounded text-sm font-semibold transition ${i18n.language === "en"
                        ? "bg-blue-900 text-white"
                        : "bg-white text-blue-900 border border-blue-900"
                        }`}
                >
                    {t("english")}
                </button>
            </div>

            <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-2xl space-y-5 text-center relative z-10 bg-white/10 backdrop-blur-lg">
                <div className="flex justify-center mb-4">
                    <img src={logo} alt="Logo" className="h-[120px] w-auto" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2">{t("title")}</h2>
                {!mostrarOtp ? (
                    <>
                        <LoginForm
                            correo={correo}
                            contrasena={contrasena}
                            onCorreoChange={setCorreo}
                            onContrasenaChange={setContrasena}
                            onSubmit={onLoginSubmit}
                        />
                        <button
                            onClick={goToRegister}
                            className="mt-2 text-indigo-600 hover:underline text-sm"
                            type="button"
                        >
                            {t("goToRegister")}
                        </button>
                    </>
                ) : (
                    <OtpForm
                        otpCode={otpCode}
                        onOtpChange={setOtpCode}
                        onSubmit={onOtpSubmit}
                    />
                )}
                {mensaje && <p className="text-sm text-gray-500">{mensaje}</p>}
            </div>
        </div>
    );
};

export default LoginScreen;
