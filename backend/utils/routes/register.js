const express = require('express');
const bcrypt = require('bcrypt');
const { body, validationResult } = require('express-validator');
const db = require('../db'); // Conexión a la base de datos
const router = express.Router();

// Función para capitalizar nombres y apellidos
const capitalize = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};



// Validaciones del registro
const validarRegistro = () => {
    return [
        body('nombre').trim().notEmpty().isString(),
        body('apellido').trim().notEmpty().isString(),
        body('email').trim().notEmpty().isEmail(),
        body('contraseña').trim().notEmpty().isLength({ min: 8 }),
    ];
};


// Ruta para registrar un nuevo usuario
router.post('/', validarRegistro(), async (req, res) => {
    // Validar errores de express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errores: errors.array() });
    }

    // Extraer datos del cuerpo de la solicitud
    const { nombre, apellido, email, contraseña } = req.body;

    try {
        // Verificar si el correo ya existe y mensaje a el usuario
        const checkEmailQuery = 'SELECT * FROM users WHERE email =?';
        const [results] = await db.promise().query(checkEmailQuery, [email]);

        if (results.length > 0) {
            return res.status(400).json({ mensaje: 'El correo electrónico ya está registrado.' });
        }



        // Capitalizar nombres y apellidos
        const nombreCapitalizado = capitalize(nombre);
        const apellidoCapitalizado = capitalize(apellido);

        const hashedPassword = await bcrypt.hash(contraseña, 10); // Encriptar contraseña
        const insertQuery = `
    INSERT INTO users (nombre, apellido, email, contraseña, rol)
    VALUES (?, ?, ?, ?, 'user')
`;
        await db.promise().query(insertQuery, [nombreCapitalizado, apellidoCapitalizado, email, hashedPassword]);


        // Respuesta exitosa
        res.status(201).json({ mensaje: 'Usuario registrado exitosamente.' });
    } catch (error) {
        console.error('Error en la base de datos:', error);
        res.status(500).json({ mensaje: 'Hubo un error al procesar tu solicitud. Intenta nuevamente.' });
    }
});

module.exports = router;
