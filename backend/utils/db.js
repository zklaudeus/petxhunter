const mysql = require('mysql2');

// Conexión a la base de datos MySQL en AWS RDS
const connection = mysql.createConnection({
    host: 'petxhunter-database.cf8ckwk4oxde.us-east-2.rds.amazonaws.com', // Cambia esto por tu endpoint RDS
    user: 'admin', // Tu usuario RDS
    password: 'admin123', // Tu contraseña RDS
    database: 'petxhunter', // El nombre de la base de datos
    port: 3306 // Puerto de MySQL (usualmente 3306)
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
