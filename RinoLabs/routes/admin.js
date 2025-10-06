import { Router } from "express";
import lab from "../Admin/laboratories/routes/laboratories.js";
import user from "../Admin/users/routes/user.js";
import assignaments from "../Admin/assignaments/routes/assignaments.js";
import reactives from "../Admin/reactives/routes/reactives.js";
import furniture from "../Admin/furniture/routes/furniture.js";
import glassware from "../Admin/glassware/routes/glassware.js";
import machinery from "../Admin/machinery/routes/machinery.js";
import tools from "../Admin/tools/routes/tools.js";
import inventory from "../Admin/inventory/routes/inventory.js";
import auth from "../Admin/Auth/routes/auth.js";
import documents from "../Admin/documents/routes/documents.js";
import configuration from "../Admin/configurations/routes/configurations.js";

const admin = Router();

admin.use("/", auth);
admin.use("/labs", lab);
admin.use("/users", user);
admin.use("/assigns", assignaments);
admin.use("/inventory", inventory);
admin.use("/inventory/reactives", reactives);
admin.use("/inventory/furniture", furniture);
admin.use("/inventory/glassware", glassware);
admin.use("/inventory/machinery", machinery);
admin.use("/inventory/tools", tools);
admin.use("/config/", configuration);

admin.use("/documents", documents);

export default admin;
