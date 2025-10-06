import { Router } from "express";
import {
  isAuthenticated,
  Login,
  logout,
  Register,
  UpdatePassword,
  UpdatePersonalData,
} from "../controller/auth.js";

const auth = Router();

// auth.get("/authenticated", isAuthenticated)
auth.get("/authenticated", isAuthenticated);

auth.post("/login", Login);
auth.post("/register", Register);
auth.post("/updatePersonalData", UpdatePersonalData);
auth.post("/updatePassword", UpdatePassword);
auth.get("/logout", logout);

export default auth;
