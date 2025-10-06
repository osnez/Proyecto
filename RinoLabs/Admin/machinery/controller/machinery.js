import {
  registerMachinery,
  updateMachinery,
  deleteMachinery,
  getLastFive,
} from "../model/machinery.js";


export const GetLastFive = async (req, res) => {
  try {
    const [result] = await getLastFive();
    res.status(200).json({ machinery: result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LA MAQUINARIA" });
    console.log("ERROR AL OBTENER LA MAQUINARIA: " + error);
  }
};

// Registrar maquinaria
export const RegisterMachinery = async (req, res) => {
  try {
    const result = await registerMachinery(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL INSERTAR MAQUINARIA" });
    console.log("ERROR AL INSERTAR MAQUINARIA: " + error);
  }
};

// Actualizar maquinaria
export const UpdateMachinery = async (req, res) => {
  try {
    const result = await updateMachinery(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL ACTUALIZAR MAQUINARIA" });
    console.log("ERROR AL ACTUALIZAR MAQUINARIA: " + error);
  }
};

// Eliminar maquinaria
export const DeleteMachinery = async (req, res) => {
  try {
    const result = await deleteMachinery(req.body.itemId);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "No se ha podido eliminar la maquinaria" });
    console.log("ERROR AL ELIMINAR MAQUINARIA: " + error);
  }
};
