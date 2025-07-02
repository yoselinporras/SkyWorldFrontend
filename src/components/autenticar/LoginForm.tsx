import React from "react";
import { useTranslation } from "react-i18next";

interface LoginFormProps {
  correo: string;
  contrasena: string;
  onCorreoChange: (val: string) => void;
  onContrasenaChange: (val: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const LoginForm = ({
  correo,
  contrasena,
  onCorreoChange,
  onContrasenaChange,
  onSubmit,
}: LoginFormProps) => {
  const { t } = useTranslation("login");

  return (
    <form onSubmit={onSubmit} className="space-y-5 text-left">
      <div>
        <label className="block text-sm font-semibold text-blue-900 mb-1">
          {t("email")}:
        </label>
        <input
          type="email"
          value={correo}
          onChange={(e) => onCorreoChange(e.target.value)}
          required
          maxLength={100}
          inputMode="email"
          className="w-full rounded-md border border-gray-300 p-2 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 focus:outline-none transition"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-blue-900 mb-1">
          {t("password")}:
        </label>
        <input
          type="password"
          value={contrasena}
          onChange={(e) => onContrasenaChange(e.target.value)}
          required
          // minLength={8}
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

export default LoginForm;
