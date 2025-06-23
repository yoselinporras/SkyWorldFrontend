import React, { useState } from "react";
import { register } from "../../services/authService";
import RegisterForm from "../../components/autenticar/RegistrerForm";


const RegisterScreen: React.FC = () => {
    const [nombre, setNombre] = useState<string>("");
    const [correo, setCorreo] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");
    const [qrCode, setQrCode] = useState<string>("");
    const [mensaje, setMensaje] = useState<string>("");

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMensaje("Registrando...");
        try {
            const res = await register(nombre, correo, contrasena);
            setQrCode(res.qrCode);
            setMensaje("Registro exitoso. Escanea el QR.");
        } catch (err) {
            console.error(err);
            setMensaje("Error al registrar.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
                <div style={{ maxWidth: 400, margin: "0 auto" }}>
                    <h2>Registro</h2>
                    <RegisterForm
                        nombre={nombre}
                        correo={correo}
                        contrasena={contrasena}
                        onNombreChange={setNombre}
                        onCorreoChange={setCorreo}
                        onContrasenaChange={setContrasena}
                        onSubmit={handleRegister}
                    />
                    {mensaje && <p>{mensaje}</p>}
                    {qrCode && <img src={qrCode} alt="QR Code" />}
                </div>
            </div>
        </div>


    );
};

export default RegisterScreen;
