import db from "../../../configs/db.js";

export const getAllLoans = async (id) => {
  try {
    const [result] = await db.query(
      "SELECT idPrestamo, estado, fechaPrestamo FROM prestamos WHERE matricula = ?",
      [id]
    );
    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const getCurrentLoans = async (id) => {
  try {
    const sql = `
      SELECT idPrestamo, estado, fechaPrestamo
      FROM prestamos
      WHERE matricula = ? AND estado = 'Pendiente'
      ORDER BY fechaPrestamo DESC
    `;
    const [result] = await db.query(sql, [id]);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const getLoanDetail = async (id) => {
  try {
    const sql = `
      SELECT p.idPrestamo, i.nombre, dp.CantidadSolicitada
      FROM detalleprestamo as dp
      INNER JOIN inventario as i ON i.idArticulo = dp.idArticulo
      INNER JOIN prestamos as p ON p.idPrestamo = dp.idPrestamo
      WHERE dp.idPrestamo = ?
    `;
    const [result] = await db.query(sql, [id]);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const getLabsAssignament = async (id) => {
  try {
    const sql = `
    SELECT * FROM asignaciones as a
    INNER JOIN laboratorios as l ON l.idLaboratorio = a.idLaboratorio
    WHERE a.matricula = ?
    `;
    const [result] = await db.query(sql, [id]);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const getSanctions = async (id) => {
  try {
    const sql = `
    SELECT i.nombre, s.observacion FROM sanciones as s
    INNER JOIN inventario as i ON i.idArticulo = s.idArticulo
    WHERE s.matricula = ?
    `;
    const [result] = await db.query(sql, [id]);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const registerPractice = async (data) => {
  try {
    const {
      enrollment,
      labId,
      grupo,
      materia,
      practice_number,
      nombrePractica,
      numAlumnos,
    } = data;

    const sql = `
    INSERT INTO bitacora (matricula, idLaboratorio, grupo, materia, noPractica, nombrePractica, noAlumnos) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(sql, [
      enrollment,
      labId,
      grupo,
      materia,
      practice_number,
      nombrePractica,
      numAlumnos,
    ]);

    console.log("PRACTICA REGISTRADA");
  } catch (error) {
    console.log(error);
  }
};
