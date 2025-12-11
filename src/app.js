const express = require("express");
const app = express();

// Configuración del puerto (elige una sola forma)
const port = process.env.PORT || 8000;

// Middlewares globales
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta raíz
app.get("/", (req, res) => {
  res.send("Hola mi server en Express");
});

// Importar rutas modulares
const routes = require("./routes");
app.use("/api", routes);

// Ejemplo de login/logout con cookies
app.post("/login", (req, res) => {
  // Aquí deberías implementar credencialesValidas y generarSessionId
  if (req.body.usuario === "admin" && req.body.password === "1234") {
    res.cookie("sessionId", "abc123", { httpOnly: true, secure: true });
    res.json({ mensaje: "Login exitoso" });
  } else {
    res.status(401).json({ error: "Credenciales inválidas" });
  }
});

app.post("/logout", (req, res) => {
  res.clearCookie("sessionId");
  res.json({ mensaje: "Sesión cerrada" });
});

// Ejemplo de endpoint con JSON
app.post("/api/producto", (req, res) => {
  const { nombre, precio } = req.body;

  if (!nombre || typeof nombre !== "string") {
    return res.status(400).json({ error: "Nombre inválido" });
  }
  if (!precio || typeof precio !== "number") {
    return res.status(400).json({ error: "Precio inválido" });
  }

  res.status(201).json({
    mensaje: "Producto creado correctamente",
    id: `prod_${Date.now()}`,
    nombre,
    precio,
  });
});

// Inicio del servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
