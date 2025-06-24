import React, { useState } from "react";
import LoginForm from "../../components/autenticar/LoginForm";
import OtpForm from "../../components/autenticar/OtpForm";
import { useLogin } from "../../hooks/useLogin"; // Asegúrate de que esta ruta sea correcta

export const LoginScreen = () => {
    const [correo, setCorreo] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");
    const [otpCode, setOtpCode] = useState<string>("");

    const { mensaje, mostrarOtp, handleLogin, handleVerifyOtp } = useLogin();

    const onLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleLogin(correo, contrasena);
    };

    const onOtpSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleVerifyOtp(otpCode);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg space-y-4 text-center">
                <h2 className="text-2xl font-bold">Iniciar sesión</h2>
                {!mostrarOtp ? (
                    <LoginForm
                        correo={correo}
                        contrasena={contrasena}
                        onCorreoChange={setCorreo}
                        onContrasenaChange={setContrasena}
                        onSubmit={onLoginSubmit}
                    />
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
