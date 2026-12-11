require("dotenv").config();
const express = require("express");
const cors = require("cors");
const conexion = require("./db");
const Resena = require("./mongo");
const { subirImagenCloudinary } = require("./cloudinary");

const app = express();

app.use(cors());
app.use(express.json({ limit: "25mb" }));

conexion.query(
  "SHOW COLUMNS FROM productos LIKE 'imagen_url'",
  (err, resultados) => {
    if (!err && Array.isArray(resultados) && resultados.length === 0) {
      conexion.query(
        "ALTER TABLE productos ADD COLUMN imagen_url VARCHAR(500) DEFAULT NULL",
        (errAlter) => {
          if (!errAlter) {
            console.log(
              "Columna 'imagen_url' verificada/agregada en la tabla 'productos' (MySQL).",
            );
          }
        },
      );
    }
  },
);

app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente");
});

app.get("/productos", (req, res) => {
  const sql = "SELECT * FROM productos";
  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error("Error al consultar:", error);
      return res
        .status(500)
        .json({ mensaje: "Error al consultar los productos" });
    }
    res.json(resultados);
  });
});

app.post("/productos", async (req, res) => {
  try {
    const { nombre, precio, stock, imagenBase64, imagen_url } = req.body || {};
    let urlImagenFinal = imagen_url || null;

    if (typeof imagenBase64 === "string" && imagenBase64.trim() !== "") {
      urlImagenFinal = await subirImagenCloudinary(imagenBase64.trim());
    }

    const sql =
      "INSERT INTO productos (nombre, precio, stock, imagen_url) VALUES (?, ?, ?, ?)";
    const valores = [nombre, precio, stock, urlImagenFinal];

    conexion.query(sql, valores, (error, resultado) => {
      if (error) {
        console.error("Error al insertar:", error);
        return res
          .status(500)
          .json({ mensaje: "Error al crear el producto en MySQL" });
      }

      res.status(201).json({
        mensaje: "Producto creado correctamente",
        id: resultado.insertId,
        imagen_url: urlImagenFinal,
      });
    });
  } catch (error) {
    console.error("Error al subir imagen o crear producto:", error.message);
    res.status(500).json({
      mensaje: error.message || "Error al subir la imagen a Cloudinary",
    });
  }
});

app.put("/productos/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ mensaje: "ID de producto no válido" });
    }

    const { nombre, precio, stock, imagenBase64, imagen_url } = req.body || {};

    if (!nombre || precio === undefined || stock === undefined) {
      return res
        .status(400)
        .json({ mensaje: "Nombre, precio y stock son obligatorios" });
    }

    const precioNum = Number(precio);
    const stockNum = Number(stock);
    if (Number.isNaN(precioNum) || Number.isNaN(stockNum)) {
      return res
        .status(400)
        .json({ mensaje: "Precio y stock deben ser valores numéricos" });
    }

    let urlImagenFinal = imagen_url || null;

    if (typeof imagenBase64 === "string" && imagenBase64.trim() !== "") {
      urlImagenFinal = await subirImagenCloudinary(imagenBase64.trim());
    }

    const sql =
      "UPDATE productos SET nombre = ?, precio = ?, stock = ?, imagen_url = COALESCE(?, imagen_url) WHERE id = ?";
    const valores = [nombre, precioNum, stockNum, urlImagenFinal, id];

    conexion.query(sql, valores, (error, resultado) => {
      if (error) {
        console.error("Error al actualizar en MySQL:", error);
        return res.status(500).json({
          mensaje: "Error al actualizar el producto",
          detalle: error.sqlMessage,
        });
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
      }

      res.json({
        mensaje: "Producto actualizado correctamente",
        imagen_url: urlImagenFinal,
      });
    });
  } catch (error) {
    console.error("Error en PUT /productos/:id:", error);
    res.status(500).json({
      mensaje: error.message || "Error interno al actualizar el producto",
    });
  }
});

app.delete("/productos/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM productos WHERE id = ?";

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      console.error("Error al eliminar:", error);
      return res.status(500).json({ mensaje: "Error al eliminar el producto" });
    }
    res.json({ mensaje: "Producto eliminado correctamente" });
  });
});

app.post("/contacto", (req, res) => {
  const { nombre, email, asunto, mensaje } = req.body;

  if (!nombre || !email || !asunto || !mensaje) {
    return res
      .status(400)
      .json({ mensaje: "Todos los campos son obligatorios" });
  }

  const sql =
    "INSERT INTO mensajes_contacto (nombre, email, asunto, mensaje) VALUES (?, ?, ?, ?)";
  const valores = [nombre, email, asunto, mensaje];

  conexion.query(sql, valores, (error, resultado) => {
    if (error) {
      console.error("Error al guardar mensaje de contacto:", error);
      return res
        .status(500)
        .json({ mensaje: "Error al registrar el mensaje de contacto" });
    }

    res.status(201).json({
      mensaje: "Mensaje de contacto enviado con éxito",
      id: resultado.insertId,
    });
  });
});

app.get("/contacto", (req, res) => {
  const sql = "SELECT * FROM mensajes_contacto ORDER BY fecha_registro DESC";

  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error("Error al consultar mensajes de contacto:", error);
      return res
        .status(500)
        .json({ mensaje: "Error al consultar los mensajes de contacto" });
    }
    res.json(resultados);
  });
});

app.delete("/contacto/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM mensajes_contacto WHERE id = ?";

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      console.error("Error al eliminar mensaje de contacto:", error);
      return res
        .status(500)
        .json({ mensaje: "Error al eliminar el mensaje de contacto" });
    }
    res.json({ mensaje: "Mensaje eliminado correctamente" });
  });
});

app.get("/resenas", async (req, res) => {
  try {
    const resenas = await Resena.find().sort({ fecha: -1 });
    res.json(resenas);
  } catch (error) {
    console.error("Error al consultar reseñas:", error);
    res.status(500).json({ mensaje: "Error al consultar las reseñas" });
  }
});

app.post("/resenas", async (req, res) => {
  try {
    const { producto, cliente, calificacion, comentario, etiquetas, detalles } =
      req.body;

    if (!producto || !cliente || !calificacion || !comentario) {
      return res.status(400).json({
        mensaje:
          "Producto, cliente, calificación y comentario son obligatorios",
      });
    }

    const nuevaResena = new Resena({
      producto,
      cliente,
      calificacion: Number(calificacion),
      comentario,
      etiquetas: Array.isArray(etiquetas) ? etiquetas : [],
      detalles: {
        pros: detalles?.pros || "",
        contras: detalles?.contras || "",
      },
    });

    const resenaGuardada = await nuevaResena.save();

    res.status(201).json({
      mensaje: "Reseña registrada correctamente",
      id: resenaGuardada._id,
      documento: resenaGuardada,
    });
  } catch (error) {
    console.error("Error al crear reseña:", error);
    res.status(500).json({ mensaje: "Error al guardar la reseña" });
  }
});

app.put("/resenas/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { producto, cliente, calificacion, comentario, etiquetas, detalles } =
      req.body;

    const resenaActualizada = await Resena.findByIdAndUpdate(
      id,
      {
        producto,
        cliente,
        calificacion: Number(calificacion),
        comentario,
        etiquetas: Array.isArray(etiquetas) ? etiquetas : [],
        detalles: {
          pros: detalles?.pros || "",
          contras: detalles?.contras || "",
        },
      },
      { new: true, runValidators: true },
    );

    if (!resenaActualizada) {
      return res.status(404).json({ mensaje: "Reseña no encontrada" });
    }

    res.json({
      mensaje: "Reseña actualizada correctamente",
      documento: resenaActualizada,
    });
  } catch (error) {
    console.error("Error al actualizar reseña:", error);
    res.status(500).json({ mensaje: "Error al actualizar la reseña" });
  }
});

app.delete("/resenas/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const resenaEliminada = await Resena.findByIdAndDelete(id);

    if (!resenaEliminada) {
      return res.status(404).json({ mensaje: "Reseña no encontrada" });
    }

    res.json({ mensaje: "Reseña eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar reseña:", error);
    res.status(500).json({ mensaje: "Error al eliminar la reseña" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
