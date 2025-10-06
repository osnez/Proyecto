import {
  registerReactive,
  updateReactive,
  deleteReactive,
  getLastFive,
} from "../model/reactives.js";


export const GetLastFive = async (req, res) => {
  try {
    const [result] = await getLastFive();
    res.status(200).json({ reactives: result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LOS REACTIVOS" });
    console.log("ERROR AL OBTENER LOS REACTIVOS: " + error);
  }
};

export const RegisterReactive = async (req, res) => {
  try {
    const result = await registerReactive(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL INSERTAR REACTIVO" });
    console.log("ERROR AL INSERTAR REACTIVO: " + error);
  }
};
export const UpdateReactive = async (req, res) => {
  try {
    const result = await updateReactive(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL INSERTAR REACTIVO" });
    console.log("ERROR AL INSERTAR REACTIVO: " + error);
  }
};

export const DeleteReactive = async (req, res) => {
  try {
    const result = await deleteReactive(req.body.itemId);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "No se ha podido eliminar el reactivo" });
  }
};
