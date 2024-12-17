// routes/categorias.js
const express = require("express");
const db = require("../db"); // Importar la conexión a la base de datos
const router = express.Router();



// Obtener todas las categorías
router.get('/', (req, res) => {
    const sql = "SELECT * FROM categorias";
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al obtener categorías" });
        }
        res.status(200).json(result);
    });
});

router.put('/:id', (req, res) => {
    const { id } = req.params;
    const sql = `UPDATE categorias SET nombre = ?, imagen = ? WHERE id = ?`;

    const values = [
        req.body.nombre,
        req.body.imagen,
    ];
    db.query(sql, [...values, id], (err, result) => {
        if (err) {
            console.error('Error al actualizar la categoría:', err);
            return res.status(500).json({ error: 'No se pudo actualizar la categoría' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Categoría no encontrada" });
        }
        return res.json({ message: 'Categoría actualizada correctamente' });
    });
});

// Obtener categoría por ID
router.get("/:id", (req, res) => {
    const { id } = req.params;
    const sql = "SELECT * FROM categorias WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al obtener la categoría" });
        }
        if (result.length === 0) {
            return res.status(404).json({ error: "Categoría no encontrada" });
        }
        res.status(200).json(result[0]);
    });
});

module.exports = router;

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