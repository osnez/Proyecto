import { Router } from "express";
import {
  DeleteGlassware,
  GetLastFive,
  RegisterGlassware,
  UpdateGlassware,
} from "../controller/glassware.js";

const glassware = Router();

glassware.get("/5", GetLastFive);

glassware.post("/registerGlassware", RegisterGlassware);
glassware.post("/updateGlassware", UpdateGlassware);
glassware.post("/deleteGlassware", DeleteGlassware);

export default glassware;
