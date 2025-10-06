import db from "../../../configs/db.js";

export const getTeachers = async () => {
  try {
    const role = "docente";
    const [result] = await db.query("SELECT * FROM usuarios WHERE rol = ?", [
      role,
    ]);

    return [result];
  } catch (error) {
    console.log(error);
  }
};
