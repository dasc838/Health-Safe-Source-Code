const conn = require("../../config/serverdb");

module.exports = (app) => {
    app.post('/registro_paciente', (req, res, next) => {
        let query = `INSERT INTO pacientes (Correo_Paciente, Nombre, Contraseña, Fecha_Nacimiento, Género, Foto) VALUES ('${req.body.Correo_Paciente}', '${req.body.Nombre}', '${req.body.Contraseña}', '${req.body.Fecha_Nacimiento}', '${req.body.Género}', '${req.body.Foto}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });

    app.post('/registro_doctor', (req, res, next) => {
        let query = `INSERT INTO doctores (Correo_Doctor, Nombre, Contraseña, Especialidades, PrecioConsulta, FotoPerfil, NumColegiado, Status, Direccion) VALUES ('${req.body.Correo_Doctor}', '${req.body.Nombre}', '${req.body.Contraseña}', '${req.body.Especialidades}', '${req.body.PrecioConsulta}', '${req.body.FotoPerfil}', '${req.body.NumColegiado}', 'D', '${req.body.Direccion}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/seguro_doc', (req, res, next) => {
        let query = `INSERT INTO doctor_seguro (Correo_Doctor, Seguro) VALUES ('${req.body.Correo_Doctor}', '${req.body.Seguro}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/ingreso_cita_paciente', (req, res, next) => {
        let query = `INSERT INTO citas (Correo_Doctor, Correo_Paciente, Fecha, Hora, Motivo, Status) VALUES ('${req.body.Correo_Doctor}', '${req.body.Correo_Paciente}', '${req.body.Fecha}', '${req.body.Hora}', '${req.body.Motivo}', 'N')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/ingreso_condiciones', (req, res, next) => {
        let query = `INSERT INTO condiciones (nombre_condicion, Correo_Paciente) VALUES ('${req.body.nombre_condicion}', '${req.body.Correo_Paciente}')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/confirmacionDoc', (req, res, next) => {
        let query = `UPDATE citas SET Fecha = ('${req.body.Fecha}'), Hora = ('${req.body.Hora}'), Status = 'C' WHERE Correlativo = '${req.body.Correlativo}' and Correo_Doctor = '${req.body.Correo_Doctor}' and Correo_Paciente = '${req.body.Correo_Paciente}'`
        conn.query(query, (error, conf, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/cambioNombre', (req, res, next) => {
        let query = `UPDATE pacientes SET Nombre = ('${req.body.Nombre}') WHERE Correo_Paciente = '${req.body.Correo_Paciente}'`
        conn.query(query, (error, conf, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/cambioContra', (req, res, next) => {
        let query = `UPDATE pacientes SET Contraseña = ('${req.body.Contraseña}') WHERE Correo_Paciente = '${req.body.Correo_Paciente}'`
        conn.query(query, (error, conf, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/login_paciente', (req, res, next) => {
        let query = `SELECT Nombre FROM pacientes WHERE Correo_Paciente = '${req.body.Correo_Paciente}' AND Contraseña = '${req.body.Contraseña}'`;
        conn.query(query, (error, resultado) => {
            if (error) res.status(500).json({status:0, message:"Error al intentar obtener datos"});
            else if (resultado.length > 0) {
                res.json({status: 1, message: "Usuario y password correctos"});
            } else {
                res.json({status: 0, message:"No coincide usuario y password"});
            }
        });
    });

    app.post('/login_doctor', (req, res, next) => {
        let query = `SELECT Nombre, Status FROM doctores WHERE Correo_Doctor = '${req.body.Correo_Doctor}' AND Contraseña = '${req.body.Contraseña}'`;
        conn.query(query, (error, user) => {
            if (error) res.status(500).json({status:0, message:"Error al intentar obtener datos"});
            else if (user.length > 0) {
                res.json({status: 1, message: "Usuario y password correctos", user});
            } else {
                res.json({status: 0, message:"No coincide usuario y password"});
            }
        });
    });

    app.post('/segurosxdoc', (req, resp, next) => {
        let query = `SELECT Seguro FROM doctor_seguro WHERE Correo_Doctor = '${req.body.Correo_Doctor}'`;
        conn.query(query, (error, seguros, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", seguros})
        });
    });
    
    app.get('/especialidades', (req, resp, next) => {
        let query = "SELECT distinct Especialidades FROM doctores";
        conn.query(query, (error, especialidades, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", especialidades})
        });
    });
    app.get('/seguros', (req, resp, next) => {
        let query = "SELECT * FROM seguros";
        conn.query(query, (error, seguros, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", seguros})
        });
    });

    app.get('/infodoctores', (req, resp, next) => {
        let query = "SELECT Correo_Doctor, Nombre, Especialidades FROM doctores";
        conn.query(query, (error, doctores, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", doctores})
        });
    });


    app.post('/doctor', (req, resp, next) => {
        let query = `SELECT Nombre, Correo_Doctor FROM doctores WHERE Especialidades like '%${req.body.Especialidades}' AND Status = 'E' `;
        conn.query(query, (error, Nombre, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", Nombre})
        });
    });
    app.post('/nombreDoctor', (req, resp, next) => {
        let query = `SELECT Nombre FROM doctores WHERE Correo_Doctor = '${req.body.Correo_Doctor}' `;
        conn.query(query, (error, Nombre, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", Nombre})
        });
    });
    app.post('/CitasPaciente', (req, resp, next) => {
        let query = `SELECT Correo_Doctor, Fecha, Hora, Motivo FROM citas WHERE Correo_Paciente = '${req.body.Correo_Paciente}' and Status = 'C' `;
        conn.query(query, (error, citasPac, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", citasPac})
        });
    });
    app.post('/CitasDoctor', (req, resp, next) => {
        let query = `SELECT Correo_Paciente, Fecha, Hora, Motivo FROM citas WHERE Correo_Doctor = '${req.body.Correo_Doctor}' and Status = 'C' `;
        conn.query(query, (error, citasDoc, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", citasDoc})
        });
    });
    app.post('/CitasDoctorNoConf', (req, resp, next) => {
        let query = `SELECT Correlativo, Correo_Paciente AS CorrPac, Fecha, Hora, Motivo, (SELECT Nombre FROM pacientes WHERE Correo_Paciente = CorrPac) AS Nombre FROM citas WHERE Correo_Doctor = '${req.body.Correo_Doctor}' and Status = 'N' `;
        conn.query(query, (error, citasDocNoConf, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", citasDocNoConf})
        });
    });
    app.post('/Cita', (req, resp, next) => {
        let query = `SELECT * FROM citas WHERE Correlativo = '${req.body.Correlativo}' and Correo_Doctor = '${req.body.Correo_Doctor}' and Correo_Paciente = '${req.body.CorrPac}' `;
        conn.query(query, (error, cita, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", cita})
        });
    });
    app.post('/condiciones', (req, resp, next) => {
        let query = `SELECT nombre_condicion FROM condiciones WHERE Correo_Paciente = '${req.body.Correo_Paciente}' `;
        conn.query(query, (error, condiciones, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", condiciones})
        });
    });
    app.post('/user', (req, resp, next) => {
        let query = `SELECT * FROM pacientes WHERE Correo_Paciente = '${req.body.Correo_Paciente}' `;
        conn.query(query, (error, paciente, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", paciente})
        });
    });
    app.post('/user2', (req, resp, next) => {
        let query = `SELECT * FROM doctores WHERE Correo_Doctor = '${req.body.Correo_Doctor}' `;
        conn.query(query, (error, doctor, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se obtuvo informacion satisfactoriamente", doctor})
        });
    });
    app.post('/deleteCond', (req, resp, next) => {
        let query = `DELETE FROM condiciones WHERE nombre_condicion = '${req.body.nombre_condicion}' and Correo_Paciente = '${req.body.Correo_Paciente}' `;
        conn.query(query, (error, condiciones, cols) => {
            if (error) resp.status(500).json({status: 0, message: "Error en conexion a la tabla"});
            else resp.json({status: 1, message: "Se elimino condicion"})
        });
    }); 
    
    app.post('/alerta_condicion', (req, res, next) => {
        let query = `INSERT INTO alertas (alertaUsuario, tipo) VALUES ('${req.body.alertaUsuario}', 'C')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/alerta_especialidad', (req, res, next) => {
        let query = `INSERT INTO alertas (alertaUsuario, tipo) VALUES ('${req.body.alertaUsuario}', 'E')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
    app.post('/alerta_seguro', (req, res, next) => {
        let query = `INSERT INTO alertas (alertaUsuario, tipo) VALUES ('${req.body.alertaUsuario}', 'S')`;
        conn.query(query, (error, filas, col) => {
            if (error) res.status(500).json({status: 0, message: "No se pudo insertar el usuario"});
            else res.json({status:1, message: `Se inserto usuario satisfactoriamente`});
        });
    });
}