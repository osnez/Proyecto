import { Router } from "express";
import {
  deleteLaboratory,
  getLaboratories,
  registerLaboratory,
  updateLaboratory,
} from "../controller/laboratories.js";

const lab = Router();

lab.get("/", getLaboratories);

lab.post("/registerLab", registerLaboratory);
lab.post("/updateLab", updateLaboratory);
lab.post("/deleteLab", deleteLaboratory);

export default lab;
