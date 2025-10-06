import db from '../../../configs/db.js';

export const getLastFive = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, f.color, f.material, i.cantidad
      FROM inventario as i
      INNER JOIN muebles as f ON f.idArticulo = i.idArticulo
      ORDER BY idArticulo DESC
      LIMIT 5;
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

// Registrar mueble
export const registerFurniture = async (data) => {
  try {
    const { name, color, material, amount } = data;

    const result = await db.query("CALL InsertarMuebles(?, ?, ?, ?)", [
      name,
      color,
      material,
      amount,
    ]);

    console.log("MUEBLE REGISTRADO");
  } catch (error) {
    console.log(error);
  }
};

// Actualizar mueble
export const updateFurniture = async (data) => {
  try {
    const { itemId, name, color, material, amount } = data;

    const sql = `
      UPDATE inventario SET
        nombre = ?, cantidad = ?
      WHERE idArticulo = ?;
    `;

    const sql2 = `
      UPDATE muebles SET
        color = ?, material = ?
      WHERE idArticulo = ?;
    `;

    const result = await db.query(sql, [name, amount, itemId]);
    const result2 = await db.query(sql2, [color, material, itemId]);

    console.log("MUEBLE ACTUALIZADO");
  } catch (error) {
    console.log(error);
  }
};

// Eliminar mueble
export const deleteFurniture = async (id) => {
  try {
    const [result] = await db.query(
      "DELETE FROM inventario WHERE idArticulo = ?",
      [id]
    );

    console.log("MUEBLE ELIMINADO");
  } catch (error) {
    console.log(error);
  }
};
