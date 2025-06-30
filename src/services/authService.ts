import type { Usuario } from "../interfaces/Usuario";

const API_URL = "http://localhost:3000/users";

// Interfaces de las respuestas
export interface RegisterResponse {
    message: string;
    qrCode: string;
    secret: string;
}

export interface LoginResponse {
    message: string;
    tempToken: string;
}

export interface VerifyOtpResponse {
    message: string;
    token: string;
}

// Función para manejar la respuesta y errores
async function fetchJson<T>(url: string, options: RequestInit): Promise<T> {
    const res = await fetch(url, options);
    if (!res.ok) {
        // Si el servidor devuelve un status >= 400, lanzamos error
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Error en la solicitud");
    }
    return res.json();
}

// Registrar usuario
export const register = async (
    nombre: string,
    correo: string,
    contrasena: string
): Promise<RegisterResponse> => {
    return fetchJson<RegisterResponse>(`${API_URL}/registrar`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre, correo, contrasena }),
    });
};

// Login
export const login = async (
    correo: string,
    contrasena: string
): Promise<LoginResponse> => {
    return fetchJson<LoginResponse>(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ correo, contrasena }),
    });
};

// Verificar OTP
export const verifyOtp = async (
    tempToken: string,
    otpCode: string
): Promise<VerifyOtpResponse> => {
    return fetchJson<VerifyOtpResponse>(`${API_URL}/verify-otp`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ tempToken, otpCode }),
    });
};

export const getUsuarioPorCorreo = async (correo: string): Promise<Usuario> => {
    const res = await fetch(`${API_URL}/${encodeURIComponent(correo)}`);
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "No se pudo obtener el usuario");
    }
    return res.json();
};


