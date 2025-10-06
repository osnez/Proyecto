import { Router } from "express";
import {
  RegisterFurniture,
  DeleteFurniture,
  UpdateFurniture,
  GetLastFive,
} from "../controller/furniture.js";

const furniture = Router();

furniture.get("/5", GetLastFive);

furniture.post("/registerFurniture", RegisterFurniture);
furniture.post("/updateFurniture", UpdateFurniture);
furniture.post("/deleteFurniture", DeleteFurniture);

export default furniture;
