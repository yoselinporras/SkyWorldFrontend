import { useNavigate } from "react-router";
import { useCerrarSesion } from "../../hooks/useCerrarSesion";
import { useTranslation } from "react-i18next";
import logo from "../../assets/logo.png";
import { LogOut, Menu } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const { cerrarSesion } = useCerrarSesion();
  const { t, i18n } = useTranslation("navbar");
  const [menuAbierto, setMenuAbierto] = useState(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md shadow-md px-6 py-3 z-50 relative">
      <div className="flex items-center justify-between">
        {/* Logo + navegación (escondido en móvil) */}
        <div className="flex items-center gap-6">
          <img src={logo} alt="Logo" className="h-10 w-auto" />
          <div className="hidden md:flex gap-4">
            <button
              onClick={() => navigate("/home")}
              className="text-blue-900 font-semibold hover:text-blue-700 transition"
            >
              {t("buy")}
            </button>
            <button
              onClick={() => navigate("/misVuelos")}
              className="text-blue-900 font-semibold hover:text-blue-700 transition"
            >
              {t("myFlights")}
            </button>
          </div>
        </div>

        {/* Menú derecho (idiomas y cerrar sesión) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => changeLanguage("es")}
            className={`px-3 py-1 rounded text-sm font-semibold transition ${i18n.language === "es"
              ? "bg-blue-900 text-white"
              : "bg-white text-blue-900 border border-blue-900"
              }`}
          >
            {t("spanish")}
          </button>
          <button
            onClick={() => changeLanguage("en")}
            className={`px-3 py-1 rounded text-sm font-semibold transition ${i18n.language === "en"
              ? "bg-blue-900 text-white"
              : "bg-white text-blue-900 border border-blue-900"
              }`}
          >
            {t("english")}
          </button>
          <button
            onClick={cerrarSesion}
            title="Cerrar sesión"
            className="text-blue-900 hover:text-red-600 transition"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        {/* Botón hamburguesa visible solo en móvil */}
        <div className="md:hidden">
          <button onClick={() => setMenuAbierto(!menuAbierto)}>
            <Menu className="w-6 h-6 text-blue-900" />
          </button>
        </div>
      </div>

      {/* Menú desplegable en móvil */}
      {menuAbierto && (
        <div className="md:hidden mt-4 flex flex-col gap-3 text-sm bg-white/90 p-4 rounded-lg shadow-lg">
          <button
            onClick={() => {
              navigate("/home");
              setMenuAbierto(false);
            }}
            className="text-blue-900 font-semibold hover:text-blue-700 transition"
          >
            {t("buy")}
          </button>
          <button
            onClick={() => {
              navigate("/acerca");
              setMenuAbierto(false);
            }}
            className="text-blue-900 font-semibold hover:text-blue-700 transition"
          >
            {t("myFlights")}
          </button>
          <button
            onClick={() => changeLanguage("es")}
            className={`rounded text-sm font-semibold transition ${i18n.language === "es"
              ? "bg-blue-900 text-white px-3 py-1"
              : "text-blue-900 border border-blue-900 px-3 py-1"
              }`}
          >
            {t("spanish")}
          </button>
          <button
            onClick={() => changeLanguage("en")}
            className={`rounded text-sm font-semibold transition ${i18n.language === "en"
              ? "bg-blue-900 text-white px-3 py-1"
              : "text-blue-900 border border-blue-900 px-3 py-1"
              }`}
          >
            {t("english")}
          </button>
          <button
            onClick={() => {
              cerrarSesion();
              setMenuAbierto(false);
            }}
            title="Cerrar sesión"
            className="text-blue-900 hover:text-red-600 transition flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" /> {t("logout")}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;