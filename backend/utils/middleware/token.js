// middleware.js

import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

// Puedes usar la misma clave secreta que usas en tu backend para verificar el token
const secretKey = process.env.SECRET_KEY || "jwt-secret-key";

export function middleware(req) {
    const token = req.cookies.get("token"); // Obtener el token de las cookies

    // Verificar si la ruta no es de login ni de registro (que deberían estar abiertas)
    if (req.nextUrl.pathname.startsWith("/login") || req.nextUrl.pathname.startsWith("/register")) {
        return NextResponse.next(); // Continuar si es login o registro
    }

    if (!token) {
        // Si no hay token, redirigir a la página de login
        return NextResponse.redirect(new URL("/login", req.url));
    }

    try {
        // Verificar el token usando jwt
        const decoded = jwt.verify(token, secretKey); // Decodificar el token

        // Añadir la información decodificada al request (esto puede ser útil más tarde)
        req.user = decoded;

        // Verificar si el usuario es admin o no, y redirigir según sea necesario
        if (decoded.isAdmin && req.nextUrl.pathname !== "/dashboard") {
            return NextResponse.redirect(new URL("/dashboard", req.url)); // Redirigir al dashboard si es admin
        } else if (!decoded.isAdmin && req.nextUrl.pathname !== "/") {
            return NextResponse.redirect(new URL("/", req.url)); // Redirigir al inicio si no es admin
        }

        return NextResponse.next(); // Continuar si es válido
    } catch (error) {
        console.error("Token inválido o expirado", error);
        // Si el token es inválido o expiró, redirigir al login
        return NextResponse.redirect(new URL("/login", req.url));
    }
}

// Definir las rutas donde quieres aplicar el middleware
export const config = {
    matcher: ['/dashboard', '/', '/profile'], // Rutas protegidas, puedes agregar más según tus necesidades
};
