import { Router } from "express";
import {
  RegisterReactive,
  DeleteReactive,
  UpdateReactive,
  GetLastFive,
} from "../controller/reactives.js";

const reactives = Router();

reactives.get("/5", GetLastFive);

reactives.post("/registerReactive", RegisterReactive);
reactives.post("/updateReactive", UpdateReactive);
reactives.post("/deleteReactive", DeleteReactive);

export default reactives;
