const mysql = require('mysql');
const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "proyecto"
});

conn.connect((error) => {
    if (error) {
        return console.error('error: ' + error.message);
    }
    else console.log("Servidor de Base de Datos corriendo");
});


module.exports = conn;