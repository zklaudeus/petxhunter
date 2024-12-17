// routes/productos.js
const express = require("express");
const db = require("../db"); // Importar la conexión a la base de datos
const router = express.Router();


// Obtener todos los productos
router.get("/", (req, res) => {
    const sql = `
        SELECT productos.*, categorias.nombre AS categoria_nombre 
        FROM productos 
        LEFT JOIN categorias ON productos.categoria_id = categorias.id
    `;
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al obtener productos" });
        }
        res.status(200).json(result);
    });
});

// Obtener un producto específico por ID
router.get("/:id", (req, res) => {
    const { id } = req.params;
    const sql = `
        SELECT productos.*, categorias.nombre AS categoria_nombre 
        FROM productos 
        LEFT JOIN categorias ON productos.categoria_id = categorias.id
        WHERE productos.id = ?
    `;
    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al obtener el producto" });
        }
        if (result.length === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.status(200).json(result[0]);
    });
});

// Crear un nuevo producto
router.post("/", (req, res) => {
    const {
        nombre,
        cantidad_gramos,
        cantidad_ml,
        stock,
        descripcion,
        imagen,
        precio,
        categoria_id
    } = req.body;

    console.log("Datos recibidos:", req.body); // Log para ver el cuerpo de la solicitud

    const sql = `
        INSERT INTO productos 
        (nombre, cantidad_gramos, cantidad_ml, descripcion, precio, stock, imagen, categoria_id) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [nombre, cantidad_gramos, cantidad_ml, descripcion, precio, stock, imagen, categoria_id],
        (err, result) => {
            if (err) {
                console.error("Error al ejecutar la consulta:", err.message); // Log del error SQL
                return res.status(500).json({
                    error: "Error al crear producto",
                    detalle: err.message // Devuelve el detalle del error para depurar
                });
            }
            res.status(201).json({
                message: "Producto creado exitosamente",
                id: result.insertId
            });
        }
    );
});

// Actualizar un producto
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const {
        nombre,
        cantidad_gramos,
        cantidad_ml,
        stock,
        descripcion,
        imagen,
        precio,
        categoria_id
    } = req.body;

    console.log("Datos recibidos:", req.body); // Log para ver el cuerpo de la solicitud

    const sql = `
        UPDATE productos 
        SET nombre = ?, cantidad_gramos = ?, cantidad_ml = ?, descripcion = ?, precio = ?, stock = ?, imagen = ?, categoria_id = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [nombre, cantidad_gramos, cantidad_ml, descripcion, precio, stock, imagen, categoria_id, id],
        (err, result) => {
            if (err) {
                console.error("Error al ejecutar la consulta:", err.message); // Log del error SQL
                return res.status(500).json({
                    error: "Error al actualizar producto",
                    detalle: err.message // Devuelve el detalle del error para depurar
                });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }
            res.status(200).json({
                message: "Producto actualizado exitosamente"
            });
        }
    );
});

// Eliminar un producto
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
