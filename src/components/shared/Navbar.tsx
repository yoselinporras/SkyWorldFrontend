import { useNavigate } from "react-router";
import { useCerrarSesion } from "../../hooks/useCerrarSesion";
import { useTranslation } from "react-i18next";
import logo from "../../assets/logo.png";
import { LogOut } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const { cerrarSesion } = useCerrarSesion();
  const { t,i18n } = useTranslation("navbar");

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="w-full flex items-center justify-between px-6 py-3 bg-white/80 backdrop-blur-md shadow-md">
      {/* Izquierda: Logo + Navegación principal */}
      <div className="flex items-center gap-6">
        <img src={logo} alt="Logo" className="h-10 w-auto" />
        <button
          onClick={() => navigate("/home")}
          className="text-blue-900 font-semibold hover:text-blue-700 transition"
        >
          {t("buy")}
        </button>
        <button
          onClick={() => navigate("/acerca")}
          className="text-blue-900 font-semibold hover:text-blue-700 transition"
        >
          {t("myFlights")}
        </button>
      </div>

      {/* Derecha: Idiomas + Cerrar sesión */}
      <div className="flex items-center gap-3">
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
    </nav>
  );
};

export default Navbar;