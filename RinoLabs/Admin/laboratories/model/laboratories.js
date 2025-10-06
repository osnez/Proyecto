import { config } from "dotenv";
import db from "../../../configs/db.js";

config();

// Obtener todos los laboratorios registrados
export const getLabs = async () => {
  try {
    const [result] = await db.query("SELECT * FROM laboratorios");
    return [result];
  } catch (error) {
    console.log("ERROR AL OBTENER LABS " + error);
  }
};

// Registrar un nuevo laboratorio
export const registerLab = async (data) => {
  try {
    const { name, image } = data;

    const [result] = await db.query("CALL InsertarLaboratorio(?, ?)", [
      name,
      image,
    ]);
    console.log("Laboratorio Registrado");
  } catch (error) {
    console.log("ERROR AL REGISTRAR LAB " + error);
  }
};

// Actualizar laboratorio existente
export const updateLab = async (data) => {
  try {
    const { idLab, name } = data;

    const [result] = await db.query(
      "UPDATE laboratorios SET nombre = ? WHERE idLaboratorio = ?",
      [name, idLab]
    );

    console.log("LABORATORIO ACTUALIZADO");
  } catch (error) {
    console.log("ERROR AL ACTUALIZAR LAB: " + error);
  }
};

// Eliminar Laboratorio
export const deleteLab = async (idLab) => {
  try {
    const [result] = await db.query(
      "DELETE FROM laboratorios WHERE idLaboratorio = ?",
      [idLab]
    );

    console.log("LABORATORIO ELIMINADO");
  } catch (error) {
    console.log("ERROR AL ACTUALIZAR LAB: " + error);
  }
};
