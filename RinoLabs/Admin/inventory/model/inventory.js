import db from "../../../configs/db.js";

//#region CONTEO DE TOTALES
export const countReactives = async () => {
  try {
    const sql = `
      SELECT COUNT(*) as total FROM inventario as i
      INNER JOIN reactivos as r ON i.idArticulo = r.idArticulo
    `;
    const [result] = await db.query(sql);
    return result[0];
  } catch (error) {
    console.log(error);
  }
};
export const countGlassware = async () => {
  try {
    const sql = `
      SELECT COUNT(*) as total FROM inventario as i
      INNER JOIN cristaleria as r ON i.idArticulo = r.idArticulo
    `;
    const [result] = await db.query(sql);
    return result[0];
  } catch (error) {
    console.log(error);
  }
};
export const countTools = async () => {
  try {
    const sql = `
      SELECT COUNT(*) as total FROM inventario as i
      INNER JOIN herramientas as r ON i.idArticulo = r.idArticulo
    `;
    const [result] = await db.query(sql);
    return result[0];
  } catch (error) {
    console.log(error);
  }
};
export const countMachinery = async () => {
  try {
    const sql = `
      SELECT COUNT(*) as total FROM inventario as i
      INNER JOIN maquinaria as r ON i.idArticulo = r.idArticulo
    `;
    const [result] = await db.query(sql);
    return result[0];
  } catch (error) {
    console.log(error);
  }
};
export const countFurniture = async () => {
  try {
    const sql = `
      SELECT COUNT(*) as total FROM inventario as i
      INNER JOIN muebles as r ON i.idArticulo = r.idArticulo
    `;
    const [result] = await db.query(sql);
    return result[0];
  } catch (error) {
    console.log(error);
  }
};

//#endregion

export const mostRequested = async () => {
  try {
    const sql = `
      SELECT i.nombre, COUNT(dp.idArticulo) AS solicitudes
      FROM inventario as i
      INNER JOIN detalleprestamo as dp ON dp.idArticulo = i.idArticulo
      GROUP BY i.nombre
      ORDER BY solicitudes DESC
      LIMIT 5;
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const totalSanctions = async () => {
  try {
    const sql = `
      SELECT COUNT (DISTINCT matricula) as total FROM sanciones
    `;
    const [result] = await db.query(sql);
    return result[0];
  } catch (error) {
    console.log(error);
  }
};

export const getLoans = async (data) => {
  try {
    const sql = `
      SELECT u.matricula, u.nombre, u.ap1, u.ap2, u.foto,
      p.idPrestamo, p.estado
      FROM prestamos as p
      INNER JOIN usuarios as u ON p.matricula = u.matricula
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const getLoanDetail = async (id) => {
  try {
    const sql = `
      SELECT p.idPrestamo, i.idArticulo, i.nombre, dp.CantidadSolicitada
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

export const registerLoan = async (data) => {
  try {
    const { enrollment, articles } = data;

    console.log(JSON.stringify(articles));
    const result = await db.query("CALL InsertarPrestamo(?, ?)", [
      enrollment,
      JSON.stringify(articles),
    ]);

    console.log("PRESTAMO SOLICITADO");
  } catch (error) {
    console.log(error);
  }
};

export const approveLoan = async (data) => {
  try {
    const { idLoan, idAdmin } = data;

    const result = await db.query("CALL AprobarPrestamo(?,?)", [
      idLoan,
      idAdmin,
    ]);

    console.log("PRESTAMO APROBADO");
  } catch (error) {
    console.log(error);
  }
};

export const cancelLoan = async (data) => {
  try {
    const { idLoan, idAdmin } = data;

    const result = await db.query("CALL CancelarPrestamo(?, ?)", [
      idLoan,
      idAdmin,
    ]);
    console.log("PRESTAMO CANCELADO");
  } catch (error) {
    console.log(error);
  }
};

export const returnLoan = async (data) => {
  try {
    const { loanId, itemId } = data;
    const result = await db.query("CALL RegresarPrestamo(?, ?)", [
      loanId,
      itemId,
    ]);
    console.log("ARTICULO DEVUELTO");
  } catch (error) {
    console.log(error);
  }
};

export const registerSanction = async (data) => {
  try {
    const { loanId, enrollment, itemId, amount, observation } = data;

    const result = await db.query("CALL InsertarSancion(?, ?, ?, ?, ?)", [
      loanId,
      enrollment,
      itemId,
      amount,
      observation,
    ]);
    console.log("SANCION REGISTRADA");
  } catch (error) {
    console.log(error);
  }
};

export const getSanctionsList = async () => {
  try {
    const sql = `
      SELECT s.matricula, u.nombre, u.ap1, u.ap2, u.foto, i.nombre as material ,s.observacion, s.fecha, s.idArticulo
      FROM sanciones as s
      INNER JOIN inventario as i ON i.idArticulo = s.idArticulo
      INNER JOIN usuarios as u ON s.matricula = u.matricula
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const deleteSanction = async (data) => {
  try {
    const { enrollment, itemId } = data;
    const result = await db.query(
      "DELETE FROM sanciones WHERE matricula = ? AND idArticulo = ?",
      [enrollment, itemId]
    );

    console.log("SANCION ELIMINADA");
  } catch (error) {
    console.log(error);
  }
};
