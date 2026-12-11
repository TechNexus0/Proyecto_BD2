require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
  override: true,
});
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
    throw new Error("Faltan las credenciales de Cloudinary en el archivo .env");
  }
  if (apiSecret.includes("...")) {
    throw new Error("Tu API_SECRET en .env esta incompleto");
  }
  if (typeof imagenBase64 !== "string" || imagenBase64.trim() === "") {
    throw new Error("La imagen en Base64 no es válida");
  }

  try {
    const resultado = await cloudinary.uploader.upload(imagenBase64, {
      resource_type: "image",
    });

    return resultado.secure_url;
  } catch (error) {
    console.error("Detalle completo error Cloudinary:", {
      message: error?.message,
      http_code: error?.http_code,
      name: error?.name,
      errorObj: error?.error,
    });
    const detalle =
      error?.error?.message ||
      error?.message ||
      `HTTP ${error?.http_code || "desconocido"}`;
    throw new Error(
      `Error Cloudinary (${error?.http_code || "403"}): ${detalle}`,
    );
  }
}

module.exports = { cloudinary, subirImagenCloudinary };
