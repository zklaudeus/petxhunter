const jwt = require("jsonwebtoken");
const cookie = require("cookie");

const secretKey = process.env.SECRET_KEY || "jwt-secret-key";

const adminMiddleware = (req, res, next) => {
    try {
        // Asegurarse de que headers.cookie esté definido
        const cookies = req.headers.cookie ? cookie.parse(req.headers.cookie) : {};
        const token = cookies.token;

        if (!token) {
            return res.status(401).json({ error: "No estás autenticado" });
        }

        const decoded = jwt.verify(token, secretKey);

        // Verificar rol
        if (decoded.rol !== "admin") {
            return res.status(403).json({ error: "Acceso denegado, necesitas ser administrador" });
        }

        req.user = decoded; // Guardar datos del usuario en la solicitud
        next();
    } catch (err) {
        console.error("Error en adminMiddleware:", err.message);
        return res.status(403).json({ error: "No tienes permiso para acceder a esta ruta" });
    }
};

module.exports = adminMiddleware;
