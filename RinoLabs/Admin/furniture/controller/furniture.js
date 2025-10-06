import {
  registerFurniture,
  updateFurniture,
  deleteFurniture,
  getLastFive,
} from "../model/furniture.js";

export const GetLastFive = async (req, res) => {
  try {
    const [result] = await getLastFive();
    res.status(200).json({ furniture: result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LOS MUEBLES" });
    console.log("ERROR AL OBTENER LOS MUEBLES: " + error);
  }
};

// Registrar mueble
export const RegisterFurniture = async (req, res) => {
  try {
    const result = await registerFurniture(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL INSERTAR MUEBLE" });
    console.log("ERROR AL INSERTAR MUEBLE: " + error);
  }
};

// Actualizar mueble
export const UpdateFurniture = async (req, res) => {
  try {
    const result = await updateFurniture(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL ACTUALIZAR MUEBLE" });
    console.log("ERROR AL ACTUALIZAR MUEBLE: " + error);
  }
};

// Eliminar mueble
export const DeleteFurniture = async (req, res) => {
  try {
    const result = await deleteFurniture(req.body.itemId);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "No se ha podido eliminar el mueble" });
    console.log("ERROR AL ELIMINAR MUEBLE: " + error);
  }
};
