const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// Importamos las rutas
const register = require('./utils/routes/register'); // Ruta correcta si está en /utils/routes
const login = require('./utils/routes/login');//ruta de login
const categoriasRoutes = require("./utils/routes/categorias");
const productosRoutes = require("./utils/routes/productos")

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware para habilitar CORS
app.use(cors({
    origin: 'http://localhost:3000',  // Permite solicitudes solo desde el frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],  // Permite el header Content-Type
}));

// Permitir solicitudes OPTIONS (solicitudes preflight)
app.options('*', cors()); // Habilita CORS para las solicitudes OPTIONS

// Middleware para poder leer JSON
app.use(bodyParser.json());

// Definir las rutas
app.use('/api/users/register', register);
app.use('/api/users/login', login);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/productos", productosRoutes);

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Algo salió mal.' });
});

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
