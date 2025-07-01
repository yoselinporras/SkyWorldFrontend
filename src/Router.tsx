import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import LoginScreen from "./screens/autenticar/LoginScreen";
import RegisterScreen from "./screens/autenticar/RegistrerScreen";
import HomeScreen from "./screens/home/HomeScreen";
import Navbar from "./components/shared/Navbar";
import MisVuelosScreen from "./screens/home/MisVuelosScreen";

const AppRoutes = () => {
    const location = useLocation();

    // Rutas con Navbar
    const rutasConNavbar = ["/home", "/misVuelos"];

    const mostrarNavbar = rutasConNavbar.includes(location.pathname);

    return (
        <>
            {mostrarNavbar && <Navbar />}
            <Routes>
                <Route path="/" element={<RegisterScreen />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/home" element={<HomeScreen />} />
                <Route path="/misVuelos" element={<MisVuelosScreen />} />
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