import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useRegister } from "../../hooks/useRegistrer";
import RegisterForm from "../../components/autenticar/RegistrerForm";

const RegisterScreen = () => {
  const [nombre, setNombre] = useState<string>("");
  const [correo, setCorreo] = useState<string>("");
  const [contrasena, setContrasena] = useState<string>("");

  const { qrCode, mensaje, handleRegister, goToLogin } = useRegister();
  const { t, i18n } = useTranslation("register");

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleRegister(nombre, correo, contrasena);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="fixed top-4 right-4 flex gap-2 z-50">
        <button
          onClick={() => changeLanguage("es")}
          className={`px-3 py-1 rounded text-sm ${i18n.language === "es" ? "bg-indigo-600 text-white" : "bg-gray-200"
            }`}
        >
          Español
        </button>
        <button
          onClick={() => changeLanguage("en")}
          className={`px-3 py-1 rounded text-sm ${i18n.language === "en" ? "bg-indigo-600 text-white" : "bg-gray-200"
            }`}
        >
          English
        </button>
      </div>
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg space-y-4 text-center">
        <h2 className="text-2xl font-bold">{t("title")}</h2>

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
              {t("goToLogin")}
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
              {t("goToLoginQR")}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default RegisterScreen;
