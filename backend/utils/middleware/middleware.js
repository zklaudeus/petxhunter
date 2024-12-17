// middleware.js
const jwt = require('jsonwebtoken');
const cookie = require('cookie');


const secretKey = process.env.SECRET_KEY || "jwt-secret-key";

// Middleware para verificar el token y el rol
module.exports = (req, res, next,) => {
    const cookies = cookie.parse(req.headers.cookie || '');
    const token = cookies.token;

    // Permitir acceso a rutas públicas
    const publicPaths = ["/login", "/register"];
    if (publicPaths.includes(req.url)) {
        return next();
    }

    if (!token) {
        // Redirigir a login si no hay token
        return res.redirect("/login");
    } console.log(req.url);

    try {
        // Decodificar y verificar el token
        const decoded = jwt.verify(token, secretKey);


        next();
    } catch (error) {
        console.error("Token inválido o expirado:", error);
        return res.redirect("/login");
    }
};

// Middleware para verificar si es administrador
