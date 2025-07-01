import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useRegister } from "../../hooks/useRegistrer";
import RegisterForm from "../../components/autenticar/RegistrerForm";
import logo from "../../assets/logoLetras.png";
import fondo from "../../assets/fondo2.jpg";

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

    <div className="min-h-screen flex items-center justify-center h-screen w-screen overflow-hidden relative bg-cover bg-center" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="fixed top-4 right-4 flex gap-2 z-50">
        <button
          onClick={() => changeLanguage("es")}
          className={`px-3 py-1 rounded text-sm font-semibold transition ${i18n.language === "es" ? "bg-blue-900 text-white"
            : "bg-white text-blue-900 border border-blue-900"
            }`}
        >
           {t("spanish")}
        </button>
        <button
          onClick={() => changeLanguage("en")}
          className={`px-3 py-1 rounded text-sm font-semibold transition ${i18n.language === "en" ? "bg-blue-900 text-white"
            : "bg-white text-blue-900 border border-blue-900"
            }`}
        >
          {t("english")}
        </button>
      </div>
      <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-2xl space-y-5 text-center relative z-10 bg-white/10 backdrop-blur-lg">
        {/* relative z-10 flex items-center justify-center min-h-screen */}
        <div className="flex justify-center mb-4">
          <img src={logo} alt="Logo" className="h-[120px] w-auto" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2">{t("title")}</h2>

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
