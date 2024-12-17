const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const db = require('../db'); // Importar conexión a base de datos


const secretKey = process.env.SECRET_KEY || "jwt-secret-key";

// Middleware para verificar el token y el rol
const authMiddleware = require("../middleware/middleware");
const adminMiddleware = require("../middleware/admin");
router.use(adminMiddleware);
router.get('/', authMiddleware, (req, res) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ error: "No estás autenticado" });
    }

    try {
        const decoded = jwt.verify(token, secretKey);
        const { id, nombre, apellido, email, isAdmin } = decoded;

        return res.status(200).json({
            user: { id, nombre, apellido, email, isAdmin },

        });
    } catch (error) {
        console.error('Error de autenticación:', error);
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
});

router.get('/dashboard', authMiddleware, adminMiddleware, (req, res) => {
    return res.json({ Status: 'Perfecto' });
});

//obtener todas las categorias
router.get('/categorias', authMiddleware, (req, res) => { // Mantener el middleware para protección
    const sql = "SELECT * FROM categorias";
    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al obtener categorías" });
        }
        res.status(200).json(result);
    });
});




//rutas categorias
router.get('/categorias/:id', authMiddleware, adminMiddleware, (req, res) => {
    const id = req.params.id;
    console.log('ID solicitado:', id);  // Log del ID

    // Validación adicional del ID
    if (!id || isNaN(parseInt(id))) {
        return res.status(400).json({ error: "ID de categoría inválido" });
    }

    const sql = "SELECT * FROM categorias WHERE id = ?";
    db.query(sql, [parseInt(id)], (err, data) => {
        console.log('Error de consulta:', err);  // Log de errores
        console.log('Datos obtenidos:', data);  // Log de datos

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({
                error: "Error interno del servidor",
                detalle: err.message
            });
        }

        if (data.length === 0) {
            return res.status(404).json({
                error: "Categoría no encontrada",
                id: id
            });
        }

        return res.json(data[0]);
    });
});


// Crear nueva categoría
router.post('/categorias', authMiddleware, adminMiddleware, (req, res) => {
    const { nombre, imagen } = req.body;
    const sql = "INSERT INTO categorias (nombre, imagen) VALUES (?, ?)";
    db.query(sql, [nombre, imagen], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al crear categoría" });
        }
        res.status(201).json({
            message: "Categoría creada exitosamente",
            id: result.insertId
        });
    });
});

// Actualizar una categoría existente
router.put('/:id', authMiddleware, adminMiddleware, (req, res) => {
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
        // Check if any row was actually updated
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Categoría no encontrada" });
        }
        return res.json({ message: 'Categoría actualizada correctamente' });
    });
});

// Eliminar categoría
router.delete(":id", authMiddleware, adminMiddleware, (req, res) => {
    const { id } = req.params; // Obtener el id de los parámetros de la URL
    const sql = "DELETE FROM categorias WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error al eliminar categoría" });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Categoría no encontrada" });
        }
        res.status(200).json({ message: "Categoría eliminada exitosamente" });
    });
});


// Rutas para Productos


// Obtener todos los productos
router.get("/", authMiddleware, (req, res) => {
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
router.get("/:id", authMiddleware, adminMiddleware, (req, res) => {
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
router.post("/", authMiddleware, adminMiddleware, (req, res) => {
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
router.put("/:id", authMiddleware, adminMiddleware, (req, res) => {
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
router.delete("/:id", authMiddleware, adminMiddleware, (req, res) => {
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