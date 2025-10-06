import {
  getAllLoans,
  getCurrentLoans,
  getLabsAssignament,
  getLoanDetail,
  getSanctions,
  registerPractice,
} from "../model/detail.js";

export const GetAllLoans = async (req, res) => {
  try {
    const [result] = await getAllLoans(req.body.enrollment);
    res.status(200).json({ result });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL OBTENER PRESTAMOS POR USUSARIO" });
  }
};
export const GetCurrentLoans = async (req, res) => {
  try {
    const [result] = await getCurrentLoans(req.body.enrollment);
    res.status(200).json({ result });
  } catch (error) {
    res
      .status(500)
      .json({ error: "ERROR AL OBTENER PRESTAMOS PENDIENTES POR USUSARIO" });
  }
};

export const GetLoansDetail = async (req, res) => {
  try {
    const [result] = await getLoanDetail(req.body.loanId);
    res.status(200).json({ result });
  } catch (error) {
    res
      .status(500)
      .json({ error: "ERROR AL OBTENER DETALLER PRESTAMOS POR USUARIO" });
  }
};

export const GetSanctions = async (req, res) => {
  try {
    const [result] = await getSanctions(req.body.enrollment);
    res.status(200).json({ result });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL OBTENER SANCIONES POR USUARIO" });
  }
};

export const GetLabsAssignament = async (req, res) => {
  try {
    const [result] = await getLabsAssignament(req.body.enrollment);
    res.status(200).json({ result });
  } catch (error) {
    res
      .status(500)
      .json({ error: "ERROR AL OBTENER ASIGNACIONES POR USUSARIO" });
  }
};

export const RegisterPractice = async (req, res) => {
  try {
    const result = await registerPractice(req.body);

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL REGISTRAR PRACTICA" });
  }
};
