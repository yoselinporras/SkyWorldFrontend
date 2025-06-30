import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import LoginScreen from "./screens/autenticar/LoginScreen";
import RegisterScreen from "./screens/autenticar/RegistrerScreen";
import HomeScreen from "./screens/home/HomeScreen";
import Navbar from "./components/shared/Navbar";

const AppRoutes = () => {
    const location = useLocation();

    // Rutas con Navbar
    const rutasConNavbar = ["/home"];

    const mostrarNavbar = rutasConNavbar.includes(location.pathname);

    return (
        <>
            {mostrarNavbar && <Navbar />}
            <Routes>
                <Route path="/" element={<RegisterScreen />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/home" element={<HomeScreen />} />
                <Route path="*" element={<>NO EXISTE LA RUTA</>} />
            </Routes>
        </>
    );
};



export const Router = () => {
    return (
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    );
}