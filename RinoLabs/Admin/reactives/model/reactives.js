import db from "../../../configs/db.js";

export const getLastFive = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, r.unidad, r.nivel, r.tipo, i.cantidad
      FROM inventario as i
      INNER JOIN reactivos as r ON r.idArticulo = i.idArticulo
      ORDER BY idArticulo DESC
      LIMIT 5;
    `;
    const [result] = await db.query(sql);

    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const registerReactive = async (data) => {
  try {
    const { name, capacity, unit, level, type, amount } = data;

    const result = await db.query(
      "CALL InsertarReactivo(?, ?, ?, ?, ?, ?)",
      [name, amount, capacity, unit, type, level]
    );

    console.log("REACTIVO REGISTRADO");
  } catch (error) {
    console.log(error);
  }
};

export const updateReactive = async (data) => {
  try {
    const { itemId, name, capacity, unit, level, type, amount } = data;

    const sql = `
      UPDATE inventario SET
        nombre = ?, cantidad = ?
      WHERE idArticulo = ?;
    `;

    const sql2 = `
      UPDATE reactivos SET
        capacidad = ?,
        unidad = ?,
        tipo = ?,
        nivel = ?
      WHERE idArticulo = ?;
      `;

    const result = await db.query(sql, [name, amount, itemId]);

    const result2 = await db.query(sql2, [capacity, unit, type, level, itemId]);

    console.log("REACTIVO ACTUALIZADO");
  } catch (error) {
    console.log(error);
  }
};

export const deleteReactive = async (id) => {
  try {
    const [result] = await db.query(
      "DELETE FROM inventario WHERE idArticulo = ?",
      [id]
    );

    console.log("RAEACTIVO ELIMINADO");
  } catch (error) {
    console.log(error);
  }
};
