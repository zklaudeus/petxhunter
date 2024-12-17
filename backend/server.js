// server.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

// Rutas
const registerRoutes = require("./utils/routes/register");
const loginRoutes = require("./utils/routes/login");
const authRoutes = require("./utils/routes/auth");
const categoriasRoutes = require("./utils/routes/categorias");
const productosRoutes = require("./utils/routes/productos");
const dashboardRoutes = require("./utils/routes/dashboard");
const perfilRoutes = require("./utils/routes/perfil")
const logoutRoutes = require("./utils/routes/logout");
const adminMiddleware = require("./utils/middleware/admin");


const app = express();
const PORT = process.env.PORT || 8000;

// Configuración de CORS
const corsOptions = {
    origin: "http://localhost:3000", // URL del frontend
    credentials: true, // Permitir credenciales (cookies)
    methods: ["GET", "POST", "PUT", "DELETE"], // Métodos permitidos
    allowedHeaders: ["Content-Type", "Authorization"], // Encabezados permitidos
    preflightContinue: false,
    optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));

// Otros middlewares
app.use(morgan("dev")); // Log de solicitudes
app.use(bodyParser.json()); // Parseo de JSON
app.use(cookieParser()); // Parseo de cookies

// Rutas
app.use("/api/users/register", registerRoutes);
app.use("/api/users/login", loginRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/categorias", categoriasRoutes,);
app.use("/api/productos", productosRoutes);
app.use("/api/perfil", perfilRoutes);
app.use("/api/logout", logoutRoutes);

// Ruta para el dashboard
app.use('/api/dashboard', adminMiddleware, dashboardRoutes,);


// Manejo de errores global
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Algo salió mal." });
});

// Inicialización del servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
