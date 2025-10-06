import z from "zod";
import { userScheme } from "../../../Schemas/user.js";
import {
  authenticated,
  errorsMap,
  login,
  register,
  updatePassword,
  updatePersonalData,
  updateProfileImage,
} from "../model/auth.js";
import multer from "multer";
import cloudinary from "../../../configs/cloudinary.js";
import sharp from "sharp";

const storage = multer.memoryStorage();
const upload = multer({ storage: storage }).single("profile-image");

export const Login = async (req, res) => {
  try {
    const result = await login(req.body);

    res.cookie("Sesion", result.token, result.cookieOptions);
    res.status(200).json({ token: result.token, role: result.role });
  } catch (error) {
    const errorMessage =
      errorsMap[error.code] || "ERROR EN EL SERVIDOR INTERNO";

    res.status(400).json({ error: errorMessage });
    console.log(error);
  }
};

export const Register = async (req, res) => {
  try {
    const data = userScheme.parse(req.body);

    const result = await register(data);

    res.status(200).json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessages = error.errors.map((err) => err.message);
      res.status(400).json({ error: errorMessages });
    } else if (error instanceof Error && error.code) {
      const errorMessage =
        errorsMap[error.code] || "ERROR EN EL SERVIDOR INTERNO";
      res.status(400).json({ error: errorMessage });
      console.error("Error del modelo:", error);
    } else {
      res.status(500).json({ error: "ERROR EN EL SERVIDOR INTERNO" });
      console.error("Error inesperado:", error);
    }
  }
};

export const UpdateProfileImage = (req, res) => {
  // Primero, subimos la imagen
  upload(req, res, async (err) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Error al cargar la imagen", error: err });
    }

    // Redimensionamos la imagen a 250x250 con Sharp
    try {
      const resizedImageBuffer = await sharp(req.file.buffer)
        .resize(250, 250)
        .toBuffer();

      // Subimos la imagen redimensionada a Cloudinary
      const result = await cloudinary.uploader.upload_stream(
        {
          resource_type: "image", // Especificamos que es una imagen
          folder: "Perfiles", // Carpeta de Cloudinary
        },
        async (error, cloudinaryResult) => {
          if (error) {
            return res
              .status(500)
              .json({ message: "Error al subir a Cloudinary", error });
          }

          const { enrollment } = req.body;

          if (!enrollment) {
            return res
              .status(400)
              .json({ message: "Falta el campo matricula." });
          }

          // Llamamos a la función de actualización de datos personales
          await updateProfileImage({
            enrollment,
            url: cloudinaryResult.secure_url,
          });

          // Respondemos con la URL de la imagen y un mensaje de éxito
          res.status(200).json({
            message: "Imagen actualizada",
          });
        }
      );
      // Enviamos la imagen redimensionada a Cloudinary
      result.end(resizedImageBuffer);
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ message: "Error al redimensionar la imagen" });
    }
  });
};

export const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies["Sesion"];
    const authResult = await authenticated(token);

    if (!authResult.authenticated) {
      return res.status(401).json({ status: false });
    }

    req.user = authResult.user;
    delete req.user.contrasena;
    next();
    return res.status(200).json({ user: req.user });
  } catch (error) {
    console.error("Error en el controlador:", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
};

export const UpdatePersonalData = async (req, res) => {
  try {
    const result = await updatePersonalData(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL ACTUALIZAR DATOS" });
  }
};

export const UpdatePassword = async (req, res) => {
  try {
    const result = await updatePassword(req.body);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "ERROR AL ACTUALIZAR CONTRASENA" });
  }
};

// Cierre de sesion
export const logout = (req, res) => {
  res.clearCookie("Sesion", {
    httpOnly: true, // La cookie no es accesible desde el frontend
    secure: process.env.NODE_ENV === "production", // La cookie solo se envia a traves de HTTPS en producción
    sameSite: "None", // Protege contra ataques CSRF (Cross-Site Request Forgery)
  });

  res.status(200).json({ success: true });
};
