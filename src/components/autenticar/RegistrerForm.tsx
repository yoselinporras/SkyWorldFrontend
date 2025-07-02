import React from "react";
import { useTranslation } from "react-i18next";

interface RegisterFormProps {
  nombre: string;
  correo: string;
  contrasena: string;
  onNombreChange: (val: string) => void;
  onCorreoChange: (val: string) => void;
  onContrasenaChange: (val: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const RegisterForm = ({
  nombre,
  correo,
  contrasena,
  onNombreChange,
  onCorreoChange,
  onContrasenaChange,
  onSubmit,
}: RegisterFormProps) => {
  const { t } = useTranslation("register");

  return (
    <form onSubmit={onSubmit} className="space-y-5 text-left">
      <div>
        <label className="block text-sm font-semibold text-blue-900 mb-1">{t("name")}:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => onNombreChange(e.target.value)}
          required
          pattern="^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,50}$"
          title={t("titleName")}
          maxLength={50}
          className="w-full rounded-md border border-gray-300 p-2 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 focus:outline-none transition"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-blue-900 mb-1">{t("email")}:</label>
        <input
          type="email"
          value={correo}
          onChange={(e) => onCorreoChange(e.target.value)}
          maxLength={100}
          inputMode="email"
          required
          className="w-full rounded-md border border-gray-300 p-2 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 focus:outline-none transition"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-blue-900 mb-1">{t("password")}:</label>
        <input
          type="password"
          value={contrasena}
          onChange={(e) => onContrasenaChange(e.target.value)}
          required
          minLength={8}
          maxLength={100}
          pattern="^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$"
          title={t("titlePassword")}
          className="w-full rounded-md border border-gray-300 p-2 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 focus:outline-none transition"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-900 hover:bg-orange-500 transition-colors duration-300 text-white font-bold py-2 px-4 rounded-lg shadow"
      >
        {t("submit")}
      </button>
    </form>
  );
};

export default RegisterForm;
