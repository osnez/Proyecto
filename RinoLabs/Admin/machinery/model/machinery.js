import db from "../../../configs/db.js";


export const getLastFive = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, m.marca, m.modelo, m.noSerie, i.cantidad
      FROM inventario as i
      INNER JOIN maquinaria as m ON m.idArticulo = i.idArticulo
      ORDER BY idArticulo DESC
      LIMIT 5;
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

// Registrar maquinaria
export const registerMachinery = async (data) => {
  try {
    const { name, brand, model, serialNumber } = data;

    const result = await db.query("CALL InsertarMaquinaria(?, ?, ?, ?)", [
      name,
      brand,
      model,
      serialNumber,
    ]);

    console.log("MAQUINARIA REGISTRADA");
  } catch (error) {
    console.log(error);
  }
};

// Actualizar maquinaria
export const updateMachinery = async (data) => {
  try {
    const { itemId, name, brand, model, serialNumber } = data;

    const sql = `
      UPDATE inventario SET
        nombre = ?
      WHERE idArticulo = ?;
    `;

    const sql2 = `
      UPDATE maquinaria SET
        marca = ?, modelo = ?, noSerie = ?
      WHERE idArticulo = ?;
    `;

    const result = await db.query(sql, [name, itemId]);
    const result2 = await db.query(sql2, [brand, model, serialNumber, itemId]);

    console.log("MAQUINARIA ACTUALIZADA");
  } catch (error) {
    console.log(error);
  }
};

// Eliminar maquinaria
export const deleteMachinery = async (id) => {
  try {
    const [result] = await db.query(
      "DELETE FROM inventario WHERE idArticulo = ?",
      [id]
    );

    console.log("MAQUINARIA ELIMINADA");
  } catch (error) {
    console.log(error);
  }
};
