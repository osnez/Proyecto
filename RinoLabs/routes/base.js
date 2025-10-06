import { Router } from "express";
import auth from "../User/Auth/routes/auth.js";
import material from "../materials/routes/materials.js";
import { isAuthenticated } from "../User/Auth/controller/auth.js";

const router = Router();

router.use("/", auth);
router.use("/material", material);

export default router;
