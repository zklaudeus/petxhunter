// routes/productos.js
const express = require("express");
const db = require("../db"); // Importar la conexión a la base de datos
const router = express.Router();

// Obtener todos los productos
router.get("/", (req, res) => {
    const sql = "SELECT * FROM productos";
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al obtener productos" });
        }
        res.status(200).json(result);
    });
});

// Crear nuevo producto
router.post("/", (req, res) => {
    const { nombre, descripcion, precio, categoria_id, cantidad } = req.body;
    const sql = "INSERT INTO productos (nombre, descripcion, precio, categoria_id, cantidad) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [nombre, descripcion, precio, categoria_id, cantidad], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al crear producto" });
        }
        res.status(201).json({ message: "Producto creado exitosamente" });
    });
});

// Actualizar cantidad de producto (descontar unidades)
router.put("/cantidad/:id", (req, res) => {
    const { id } = req.params;
    const { cantidad } = req.body;
    const sql = "UPDATE productos SET cantidad = cantidad - ? WHERE id = ?";
    db.query(sql, [cantidad, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al actualizar cantidad" });
        }
        res.status(200).json({ message: "Cantidad actualizada exitosamente" });
    });
});

// Eliminar producto
router.delete("/:id", (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM productos WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al eliminar producto" });
        }
        res.status(200).json({ message: "Producto eliminado exitosamente" });
    });
});

module.exports = router;
