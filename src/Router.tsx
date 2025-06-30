import { BrowserRouter, Route, Routes } from "react-router";
import LoginScreen from "./screens/autenticar/LoginScreen";
import RegisterScreen from "./screens/autenticar/RegistrerScreen";
import HomeScreen from "./screens/home/HomeScreen";
import Navbar from "./components/shared/Navbar";


export const Router = () => {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<RegisterScreen />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/home" element={<HomeScreen />} />
                <Route path="*" element={<>NO EXISTE LA RUTA</>} />
            </Routes>
        </BrowserRouter>
    );
}