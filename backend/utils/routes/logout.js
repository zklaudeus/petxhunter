const express = require("express");
const { verify } = require("jsonwebtoken");
const { serialize } = require("cookie");

const router = express.Router();
const secretKey = process.env.SECRET_KEY || "jwt-secret-key";

router.get("/", (req, res) => {
    // Obtener token desde cookies
    const { token } = req.cookies;
    if (!token) {
        return res.status(401).json({ error: "No estás autenticado" });
    }

    try {
        // Verificar el token
        const user = verify(token, secretKey);

        // Serializar cookie para eliminar el token
        const serialized = serialize("token", "", {
            httpOnly: true,
            secure: false, // Cambiar a true en producción (HTTPS)
            sameSite: "Lax", // Ajusta según el caso
            MaxAge: 0, // Expiración inmediata para eliminarla
            path: '/', // Especifica el path de la cookie
        });

        // Enviar la cookie eliminada
        res.setHeader("Set-Cookie", serialized);

        return res.json({ message: "Sesión cerrada exitosamente", user });
    } catch (error) {
        console.error("Error al procesar el token:", error.message);
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
});

module.exports = router;
