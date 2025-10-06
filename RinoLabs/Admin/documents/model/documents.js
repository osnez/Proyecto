import db from "../../../configs/db.js";

export const getUseLog = async () => {
  try {
    const sql = `
      SELECT b.*, u.nombre, u.ap1, u.ap2, l.nombre as nombre_laboratorio, u.foto
      FROM bitacora as b
      INNER JOIN usuarios as u ON u.matricula = b.matricula
      INNER JOIN laboratorios as l ON  l.idLaboratorio = b.idLaboratorio
    `;
    const [result] = await db.query(sql);

    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const getLoanHistory = async () => {
  try {
    const sql = `
      SELECT p.idPrestamo, p.fechaPrestamo, u.matricula,
      u.nombre as nombre_alumno, u.ap1 as ap1_alumno, u.ap2 as ap2_alumno, u.grupo, u.carrera, u.foto,
      a.nombre as nombre_responsable, a.ap1 as ap1_responsable, a.ap2 as ap2_responsable,
      dp.CantidadSolicitada, i.nombre as material, i.idArticulo
      FROM detalleprestamo as dp
      INNER JOIN prestamos as p ON p.idPrestamo = dp.idPrestamo
      INNER JOIN inventario as i ON i.idArticulo = dp.idArticulo
      INNER JOIN usuarios as u ON u.matricula = p.matricula
      INNER JOIN administradores as a ON a.idAdmin = p.idAdmin
    `;

    const sql2 = `SELECT grupo, noPractica, nombrePractica, materia 
                  FROM bitacora WHERE grupo IN (SELECT grupo FROM usuarios);`;

    const [result] = await db.query(sql);
    const [resul2] = await db.query(sql2);

    return [result, resul2];
  } catch (error) {
    console.log(error);
  }
};

export const getSanctionList = async () => {
  try {
    const sql = `
      SELECT u.matricula, u.nombre, u.ap1, u.ap2, u.foto, u.grupo,
      i.nombre as material, s.observacion FROM sanciones as s 
      INNER JOIN usuarios as u ON s.matricula = u.matricula
      INNER JOIN inventario as i ON i.idArticulo = s.idArticulo
    `;
    const [result] = await db.query(sql);

    return [result];
  } catch (error) {
    console.log(error);
  }
};
