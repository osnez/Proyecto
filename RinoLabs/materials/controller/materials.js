import { getAll, getFurniture, getGlassware, getMachinery, getReactives, getTools, registerLoan } from "../model/materials.js";

export const GetAll = async (req, res) => {
  try {
    const [result] = await getAll();

    res.status(200).json({ result });
  } catch (error) {
    res.status(400).json({ error: "Error al obtener el inventario" });
    console.log("ERROR AL OBTENER EL INVENTARIO: " + error);
  }
};

// Obtener muebles
export const GetFurniture = async (req, res) => {
  try {
    const [result] = await getFurniture();
    res.status(200).json({ result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LOS MUEBLES" });
    console.log("ERROR AL OBTENER LOS MUEBLES: " + error);
  }
};

// Obtener cristalería
export const GetGlassware = async (req, res) => {
  try {
    const [result] = await getGlassware();
    res.status(200).json({ result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LA CRISTALERÍA" });
    console.log("ERROR AL OBTENER LA CRISTALERÍA: " + error);
  }
};

// Obtener maquinaria
export const GetMachinery = async (req, res) => {
  try {
    const [result] = await getMachinery();
    res.status(200).json({ result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LA MAQUINARIA" });
    console.log("ERROR AL OBTENER LA MAQUINARIA: " + error);
  }
};

// Obtener Reactivos
export const GetReactives = async (req, res) => {
  try {
    const [result] = await getReactives();
    res.status(200).json({ result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LOS REACTIVOS" });
    console.log("ERROR AL OBTENER LOS REACTIVOS: " + error);
  }
};

// Obtener herramientas
export const GetTools = async (req, res) => {
  try {
    const [result] = await getTools();
    res.status(200).json({ result });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL OBTENER LAS HERRAMIENTAS" });
    console.log("ERROR AL OBTENER LAS HERRAMIENTAS: " + error);
  }
};

// Solicitar un nuevo prestamo de material
export const RegisterLoan = async (req, res) => {
  try {
    const result = await registerLoan(req.body);

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL SOLICITAR EL PRESTAMO" });
    console.log(error);
  }
};