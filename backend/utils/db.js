const mysql = require('mysql2');

// Conexión a la base de datos MySQL en AWS RDS
const connection = mysql.createConnection({
    host: '', // Añadir endpoint RDS
    user: 'admin', // Tu usuario RDS
    password: 'ejemplo', // Tu contraseña RDS
    database: 'petxhunter', // El nombre de la base de datos
    port: 0000 // Puerto de MySQL (usualmente 3306)
});

// Conectar a la base de datos
connection.connect((err) => {
    if (err) {
        console.error('Error al conectar a la base de datos:', err);
        return;
    }
    console.log('Conexión a la base de datos RDS exitosa');
});

module.exports = connection;
