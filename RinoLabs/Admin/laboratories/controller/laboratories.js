import {
  deleteLab,
  getLabs,
  registerLab,
  updateLab,
} from "../model/laboratories.js";

// Obtener laboratorios existentes
export const getLaboratories = async (req, res) => {
  try {
    const [result] = await getLabs();
    return res.status(200).json(result);
  } catch (error) {
    res
      .status(400)
      .json({ error: "No ha sido posible obtener los laboratorios" });

    console.log(error);
  }
};

// Registrar laboratorio nuevo
export const registerLaboratory = async (req, res) => {
  try {
    const result = await registerLab(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res
      .status(400)
      .json({ error: "No ha sido posible registrar el laboratorio" });

    console.log(error);
  }
};

// Actualizar laboratorio
export const updateLaboratory = async (req, res) => {
  try {
    const data = req.body;
    const result = await updateLab(data);

    res.status(200).json({ success: true });
  } catch (error) {
    res
      .status(400)
      .json({ error: "No se ha podido actualizar el laboratorio" });
  }
};

// Eliminar Laboratorio
export const deleteLaboratory = async (req, res) => {
  try {
    const result = await deleteLab(req.body.idLab);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "No se ha podido eliminar el laboratorio" });
  }
};
