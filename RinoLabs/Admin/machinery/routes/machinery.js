import { Router } from "express";
import {
  RegisterMachinery,
  DeleteMachinery,
  UpdateMachinery,
  GetLastFive,
} from "../controller/machinery.js";

const machinery = Router();

machinery.get("/5", GetLastFive);

machinery.post("/registerMachinery", RegisterMachinery);
machinery.post("/updateMachinery", UpdateMachinery);
machinery.post("/deleteMachinery", DeleteMachinery);

export default machinery;
