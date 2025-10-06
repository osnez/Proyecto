import { Router } from "express";
import {
  GetAllLoans,
  GetCurrentLoans,
  GetLoansDetail,
  GetLabsAssignament,
  GetSanctions,
  RegisterPractice,
} from "../controller/detail.js";

const details = Router();

details.post("/", GetAllLoans);
details.post("/currentLoans", GetCurrentLoans);
details.post("/loanDetail", GetLoansDetail);
details.post("/getAssigns", GetLabsAssignament);
details.post("/getSanctions", GetSanctions);
details.post("/registerPractice", RegisterPractice);

export default details;
