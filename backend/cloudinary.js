require("dotenv").config();
const cloudinary = require("cloudinary").v2;

const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || "").trim();
const apiKey = (process.env.CLOUDINARY_API_KEY || "").trim();
const apiSecret = (process.env.CLOUDINARY_API_SECRET || "").trim();

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

async function subirImagenCloudinary(imagenBase64) {
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Faltan las credenciales de Cloudinary en las variables de entorno",
    );
  }

  if (apiSecret.includes("...")) {
    throw new Error("Tu API_SECRET está incompleto");
  }

  if (!imagenBase64 || typeof imagenBase64 !== "string") {
    throw new Error("La imagen en Base64 no es válida");
  }

  const resultado = await cloudinary.uploader.upload(imagenBase64, {
    folder: "mi_tienda_productos",
    resource_type: "image",
  });

  return resultado.secure_url;
}

module.exports = { cloudinary, subirImagenCloudinary };
