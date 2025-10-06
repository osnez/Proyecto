import db from "../../../configs/db.js";
import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import { promisify } from "util";
import { config } from "dotenv";

config();

export const errorsMap = {
  FIELDS_EMPTY:
    "¡Ups! Olvidaste ingresar tu correo y/o contraseña. Asegúrate de no estar escribiendo en el aire",
  USER_NOT_FOUND:
    "¡Eureka! No encontramos ese usuario. ¿Tal vez ha cambiado de nombre y no nos avisó?",
  INVALID_CREDENTIALS:
    "La contraseña está incorrecta. ¿Estás seguro de que no estás escribiendo tu contraseña de Wi-Fi por error?",
  EXISTING_USER:
    "Este usuario ya ha sido registrado, revisa tus datos e intenta nuevamente",
  EXISTING_EMAIL:
    "Este correo ya ha sido registrado, revisa e intenta nuevamente",
};

export const login = async (data) => {
  try {
    const { idAdmin, password } = data;

    if (!idAdmin || !password) {
      throw { code: "FIELDS_EMPTY" };
    }

    // Verificar si el usuario existe en la BD
    const [results] = await db.query(
      "SELECT * FROM administradores WHERE idAdmin = ?",
      [idAdmin]
    );

    if (results.length === 0) {
      throw { code: "USER_NOT_FOUND" };
    }

    const user = results[0];

    const passMatch = await bcryptjs.compare(password, user.contrasena);

    if (!passMatch) {
      throw { code: "INVALID_CREDENTIALS" };
    }

    // Inicio de sesión exitoso
    const token = jwt.sign({ id: user.idAdmin }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRATION_TIME || "3h",
    });

    const cookieOptions = {
      expires: new Date(
        Date.now() +
          (process.env.JWT_COOKIE_EXPIRATION || 7) * 24 * 60 * 60 * 1000
      ),
      httpOnly: true, // Evita que la cookie sea accesible desde el cliente
      // secure: process.env.NODE_ENV === 'production', // Asegura que la cookie solo se envíe a través de HTTPS en producción
      // sameSite: 'None', // Necesario para cookies entre dominios
    };

    return {
      token,
      cookieOptions,
    };
  } catch (error) {
    throw error;
  }
};

export const register = async (data) => {
  try {
    const { idAdmin, name, ap1, ap2, password } = data;
    const hashedPassword = await bcryptjs.hash(password, 12);

    const [existingUser] = await db.query(
      "SELECT * FROM administradores WHERE idAdmin = ?",
      [idAdmin]
    );

    if (existingUser.length > 0) {
      const error = new Error();
      error.code = "EXISTING_USER";
      throw error;
    }

    const [result] = await db.query("INSERT INTO administradores SET ?", {
      idAdmin,
      nombre: name,
      ap1: ap1,
      ap2: ap2,
      contrasena: hashedPassword,
    });

    console.log("ADMIN REGISTRADO CON ÉXITO");
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const authenticated = async (token) => {
  if (token) {
    try {
      // Verificar el token JWT
      const decoded = await promisify(jwt.verify)(
        token,
        process.env.JWT_SECRET
      );

      // Consultar si el usuario existe en la base de datos
      const [results] = await db.query(
        "SELECT * FROM administradores WHERE idAdmin = ?",
        [decoded.id]
      );

      if (results.length === 0) {
        return {
          authenticated: false,
          user: null,
          error: "Usuario no encontrado",
        };
      }

      // Devolver el usuario si la autenticación es exitosa
      return { authenticated: true, user: results[0], error: null };
    } catch (error) {
      console.error("Error en la verificación del token:", error);
      return {
        authenticated: false,
        user: null,
        error: "Error en la verificación del token",
      };
    }
  } else {
    return {
      authenticated: false,
      user: null,
      error: "No hay una autenticacion válida",
    };
  }
};

export const updatePersonalData = async (data) => {
  try {
    const { firstName, lastName, motherLastName, idAdmin } = data;
    const sql = `
      UPDATE administradores 
      SET nombre = ?, ap1 = ?, ap2 = ?
      WHERE idAdmin = ?
    `;
    const result = await db.query(sql, [
      firstName,
      lastName,
      motherLastName,
      idAdmin,
    ]);
    console.log("DATOS ACTUALIZADOS");
  } catch (error) {
    console.log(error);
  }
};

export const updatePassword = async (data) => {
  try {
    const { password, idAdmin } = data;

    const hashedPassword = await bcryptjs.hash(password, 12);
    const sql = `
      UPDATE administradores
      SET contrasena = ?
      WHERE idAdmin = ?
    `;
    const result = await db.query(sql, [hashedPassword, idAdmin]);
    console.log("CONTRASENA ACTUALIZADA");
  } catch (error) {
    console.log(error);
  }
};