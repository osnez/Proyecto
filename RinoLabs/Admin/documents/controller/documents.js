import {
  getLoanHistory,
  getSanctionList,
  getUseLog,
} from "../model/documents.js";

export const GetUseLog = async (req, res) => {
  try {
    const [result] = await getUseLog();

    res.status(200).json({ result });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL OBTENER LA BITACORA DE USO" });
  }
};

export const GetLoanHistory = async (req, res) => {
  try {
    const [result] = await getLoanHistory();

    return res.status(200).json({ result });
  } catch (error) {
    res
      .status(500)
      .json({ error: "ERROR AL OBTENER EL HISTORIAL DE PRESTAMOS" });
  }
};

export const GetSanctionList = async (req, res) => {
  try {
    const [result] = await getSanctionList();

    res.status(200).json({ result });
  } catch (error) {
    res.status.json({ error: "ERROR AL OBTENER EL HISTORIAL DE SANCIONES" });
  }
};
