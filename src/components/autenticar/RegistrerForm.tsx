import React from "react";

interface RegisterFormProps {
    nombre: string;
    correo: string;
    contrasena: string;
    onNombreChange: (val: string) => void;
    onCorreoChange: (val: string) => void;
    onContrasenaChange: (val: string) => void;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
    nombre,
    correo,
    contrasena,
    onNombreChange,
    onCorreoChange,
    onContrasenaChange,
    onSubmit
}) => (
    <form onSubmit={onSubmit} className="space-y-4">
        <div>
            <label className="block text-sm font-medium text-gray-700">Nombre:</label>
            <input
                type="text"
                value={nombre}
                onChange={(e) => onNombreChange(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 p-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700">Correo:</label>
            <input
                type="email"
                value={correo}
                onChange={(e) => onCorreoChange(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 p-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña:</label>
            <input
                type="password"
                value={contrasena}
                onChange={(e) => onContrasenaChange(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 p-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
        </div>
        <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 p-2 text-white hover:bg-indigo-700"
        >
            Registrar
        </button>
    </form>
);

export default RegisterForm;
