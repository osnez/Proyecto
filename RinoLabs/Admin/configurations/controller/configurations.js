import path from "path";
import multer from "multer";
import {
  getLetterHeads,
  updateLetterHeadBottom,
  updateLetterHeadTop,
} from "../model/configurations.js";

// 📂 Configuración de almacenamiento en disco
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/configs"); // Carpeta donde se guardan las imágenes
  },
  filename: (req, file, cb) => {
    // Nombre único: "letterheadTop_123456.png"
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}_${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });

export const GetLetterHeads = async (req, res) => {
  try {
    const [result] = await getLetterHeads();
    res.status(200).json({ result });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "ERROR AL OBTENER LOS MEMBRETES" });
  }
};

export const UpdateLetterHeadTop = (req, res) => {
  const singleUpload = upload.single("letterheadTop");

  singleUpload(req, res, async (err) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Error al subir el archivo", error: err });
    }

    try {
      const filePath = `/uploads/configs/${req.file.filename}`; // Ruta accesible al cliente

      await updateLetterHeadTop({ url: filePath });

      res.status(200).json({
        message: "Membrete superior actualizado",
        filePath,
      });
    } catch (error) {
      console.log(error);
      res
        .status(500)
        .json({ message: "Error al actualizar el membrete superior" });
    }
  });
};

export const UpdateLetterHeadBottom = (req, res) => {
  const singleUpload = upload.single("letterheadBottom");

  singleUpload(req, res, async (err) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Error al subir el archivo", error: err });
    }

    try {
      const filePath = `/uploads/configs/${req.file.filename}`;

      await updateLetterHeadBottom({ url: filePath });

      res.status(200).json({
        message: "Membrete inferior actualizado",
        filePath,
      });
    } catch (error) {
      console.log(error);
      res
        .status(500)
        .json({ message: "Error al actualizar el membrete inferior" });
    }
  });
};
