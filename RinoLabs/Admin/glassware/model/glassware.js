import db from '../../../configs/db.js';

export const getLastFive = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, c.capacidad, i.cantidad
      FROM inventario as i
      INNER JOIN cristaleria as c ON c.idArticulo = i.idArticulo
      ORDER BY idArticulo DESC
      LIMIT 5;
    `;
    const [result] = await db.query(sql);

    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const registerGlassware = async (data) => {
  try {
    const { name, capacity, amount } = data;

    const result = await db.query("CALL InsertarCristaleria(?, ?, ?)", [
      name,
      amount,
      capacity
    ]);

    console.log("CRISTALERÍA REGISTRADA");
  } catch (error) {
    console.log(error);
  }
};

export const updateGlassware = async (data) => {
  try {
    const { itemId, name, capacity, amount } = data;

    const sql = `
      UPDATE inventario SET
        nombre = ?, cantidad = ?
      WHERE idArticulo = ?;
    `;

    const sql2 = `
      UPDATE cristaleria SET
        capacidad = ?
      WHERE idArticulo = ?;
    `;

    const result = await db.query(sql, [name, amount, itemId]);

    const result2 = await db.query(sql2, [capacity, itemId]);

    console.log("CRISTALERÍA ACTUALIZADA");
  } catch (error) {
    console.log(error);
  }
};

export const deleteGlassware = async (id) => {
  try {
    const [result] = await db.query(
      "DELETE FROM inventario WHERE idArticulo = ?",
      [id]
    );

    console.log("CRISTALERÍA ELIMINADA");
  } catch (error) {
    console.log(error);
  }
};
