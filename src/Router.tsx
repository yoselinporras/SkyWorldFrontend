import { BrowserRouter, Route, Routes } from "react-router";
import LoginScreen from "./screens/autenticar/LoginScreen";
import RegisterScreen from "./screens/autenticar/RegistrerScreen";


export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/registrer" element={<RegisterScreen />} />
                <Route path="*" element={<>NO EXISTE LA RUTA</>} />
            </Routes>
        </BrowserRouter>

    );
}