import {
  registerGlassware,
  updateGlassware,
  deleteGlassware,
  getLastFive,
} from "../model/glassware.js";


export const GetLastFive = async (req, res) => {
  try {
    const [result] = await getLastFive();
    res.status(200).json({ glassware: result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LA CRISTALERÍA" });
    console.log("ERROR AL OBTENER LA CRISTALERÍA: " + error);
  }
};

// Registrar cristalería
export const RegisterGlassware = async (req, res) => {
  try {
    const result = await registerGlassware(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL INSERTAR CRISTALERÍA" });
    console.log("ERROR AL INSERTAR CRISTALERÍA: " + error);
  }
};

// Actualizar cristalería
export const UpdateGlassware = async (req, res) => {
  try {
    const result = await updateGlassware(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL ACTUALIZAR CRISTALERÍA" });
    console.log("ERROR AL ACTUALIZAR CRISTALERÍA: " + error);
  }
};

// Eliminar cristalería
export const DeleteGlassware = async (req, res) => {
  try {
    const result = await deleteGlassware(req.body.itemId);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "No se ha podido eliminar la cristalería" });
    console.log("ERROR AL ELIMINAR CRISTALERÍA: " + error);
  }
};
