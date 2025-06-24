import React, { useState } from "react";
import { useRegister } from "../../hooks/useRegistrer";
import RegisterForm from "../../components/autenticar/RegistrerForm";

const RegisterScreen = () => {
    const [nombre, setNombre] = useState<string>("");
    const [correo, setCorreo] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");

    const { qrCode, mensaje, handleRegister, goToLogin } = useRegister();

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleRegister(nombre, correo, contrasena);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg space-y-4 text-center">
                <h2 className="text-2xl font-bold">Registro</h2>
                {mensaje && <p className="text-sm text-gray-500">{mensaje}</p>}

                {!qrCode ? (
                    <>
                        <RegisterForm
                            nombre={nombre}
                            correo={correo}
                            contrasena={contrasena}
                            onNombreChange={setNombre}
                            onCorreoChange={setCorreo}
                            onContrasenaChange={setContrasena}
                            onSubmit={onSubmit}
                        />
                        <button
                            onClick={goToLogin}
                            className="mt-2 text-indigo-600 hover:underline text-sm"
                            type="button"
                        >
                            ¿Ya tienes cuenta? Inicia sesión aquí
                        </button>
                    </>
                ) : (
                    <>
                        <div className="flex justify-center">
                            <img src={qrCode} alt="QR Code" className="w-48 h-48" />
                        </div>
                        <button
                            onClick={goToLogin}
                            className="mt-4 w-full rounded bg-indigo-600 p-2 text-white hover:bg-indigo-700"
                        >
                            Ir a Login
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default RegisterScreen;
