import { Router } from "express";
import detail from "../User/detail/routes/detail.js";

const user = Router();

user.use("/detail", detail);

export default user;
