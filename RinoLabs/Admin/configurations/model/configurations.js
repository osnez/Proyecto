import db from "../../../configs/db.js";

export const getLetterHeads = async () => {
  try {
    const [result] = await db.query("SELECT * FROM configuracion");

    return [result];
  } catch (error) {
    console.log(error);
  }
};

export const updateLetterHeadTop = async (data) => {
  try {
    const { url } = data;

    const result = await db.query("Call ActualizarMembrete ('S', ?)", [url]);

    console.log("MEMBRETE SUPERIOR ACTUALIZADO");
  } catch (error) {
    console.log(error);
  }
};

export const updateLetterHeadBottom = async (data) => {
  try {
    const { url } = data;

    const result = await db.query("Call ActualizarMembrete ('I', ?)", [url]);

    console.log("MEMBRETE INFERIOR ACTUALIZADO");
  } catch (error) {
    console.log(error);
  }
};
