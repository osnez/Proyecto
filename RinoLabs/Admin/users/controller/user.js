import { getTeachers } from "../model/user.js";

export const getTeacher = async (req, res) => {
  try {
    const [result] = await getTeachers();
    res.status(200).json({ teachers: result });
  } catch (error) {
    res.status(400).json({ error: "Error al obtener a los profesores" });
    console.log(error);
  }
};
