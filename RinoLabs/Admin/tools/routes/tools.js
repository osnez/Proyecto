import { Router } from "express";
import {
  RegisterTool,
  DeleteTool,
  UpdateTool,
  GetLastFive,
} from "../controller/tools.js";

const tools = Router();

tools.get("/5", GetLastFive);

tools.post("/registerTool", RegisterTool);
tools.post("/updateTool", UpdateTool);
tools.post("/deleteTool", DeleteTool);

export default tools;
