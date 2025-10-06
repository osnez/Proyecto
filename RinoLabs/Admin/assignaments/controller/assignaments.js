import {
  confirmAssignaments,
  deleteAssignament,
  getAssignaments,
} from "../model/assignaments.js";

export const getAllAssignaments = async (req, res) => {
  try {
    const { labId } = req.query;

    const result = await getAssignaments(labId);
    res.status(200).json({ assigns: result });
  } catch (error) {
    res.status(400).json({ error: "Error al obtener horarios" });
    console.log("Error al obtener horario" + error);
  }
};

export const ConfirmAssignaments = async (req, res) => {
  const assignaments = req.body;
  console.log(req.body);

  if (!Array.isArray(assignaments))
    return res
      .status(400)
      .json({ error: "se esperaba un arreglo de horarios" });
  try {
    await confirmAssignaments(assignaments);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "Error al registrar el horario" });
    console.log(error);
  }
};

export const DeleteAssignament = async (req, res) => {
  try {
    const result = await deleteAssignament(req.body.id);

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "Error al eliminar la asignacion" });
    console.log(error);
  }
};
