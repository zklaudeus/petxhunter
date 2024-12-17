const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();
const secretKey = process.env.SECRET_KEY || "jwt-secret-key";

// Login
router.post('/', (req, res) => {
    const { email, contraseña } = req.body;

    if (!email || !contraseña) {
        return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], (err, data) => {
        if (err) {
            console.error("Error en la consulta SQL:", err);
            return res.status(500).json({ error: "Error interno del servidor" });
        }

        if (data.length === 0) {
            return res.status(404).json({ error: "No existe este email" });
        }

        if (data.length > 0) {
            bcrypt.compare(contraseña.toString(), data[0].contraseña, (err, response) => {
                if (err) {
                    console.error("Error al comparar contraseñas:", err);
                    return res.status(500).json({ error: "Error interno del servidor" });
                }

                if (response) {
                    const { id, rol, nombre, apellido, email } = data[0];
                    const isAdmin = rol === "admin";
                    const token = jwt.sign(
                        { id, nombre, apellido, rol, isAdmin, email },
                        secretKey,
                        { expiresIn: "3h" }
                    );

                    res.cookie("token", token, {
                        httpOnly: true,
                        secure: false, // Cambia a true en producción (HTTPS)
                        sameSite: "lax", // Ajusta según tus necesidades
                    });

                    console.log("Usuario autenticado:", { id, nombre, apellido, email, rol, token, isAdmin, });
                    return res.status(200).json({ Status: "Perfecto", token, message: isAdmin ? "isAdmin" : "isUser" });
                } else {
                    return res.status(401).json({ error: "Contraseña inválida" });
                }
            });
        } else {
            return res.status(404).json({ error: "No existe este email" });
        }
    });
});

// Logout
router.get('/logout', (req, res) => {
    res.clearCookie('token');
    return res.status(200).json({ message: "Sesión cerrada exitosamente" });
});

module.exports = router;
