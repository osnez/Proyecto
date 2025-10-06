import {
  registerTool,
  updateTool,
  deleteTool,
  getLastFive,
} from "../model/tools.js";


export const GetLastFive = async (req, res) => {
  try {
    const [result] = await getLastFive();
    res.status(200).json({ tools: result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LAS HERRAMIENTAS" });
    console.log("ERROR AL OBTENER LAS HERRAMIENTAS: " + error);
  }
};

// Registrar herramienta
export const RegisterTool = async (req, res) => {
  try {
    const result = await registerTool(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL INSERTAR HERRAMIENTA" });
    console.log("ERROR AL INSERTAR HERRAMIENTA: " + error);
  }
};

// Actualizar herramienta
export const UpdateTool = async (req, res) => {
  try {
    const result = await updateTool(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL ACTUALIZAR HERRAMIENTA" });
    console.log("ERROR AL ACTUALIZAR HERRAMIENTA: " + error);
  }
};

// Eliminar herramienta
export const DeleteTool = async (req, res) => {
  try {
    const result = await deleteTool(req.body.itemId);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "No se ha podido eliminar la herramienta" });
    console.log("ERROR AL ELIMINAR HERRAMIENTA: " + error);
  }
};
