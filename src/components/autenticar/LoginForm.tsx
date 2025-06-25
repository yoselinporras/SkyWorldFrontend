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
    <form onSubmit={onSubmit} className="space-y-4 max-w-md mx-auto p-4 border rounded-lg shadow">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          {t("email")}:
        </label>
        <input
          type="email"
          value={correo}
          onChange={(e) => onCorreoChange(e.target.value)}
          required
          className="mt-1 block w-full rounded-lg border border-gray-300 p-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          {t("password")}:
        </label>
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
        {t("submit")}
      </button>
    </form>
  );
};

export default LoginForm;
