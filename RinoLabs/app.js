import express from "express";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { config } from "dotenv";
import bodyParser from "body-parser";
import { corsMiddleware } from "./configs/cors.js";
import path from "path";

// Rutas
import base from "./routes/base.js";
import user from "./routes/user.js";
import admin from "./routes/admin.js";

const app = express();

// Usar variables de entorno en la app
config();

// Verificar los status de los request en desarrollo
app.use(morgan("dev"));

// Configuracion de CORS
app.use(corsMiddleware());

// Procesar los datos enviados en los formularios
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Para trabajar las cookies
app.use(cookieParser());

// Carpeta estatica para servir archivos
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Rutas para cada nivel de usuario
app.use("/", base);
app.use("/user", user);
app.use("/admin", admin);

// Evitar que el usuario regrese a la sesion anterior con el boton back
app.use(function (req, res, next) {
  if (!req.user)
    res.header("Cache-Control", "private, no-cache, no-store, must-revalidate");
  next();
});

export default app;
