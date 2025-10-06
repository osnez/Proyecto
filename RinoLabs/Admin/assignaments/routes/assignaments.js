import { Router } from "express";
import {
  ConfirmAssignaments,
  getAllAssignaments,
  DeleteAssignament,
} from "../controller/assignaments.js";

const assignaments = Router();

assignaments.get("/", getAllAssignaments);

assignaments.post("/confirmAssignament", ConfirmAssignaments);
assignaments.post("/deleteAssignament", DeleteAssignament);

export default assignaments;
