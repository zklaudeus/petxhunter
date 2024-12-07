// routes/categorias.js
const express = require("express");
const db = require("../db"); // Importar la conexión a la base de datos
const router = express.Router();

// Obtener todas las categorías
router.get("/", (req, res) => {
    const sql = "SELECT * FROM categorias";
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al obtener categorías" });
        }
        res.status(200).json(result);
    });
});

// Crear nueva categoría
router.post("/", (req, res) => {
    const { nombre } = req.body;
    const sql = "INSERT INTO categorias (nombre) VALUES (?)";
    db.query(sql, [nombre], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al crear categoría" });
        }
        res.status(201).json({ message: "Categoría creada exitosamente" });
    });
});

// Eliminar categoría
router.delete("/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM categorias WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al eliminar categoría" });
        }
        res.status(200).json({ message: "Categoría eliminada exitosamente" });
    });
});
module.exports = router;