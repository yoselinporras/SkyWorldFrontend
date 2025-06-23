import React, { useState } from "react";
import { login, verifyOtp } from "../../services/authService";
import LoginForm from "../../components/autenticar/LoginForm";
import OtpForm from "../../components/autenticar/OtpForm";

const LoginScreen: React.FC = () => {
    const [correo, setCorreo] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");
    const [otpCode, setOtpCode] = useState<string>("");
    const [tempToken, setTempToken] = useState<string>("");
    const [mensaje, setMensaje] = useState<string>("");

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMensaje("Validando credenciales...");
        try {
            const res = await login(correo, contrasena);
            setTempToken(res.tempToken);
            setMensaje("Credenciales válidas. Ingrese el código OTP.");
        } catch (err) {
            console.error(err);
            setMensaje("Credenciales inválidas o error en el servidor.");
        }
    };

    const handleOtp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMensaje("Verificando OTP...");
        try {
            const res = await verifyOtp(tempToken, otpCode);
            localStorage.setItem("token", res.token);
            setMensaje("Autenticación exitosa.");
        } catch (err) {
            console.error(err);
            setMensaje("OTP inválido o expirado.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
                <div style={{ maxWidth: 400, margin: "0 auto" }}>
                    <h2>Login</h2>
                    {!tempToken ? (
                        <LoginForm
                            correo={correo}
                            contrasena={contrasena}
                            onCorreoChange={setCorreo}
                            onContrasenaChange={setContrasena}
                            onSubmit={handleLogin}
                        />
                    ) : (
                        <OtpForm
                            otpCode={otpCode}
                            onOtpChange={setOtpCode}
                            onSubmit={handleOtp}
                        />
                    )}
                    {mensaje && <p>{mensaje}</p>}
                </div>
            </div>
        </div>



    );
};

export default LoginScreen;
