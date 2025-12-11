const express = require("express"); // Import express
const app = express(); // Create an instance of express
const port = 8000; // puerto de escucha

// Inicializacion del servidor y primera ruta
app.get("/", (req, res) => {
  res.send("Hola mi server en Express");
});

// Inicio del servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});


const { port } = require('./config/env'); // Import the port from the env file

// Inicializacion del servidor y primera ruta
app.get("/", (req, res) => {
  res.send("Hola mi server en Express");
});

// Inicio del servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});


// Importar rutas
const routes = require('./routes');

// Middleware para parsear JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hola mi server en Express");
});

// Configurar rutas con prefijo /api
app.use('/api', routes);

app.listen(port,() => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
})

app.post('/login', (req, res) => {
  // Validar credenciales
  if (credencialesValidas(req.body)) {
    // Cookie simple
    res.cookie('sessionId', generarSessionId());

    // Cookie con opciones
    res.cookie('userPrefs', JSON.stringify(preferencias), {
      maxAge: 24 * 60 * 60 * 1000, // 24 horas
      httpOnly: true,
      secure: true
    });

    res.json({ mensaje: 'Login exitoso' });
  } else {
    res.status(401).json({ error: 'Credenciales inválidas' });
  }
});

app.post('/logout', (req, res) => {
  res.clearCookie('sessionId');
  res.clearCookie('userPrefs');
  res.json({ mensaje: 'Sesión cerrada' });
});

app.get('/perfil/:id', (req, res) => {
  const usuario = obtenerUsuario(req.params.id);

  res.render('perfil', {
    titulo: 'Perfil de Usuario',
    usuario: usuario,
    fechaActual: new Date()
  });
});

const express = require('express');
const app = express();

// Habilitar procesamiento de JSON
app.use(express.json());

app.post('/api/usuario', (req, res) => {
    // Los datos JSON están disponibles en req.body
    const { nombre, email, preferencias } = req.body;

    res.json({
        mensaje: 'Datos JSON recibidos correctamente',
        usuario: {
            nombre,
            email,
            preferencias
        }
    });
});

app.use(express.json());

app.post('/api/configuracion', (req, res) => {
    // JSON permite estructuras nativas complejas
    const configuracion = req.body;

    // Ejemplo de estructura JSON compleja:
    // {
    //   "usuario": {
    //     "id": 123,
    //     "activo": true
    //   },
    //   "permisos": ["leer", "escribir"],
    //   "metadata": {
    //     "version": "2.1",
    //     "timestamp": 1640995200000
    //   }
    // }

    console.log('Tipo de datos recibidos:', typeof configuracion.usuario.activo); // boolean
    console.log('Array de permisos:', Array.isArray(configuracion.permisos)); // true

    res.json({
        mensaje: 'Configuración actualizada',
        procesado: true
    });
});

// Configuración con opciones personalizadas
app.use(express.json({
    limit: '50mb',        // Límite de tamaño
    strict: true,         // Solo acepta arrays y objetos
    type: 'application/json' // Tipo MIME específico
}));

app.post('/api/datos-grandes', (req, res) => {
    // Manejar datos JSON de gran tamaño
    const datosCompletos = req.body;

    if (Object.keys(datosCompletos).length === 0) {
        return res.status(400).json({
            error: 'No se recibieron datos JSON válidos'
        });
    }

    res.json({
        mensaje: 'Datos procesados exitosamente',
        elementos: Object.keys(datosCompletos).length
    });
});

app.post('/api/producto', (req, res) => {
    const { nombre, precio, especificaciones, tags } = req.body;

    // Validar tipos de datos específicos
    if (typeof nombre !== 'string' || nombre.trim().length === 0) {
        return res.status(400).json({
            error: 'El nombre debe ser una cadena de texto válida'
        });
    }

    if (typeof precio !== 'number' || precio <= 0) {
        return res.status(400).json({
            error: 'El precio debe ser un número positivo'
        });
    }

    // Validar objetos anidados
    if (especificaciones && typeof especificaciones !== 'object') {
        return res.status(400).json({
            error: 'Las especificaciones deben ser un objeto'
        });
    }

    // Validar arrays
    if (tags && !Array.isArray(tags)) {
        return res.status(400).json({
            error: 'Los tags deben ser un array'
        });
    }

    res.status(201).json({
        mensaje: 'Producto creado correctamente',
        id: `prod_${Date.now()}`});
});

app.use(express.json());

// Middleware para manejar errores de JSON malformado
app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
        return res.status(400).json({
            error: 'JSON malformado',
            mensaje: 'Verifica la sintaxis del JSON enviado'
        });
    }
    next(error);
});

app.post('/api/datos', (req, res) => {
    // Si llegamos aquí, el JSON es válido
    res.json({
        mensaje: 'JSON procesado correctamente',
        datos: req.body
    });
});

const express = require('express');
const app = express();

// Configurar múltiples middlewares de parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.post('/api/flexible', (req, res) => {
    // Esta ruta puede recibir tanto JSON como datos de formulario
    const contentType = req.get('Content-Type');

    if (contentType && contentType.includes('application/json')) {
        // Procesamiento específico para JSON
        res.json({
            tipo: 'JSON',
            datos: req.body,
            estructura: typeof req.body
        });
    } else {
        // Procesamiento para datos de formulario
        res.json({
            tipo: 'Formulario',
            datos: req.body,
            estructura: 'object'
        });
    }
});

// Configuración optimizada para producción
app.use(express.json({
    limit: '1mb',           // Límite conservador
    strict: true,           // Validación estricta
    verify: (req, res, buf, encoding) => {
        // Verificación personalizada del contenido
        if (buf.length === 0) {
            throw new Error('Cuerpo de petición vacío');
        }
    }
}));

app.post('/api/optimizado', (req, res) => {
    // Procesamiento eficiente de datos JSON
    const inicio = Date.now();

    // Lógica de procesamiento
    const resultado = {
        datos: req.body,
        procesado: true
    };

    const tiempoProcesamiento = Date.now() - inicio;

    res.json({
        ...resultado,
        rendimiento: `${tiempoProcesamiento}ms`});
});

const verificarRecursoExiste = (coleccion, id) => {
  return coleccion[id] !== undefined;
};

app.put('/productos/:id', (req, res) => {
  const { id } = req.params;

  if (!verificarRecursoExiste(productos, id)) {
    return res.status(404).json({
      error: 'Producto no encontrado',
      id: id
    });
  }

  // Proceder con la actualización
  productos[id] = req.body;
  res.json(productos[id]);
});


