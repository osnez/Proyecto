import { Router } from "express";
import {
  GetLoanHistory,
  GetSanctionList,
  GetUseLog,
} from "../controller/documents.js";

const documents = Router();

documents.get("/useLog", GetUseLog);
documents.get("/loanHistory", GetLoanHistory);
documents.get("/sanctionHistory", GetSanctionList);

export default documents;
