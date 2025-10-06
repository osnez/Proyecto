import db from '../../../configs/db.js';

export const getAssignaments = async (id) => {
  try {
    const [result] = await db.query(
      "SELECT * FROM asignaciones WHERE idLaboratorio = ?",
      [id]
    );

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const confirmAssignaments = async (data) => {
  const query = `
    CALL ConfirmarAsignacion(?, ?, ?, ?, ?, ?, ?);
  `;

  const eventPromises = data.map((assign) => {
    
    return db.execute(query, [
      assign.id,
      assign.idLaboratorio,
      assign.matricula,
      assign.title,
      assign.start,
      assign.end,
      assign.img,
    ]);
  });

  // Ejecutar todas las promesas de inserción
  try {
    await Promise.all(eventPromises);
  } catch (error) {
    throw error; // Manejo del error si algo sale mal
  }
};

export const deleteAssignament = async (id) => {
  try {
    const [result] = await db.query("DELETE FROM asignaciones WHERE id = ?", [
      id,
    ]);
    console.log("ASIGNACION ELIMINADA")
  } catch (error) {
    console.log(error);
  }
};
