import {
  cancelLoan,
  countFurniture,
  countGlassware,
  countMachinery,
  countReactives,
  countTools,
  mostRequested,
  registerLoan,
  returnLoan,
  totalSanctions,
  approveLoan,
  getLoans,
  getLoanDetail,
  registerSanction,
  getSanctionsList,
  deleteSanction,
} from "../model/inventory.js";

// #region CONTEO DE TOTALES
export const CountReactives = async (req, res) => {
  try {
    const result = await countReactives();

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "ERROR AL CONTAR LOS REACTIVOS" });
    console.log(error);
  }
};

export const CountGlassware = async (req, res) => {
  try {
    const result = await countGlassware();

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "ERROR AL CONTAR LOS REACTIVOS" });
    console.log(error);
  }
};

export const CountTools = async (req, res) => {
  try {
    const result = await countTools();

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "ERROR AL CONTAR LOS REACTIVOS" });
    console.log(error);
  }
};

export const CountMachinery = async (req, res) => {
  try {
    const result = await countMachinery();

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "ERROR AL CONTAR LOS REACTIVOS" });
    console.log(error);
  }
};

export const CountFurniture = async (req, res) => {
  try {
    const result = await countFurniture();

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "ERROR AL CONTAR LOS REACTIVOS" });
    console.log(error);
  }
};

//#endregion

export const MostRequested = async (req, res) => {
  try {
    const [result] = await mostRequested();

    res.status(200).json({ mostRequested: result });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error al sumar los materiales mas solicitados" });
    console.log(error);
  }
};

export const TotalSanctions = async (req, res) => {
  try {
    const result = await totalSanctions();
    res.status(200).json({ result });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL OBTENER EL TOTAL DE SANCIONES" });
    console.log(error);
  }
};

export const GetLoans = async (req, res) => {
  try {
    const [result] = await getLoans();

    res.status(200).json({ loans: result });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL OBTENER LOS PRESTAMOS" });
  }
};

export const GetLoanDetail = async (req, res) => {
  try {
    const [result] = await getLoanDetail(req.body.loanId);
    res.status(200).json({ result });
  } catch (error) {
    res
      .status(500)
      .json({ error: "ERROR AL OBTENER DETALLER PRESTAMOS POR USUARIO" });
  }
};

export const RegisterLoan = async (req, res) => {
  try {
    const result = await registerLoan(req.body);

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(400).json({ error: "ERROR AL SOLICITAR EL PRESTAMO" });
    console.log(error);
  }
};

export const ApproveLoan = async (req, res) => {
  try {
    const result = await approveLoan(req.body);

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL APROBAR EL PRESTAMO" });
    console.log(error);
  }
};

// Controlador para aprobar un préstamo
export const CancelLoan = async (req, res) => {
  try {
    const result = await cancelLoan(req.body);
    res.status(200).json({ message: "Préstamo cancelado" });
  } catch (error) {
    console.error("Error al cancelar préstamo:", error);
    res.status(500).json({ message: "Error al aprobar el préstamo" });
  }
};

// Controlador para devolver un préstamo
export const ReturnLoan = async (req, res) => {
  try {
    const result = await returnLoan(req.body);
    res.status(200).json({ message: "Préstamo devuelto con éxito" });
  } catch (error) {
    console.error("Error al devolver préstamo:", error);
    res.status(500).json({ message: "Error al devolver el préstamo" });
  }
};

export const RegisterSanction = async (req, res) => {
  try {
    const result = await registerSanction(req.body);
    res.status(200).json({ succenss: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "ERROR AL INSERTAR SANCION" });
  }
};

export const GetSantionsList = async (req, res) => {
  try {
    const [result] = await getSanctionsList();
    res.status(200).json({ result });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "ERROR AL OBTENER LA LISTA DE SANCIONES" });
  }
};

export const DeleteSanction = async (req, res) => {
  try {
    const result = await deleteSanction(req.body);

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL ELIMINAR LA SANCION" });
  }
};
