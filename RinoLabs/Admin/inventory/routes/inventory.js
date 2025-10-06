import { Router } from "express";
import {
  ApproveLoan,
  CancelLoan,
  CountFurniture,
  CountGlassware,
  CountMachinery,
  CountReactives,
  CountTools,
  DeleteSanction,
  GetLoanDetail,
  GetLoans,
  GetSantionsList,
  MostRequested,
  RegisterLoan,
  RegisterSanction,
  ReturnLoan,
  TotalSanctions,
} from "../controller/inventory.js";

const inventory = Router();

inventory.get("/totalReactives", CountReactives);
inventory.get("/totalGlassware", CountGlassware);
inventory.get("/totalTools", CountTools);
inventory.get("/totalMachinery", CountMachinery);
inventory.get("/totalFurniture", CountFurniture);
inventory.get("/mostRequested", MostRequested);
inventory.get("/totalSanctions", TotalSanctions);
inventory.get("/loans", GetLoans);
inventory.post("/loanDetail", GetLoanDetail);
inventory.get("/sanctions", GetSantionsList);
inventory.post("/deleteSanction", DeleteSanction);

inventory.post("/registerLoan", RegisterLoan);
inventory.post("/approveLoan", ApproveLoan);
inventory.post("/cancelLoan", CancelLoan);
inventory.post("/returnLoan", ReturnLoan);
inventory.post("/registerSanction", RegisterSanction);

export default inventory;
