const express = require('express');
const jwt = require('jsonwebtoken');
const cookie = require('cookie');
const router = express.Router();
const secretKey = process.env.SECRET_KEY || "jwt-secret-key";
const authMiddleware = require("../middleware/middleware.js");

router.get('/me', authMiddleware, (req, res) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ error: "No estás autenticado" });
    }

    try {
        const decoded = jwt.verify(token, secretKey);

        // Filtrar información sensible
        const { id, nombre, apellido, email, isAdmin } = decoded;

        return res.status(200).json({
            user: { id, nombre, apellido, email, isAdmin }

        });
    } catch (error) {
        console.error('Error de autenticación:', error);
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
});

module.exports = router;
