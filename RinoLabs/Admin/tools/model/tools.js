import db from "../../../configs/db.js";

export const getLastFive = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, t.marca, i.cantidad
      FROM inventario as i
      INNER JOIN herramientas as t ON t.idArticulo = i.idArticulo
      ORDER BY idArticulo DESC
      LIMIT 5;
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

// Registrar herramienta
export const registerTool = async (data) => {
  try {
    const { name, brand, amount } = data;

    const result = await db.query("CALL InsertarHerramientas(?, ?, ?)", [
      name,
      amount,
      brand,
    ]);

    console.log("HERRAMIENTA REGISTRADA");
  } catch (error) {
    console.log(error);
  }
};

// Actualizar herramienta
export const updateTool = async (data) => {
  try {
    const { itemId, name, brand, amount } = data;

    const sql = `
      UPDATE inventario SET
        nombre = ?, cantidad = ?
      WHERE idArticulo = ?;
    `;

    const sql2 = `
      UPDATE herramientas SET
        marca = ?
      WHERE idArticulo = ?;
    `;

    const result = await db.query(sql, [name, amount, itemId]);

    const result2 = await db.query(sql2, [brand, itemId]);

    console.log("HERRAMIENTA ACTUALIZADA");
  } catch (error) {
    console.log(error);
  }
};

// Eliminar herramienta
export const deleteTool = async (id) => {
  try {
    const [result] = await db.query(
      "DELETE FROM inventario WHERE idArticulo = ?",
      [id]
    );

    console.log("HERRAMIENTA ELIMINADA");
  } catch (error) {
    console.log(error);
  }
};
