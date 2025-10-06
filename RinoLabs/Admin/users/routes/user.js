import { Router } from "express";
import { getTeacher } from "../controller/user.js";

const user = Router();

user.get("/", getTeacher);

export default user;
