import db from "../../configs/db.js";

export const getAll = async () => {
  try {
    const sql = `
      SELECT i.*
      FROM inventario i
      LEFT JOIN herramientas h ON i.idArticulo = h.idArticulo
      LEFT JOIN cristaleria c ON i.idArticulo = c.idArticulo
      LEFT JOIN reactivos r ON i.idArticulo = r.idArticulo
      WHERE i.idArticulo IN (SELECT idArticulo FROM herramientas)
        OR i.idArticulo IN (SELECT idArticulo FROM cristaleria)
        OR i.idArticulo IN (SELECT idArticulo FROM reactivos);
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

// Obtener Muebles
export const getFurniture = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, f.color, f.material, i.cantidad
      FROM inventario as i
      INNER JOIN muebles as f ON f.idArticulo = i.idArticulo
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

// Obtener Cristaleria
export const getGlassware = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, c.capacidad, i.cantidad
      FROM inventario as i
      INNER JOIN cristaleria as c ON c.idArticulo = i.idArticulo
    `;
    const [result] = await db.query(sql);

    return [result];
  } catch (error) {
    console.log(error);
  }
};

// Obtener maquinaria
export const getMachinery = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, m.marca, m.modelo, m.noSerie, i.cantidad
      FROM inventario as i
      INNER JOIN maquinaria as m ON m.idArticulo = i.idArticulo
    `;
    const [result] = await db.query(sql);
    return [result];
  } catch (error) {
    console.log(error);
  }
};

// Obtener Reactivos
export const getReactives = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, r.capacidad ,r.unidad, r.nivel, r.tipo, i.cantidad
      FROM inventario as i
      INNER JOIN reactivos as r ON r.idArticulo = i.idArticulo
    `;
    const [result] = await db.query(sql);

    return [result];
  } catch (error) {
    console.log(error);
  }
};

// Obtener herramientas
export const getTools = async () => {
  try {
    const sql = `
      SELECT i.idArticulo, i.nombre, t.marca, i.cantidad
      FROM inventario as i
      INNER JOIN herramientas as t ON t.idArticulo = i.idArticulo
    `;
    const [result] = await db.query(sql);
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