const espress = require('express');
const router = XPathExpression.Router();

// Estado en memoria (simulación)
let users = [
  {
    id: "b42f53fa-7b30-4b91-8d36-dc1c6ef27611",
    name: "Carlos Navia",
    email: "carlos@example.com",
    role: "user",
    createdAt: "2025-09-12T12:00:00Z"
  }
];


// GET/api/v1/users
router.get('/',(req,res) => {
    res.send ('Lista de usuarios');
});

// GET /users/:id
router.get('/:id', (req, res) => {
  const { id } = req.params;   // 1
  const user = users.find(u => u.id === id);   // 2

  if (!user) {   // 3
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.status(200).json(user);   // 4
});

// POST /users
router.post('/', (req, res) => {
  const { name, email, role } = req.body;   // 1

  if (!name || !email) {   // 2
    return res.status(400).json({ error: 'Name y email son requeridos' });
  }

  const newUser = {   // 3
    id: `${Date.now()}`,  // identificador temporal
    name,
    email,
    role: role || 'user',  // valor por defecto si no envían rol
    createdAt: new Date().toISOString()
  };

  users.push(newUser);   // 4

  res.status(201).json(newUser);   // 5
});

// Aqui empieza el codigo
const express = require('express');
const app = express();

// Ruta básica en la raíz
app.get('/', (req, res) => {
  res.send('¡Bienvenido a mi aplicación Express!');
});

app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});

// Página principal
app.get('/', (req, res) => {
  res.send('<h1>Página Principal</h1>');
});

// Página de contacto
app.get('/contacto', (req, res) => {
  res.send('<h1>Página de Contacto</h1>');
});

// Página de servicios
app.get('/servicios', (req, res) => {
  res.send('<h1>Nuestros Servicios</h1>');
});

// Información de la empresa
app.get('/acerca-de', (req, res) => {
  res.send('<h1>Acerca de Nosotros</h1>');
});

// Rutas de productos
app.get('/productos', (req, res) => {
  res.send('Lista de todos los productos');
});

app.get('/productos/electronicos', (req, res) => {
  res.send('Productos electrónicos');
});

app.get('/productos/ropa', (req, res) => {
  res.send('Productos de ropa');
});

// Rutas de usuario
app.get('/usuario/perfil', (req, res) => {
  res.send('Perfil del usuario');
});

app.get('/usuario/configuracion', (req, res) => {
  res.send('Configuración del usuario');
});

app.get('/informacion', (req, res) => {
  // Acceso a información de la solicitud
  const metodo = req.method;
  const url = req.url;
  const headers = req.headers;

  // Construcción de respuesta personalizada
  const respuesta = `
    <h2>Información de la solicitud</h2>
    <p>Método: ${metodo}</p>
    <p>URL: ${url}</p>
    <p>User-Agent: ${headers['user-agent']}</p>
  `;

  res.send(respuesta);
});

// Envío de texto plano
app.get('/texto', (req, res) => {
  res.send('Este es un texto simple');
});

// Envío de HTML
app.get('/html', (req, res) => {
  res.send('<h1>Contenido HTML</h1><p>Párrafo de ejemplo</p>');
});

// Envío de números
app.get('/numero', (req, res) => {
  res.send(42);
});

// Envío de arrays
app.get('/lista', (req, res) => {
  res.send(['manzana', 'naranja', 'plátano']);
});

app.get('/exito', (req, res) => {
  res.status(200).send('Operación exitosa');
});

app.get('/no-encontrado', (req, res) => {
  res.status(404).send('Recurso no encontrado');
});

app.get('/error-servidor', (req, res) => {
  res.status(500).send('Error interno del servidor');
});

app.get('/creado', (req, res) => {
  res.status(201).send('Recurso creado exitosamente');
});

// Coincide con cualquier ruta que comience con /archivos/
app.get('/archivos/*', (req, res) => {
  res.send(`Accediendo a archivo: ${req.url}`);
});

// Coincide con rutas que terminen en .txt
app.get('*.txt', (req, res) => {
  res.send('Archivo de texto solicitado');
});

// Ruta que captura todo lo que no coincida con otras rutas
app.get('*', (req, res) => {
  res.status(404).send('Página no encontrada');
});

//Segunda parte de codigo

app.get('/info', (req, res) => {
  // Acceso directo al objeto headers
  console.log(req.headers['user-agent']);
  console.log(req.headers.authorization);

  // Método get() (insensible a mayúsculas)
  console.log(req.get('Content-Type'));
  console.log(req.get('Accept'));
});

app.get('/cliente-info', (req, res) => {
  console.log('IP del cliente:', req.ip);
  console.log('IPs (si hay proxies):', req.ips);
  console.log('Protocolo:', req.protocol); // 'http' o 'https'
  console.log('Subdominio:', req.subdomains);
});

// Configuración para JSON
app.use(express.json());

// Configuración para formularios
app.use(express.urlencoded({ extended: true }));

app.post('/usuarios', (req, res) => {
  const { nombre, email, edad } = req.body;
  console.log('Datos recibidos:', { nombre, email, edad });
});

app.post('/upload', (req, res) => {
  if (req.is('application/json')) {
    console.log('Contenido JSON recibido');
  } else if (req.is('multipart/form-data')) {
    console.log('Formulario con archivos');
  } else if (req.is('text/*')) {
    console.log('Contenido de texto');
  }
});

app.get('/perfil', (req, res) => {
  const sessionId = req.cookies.sessionId;
  const preferences = req.cookies.userPrefs;
  console.log('Session ID:', sessionId);
  console.log('Preferencias:', preferences);
});

app.get('/api/productos/:categoria', (req, res) => {
  // Parámetros de ruta
  const categoria = req.params.categoria;

  // Query parameters
  const { limite = 10, orden = 'nombre', filtro } = req.query;

  // Headers
  const userAgent = req.get('User-Agent');
  const acceptLanguage = req.get('Accept-Language');

  // Información de la solicitud
  console.log(`Solicitud ${req.method} desde ${req.ip}`);
  console.log(`Categoría: ${categoria}`);
  console.log(`Límite: ${limite}, Orden: ${orden}`);

  if (filtro) {
    console.log(`Filtro aplicado: ${filtro}`);
  }

  // Lógica de negocio basada en los datos del request
  const productos = obtenerProductos(categoria, { limite, orden, filtro });

  res.json(productos);
});

app.get('/texto', (req, res) => {
  res.send('Hola mundo'); // Content-Type: text/html
});

app.get('/numero', (req, res) => {
  res.send(404); // Envía el número como código de estado
});

app.get('/objeto', (req, res) => {
  res.send({ mensaje: 'Datos del servidor' }); // Content-Type: application/json
});

app.post('/api/usuarios', (req, res) => {
  // Recurso creado exitosamente
  res.status(201).json({
    mensaje: 'Usuario creado',
    id: 123
  });
});

app.get('/api/usuarios/:id', (req, res) => {
  const usuario = buscarUsuario(req.params.id);

  if (!usuario) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    });
  }

  res.json(usuario);
});

app.get('/api/datos', (req, res) => {
  // Establecer un header individual
  res.set('X-API-Version', '1.0');

  // Establecer múltiples headers
  res.set({
    'Cache-Control': 'no-cache',
    'X-Powered-By': 'Express 5'
  });

  res.json({ datos: 'información importante' });
});

app.get('/descarga', (req, res) => {
  res.type('application/pdf');
  res.attachment('documento.pdf');
  // Lógica para enviar el archivo
});

app.get('/admin', (req, res) => {
  if (!usuarioAutenticado(req)) {
    return res.redirect('/login');
  }
  res.send('Panel de administración');
});

app.post('/procesar-formulario', (req, res) => {
  // Procesar datos del formulario
  procesarDatos(req.body);

  // Redirección con código de estado específico
  res.redirect(303, '/confirmacion');
});

app.get('/documento/:nombre', (req, res) => {
  const nombreArchivo = req.params.nombre;
  const rutaCompleta = path.join(__dirname, 'documentos', nombreArchivo);

  res.sendFile(rutaCompleta, (err) => {
    if (err) {
      res.status(404).send('Archivo no encontrado');
    }
  });
});

app.get('/descargar/:archivo', (req, res) => {
  const archivo = req.params.archivo;
  const ruta = path.join(__dirname, 'descargas', archivo);

  // Descarga con nombre personalizado
  res.download(ruta, `backup-${archivo}`, (err) => {
    if (err) {
      res.status(500).send('Error en la descarga');
    }
  });
});

app.put('/usuarios/:id', (req, res) => {
  const { id } = req.params;
  const datosCompletos = req.body;

  // PUT espera todos los campos del usuario
  const usuarioActualizado = {
    nombre: datosCompletos.nombre,
    email: datosCompletos.email,
    edad: datosCompletos.edad,
    telefono: datosCompletos.telefono
  };

  // Reemplaza completamente el recurso
  usuarios[id] = usuarioActualizado;
  res.json(usuarioActualizado);
});

app.patch('/usuarios/:id', (req, res) => {
  const { id } = req.params;
  const cambiosParciales = req.body;

  // PATCH solo modifica los campos enviados
  const usuarioExistente = usuarios[id];
  const usuarioActualizado = {
    ...usuarioExistente,
    ...cambiosParciales
  };

  usuarios[id] = usuarioActualizado;
  res.json(usuarioActualizado);
});


app.patch('/productos/:id', (req, res) => {
  const { id } = req.params;
  const producto = productos[id];

  // Operación idempotente: asignación directa
  if (req.body.precio) {
    producto.precio = req.body.precio;
  }

  // Operación no idempotente: incremento
  if (req.body.incrementarStock) {
    producto.stock += req.body.incrementarStock;
  }

  res.json(producto);
});

app.put('/articulos/:id', (req, res) => {
  const camposRequeridos = ['titulo', 'contenido', 'autor', 'fechaPublicacion'];

  // PUT requiere validación completa
  const camposFaltantes = camposRequeridos.filter(campo => !req.body[campo]);

  if (camposFaltantes.length > 0) {
    return res.status(400).json({
      error: `Campos requeridos faltantes: ${camposFaltantes.join(', ')}`});
  }

  // Proceder con la actualización completa
  articulos[req.params.id] = req.body;
  res.json(req.body);
});

app.patch('/articulos/:id', (req, res) => {
  const camposPermitidos = ['titulo', 'contenido', 'tags'];
  const actualizacion = {};

  // PATCH valida solo los campos enviados
  for (const campo of camposPermitidos) {
    if (req.body[campo] !== undefined) {
      actualizacion[campo] = req.body[campo];
    }
  }

  if (Object.keys(actualizacion).length === 0) {
    return res.status(400).json({
      error: 'No se proporcionaron campos válidos para actualizar'
    });
  }

  Object.assign(articulos[req.params.id], actualizacion);
  res.json(articulos[req.params.id]);
});

// Actualización completa de perfil de usuario
app.put('/perfiles/:userId', (req, res) => {
  const perfilCompleto = {
    nombre: req.body.nombre,
    apellido: req.body.apellido,
    email: req.body.email,
    biografia: req.body.biografia || '',
    configuracionPrivacidad: req.body.configuracionPrivacidad || {}
  };

  perfiles[req.params.userId] = perfilCompleto;
  res.json(perfilCompleto);
});

// Actualización parcial del estado de pedido
app.patch('/pedidos/:id/estado', (req, res) => {
  const pedido = pedidos[req.params.id];

  if (req.body.estado) {
    pedido.estado = req.body.estado;
    pedido.fechaActualizacion = new Date();
  }

  res.json(pedido);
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

app.patch('/documentos/:id', (req, res) => {
  const { id } = req.params;
  const documento = documentos[id];

  // Preservar metadatos del sistema
  const documentoActualizado = {
    ...documento,
    ...req.body,
    id: documento.id, // ID inmutable
    fechaCreacion: documento.fechaCreacion, // Preservar fecha original
    fechaModificacion: new Date(), // Actualizar timestamp
    version: documento.version + 1 // Incrementar versión
  };

  documentos[id] = documentoActualizado;
  res.json(documentoActualizado);
});

app.patch('/documentos/:id', (req, res) => {
  const { id } = req.params;
  const documento = documentos[id];

  // Preservar metadatos del sistema
  const documentoActualizado = {
    ...documento,
    ...req.body,
    id: documento.id, // ID inmutable
    fechaCreacion: documento.fechaCreacion, // Preservar fecha original
    fechaModificacion: new Date(), // Actualizar timestamp
    version: documento.version + 1 // Incrementar versión
  };

  documentos[id] = documentoActualizado;
  res.json(documentoActualizado);
});

const validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

app.patch('/usuarios/:id', (req, res) => {
  const { id } = req.params;
  const usuario = usuarios[id];

  // Validar solo campos presentes en la actualización
  if (req.body.email && !validarEmail(req.body.email)) {
    return res.status(400).json({
      error: 'Formato de email inválido'
    });
  }

  if (req.body.edad && (req.body.edad < 0 || req.body.edad > 120)) {
    return res.status(400).json({
      error: 'Edad debe estar entre 0 y 120 años'
    });
  }

  // Aplicar cambios validados
  Object.assign(usuario, req.body);
  res.json(usuario);
});

app.put('/proyectos/:id', (req, res) => {
  const { id } = req.params;
  const proyecto = proyectos[id];

  // Validar que los usuarios asignados existen
  if (req.body.equipoAsignado) {
    const usuariosInvalidos = req.body.equipoAsignado.filter(
      userId => !usuarios[userId]
    );

    if (usuariosInvalidos.length > 0) {
      return res.status(400).json({
        error: 'Usuarios no encontrados',
        usuariosInvalidos
      });
    }
  }

  // Actualizar proyecto manteniendo integridad
  proyectos[id] = {
    ...req.body,
    id: proyecto.id,
    fechaCreacion: proyecto.fechaCreacion,
    fechaModificacion: new Date()
  };

  res.json(proyectos[id]);
});

app.delete('/ruta', (req, res) => {
  // Lógica de eliminación
});

app.delete('/usuarios/:id', (req, res) => {
  const userId = req.params.id;

  // Simulación de eliminación de base de datos
  const usuarioEliminado = eliminarUsuario(userId);

  if (usuarioEliminado) {
    res.status(204).send(); // 204 No Content - eliminación exitosa
  } else {
    res.status(404).json({ error: 'Usuario no encontrado' });
  }
});

app.delete('/productos/:id', async (req, res) => {
  const productId = parseInt(req.params.id);

  // Verificar si el producto existe
  const producto = await buscarProducto(productId);

  if (!producto) {
    return res.status(404).json({
      error: 'Producto no encontrado',
      id: productId
    });
  }

  // Proceder con la eliminación
  await eliminarProducto(productId);

  res.status(204).send();
});

app.delete('/tareas/:id', (req, res) => {
  const tareaId = req.params.id;
  const tarea = buscarTarea(tareaId);

  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  eliminarTarea(tareaId);

  // Devolver información del recurso eliminado
  res.status(200).json({
    mensaje: 'Tarea eliminada correctamente',
    tarea: {
      id: tarea.id,
      titulo: tarea.titulo,
      fechaEliminacion: new Date().toISOString()
    }
  });
});

app.delete('/archivos', (req, res) => {
  const ids = req.query.ids;

  if (!ids) {
    return res.status(400).json({
      error: 'Se requiere especificar los IDs a eliminar'
    });
  }

  // Convertir string de IDs separados por coma a array
  const idsArray = ids.split(',').map(id => parseInt(id.trim()));
  const resultados = [];

  idsArray.forEach(id => {
    const eliminado = eliminarArchivo(id);
    resultados.push({ id, eliminado });
  });

  res.status(200).json({
    mensaje: 'Proceso de eliminación completado',
    resultados
  });
});

app.delete('/comentarios/:id', async (req, res) => {
  try {
    const comentarioId = req.params.id;

    // Validar formato del ID
    if (!comentarioId.match(/^\d+$/)) {
      return res.status(400).json({
        error: 'ID de comentario inválido'
      });
    }

    const resultado = await eliminarComentario(comentarioId);

    if (resultado.error) {
      return res.status(500).json({
        error: 'Error interno del servidor',
        detalle: resultado.error
      });
    }

    res.status(204).send();

  } catch (error) {
    console.error('Error eliminando comentario:', error);
    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }
});

app.delete('/posts/:id', (req, res) => {
  const postId = req.params.id;
  const usuarioId = req.headers['user-id']; // Simulando autenticación

  const post = buscarPost(postId);

  if (!post) {
    return res.status(404).json({ error: 'Post no encontrado' });
  }

  // Verificar permisos de eliminación
  if (post.autorId !== usuarioId) {
    return res.status(403).json({
      error: 'No tienes permisos para eliminar este post'
    });
  }

  eliminarPost(postId);
  res.status(204).send();
});

app.delete('/documentos/:id', (req, res) => {
  const documentoId = req.params.id;
  const confirmacion = req.query.confirm;

  if (confirmacion !== 'true') {
    return res.status(400).json({
      error: 'Eliminación requiere confirmación',
      mensaje: 'Añade ?confirm=true para confirmar la eliminación',
      recurso: { id: documentoId, tipo: 'documento' }
    });
  }

  // Proceder con la eliminación confirmada
  const eliminado = eliminarDocumento(documentoId);

  if (eliminado) {
    res.status(204).send();
  } else {
    res.status(404).json({ error: 'Documento no encontrado' });
  }
});

app.delete('/cuentas/:id', (req, res) => {
  const cuentaId = req.params.id;
  const tokenConfirmacion = req.headers['confirmation-token'];

  if (!tokenConfirmacion) {
    return res.status(400).json({
      error: 'Token de confirmación requerido',
      instrucciones: 'Incluye el header confirmation-token'
    });
  }

  // Validar token de confirmación
  const tokenValido = validarTokenConfirmacion(tokenConfirmacion, cuentaId);

  if (!tokenValido) {
    return res.status(403).json({
      error: 'Token de confirmación inválido o expirado'
    });
  }

  // Eliminar cuenta tras confirmación válida
  eliminarCuenta(cuentaId);

  res.status(200).json({
    mensaje: 'Cuenta eliminada correctamente',
    timestamp: new Date().toISOString()
  });
});

// Paso 1: Solicitar confirmación de eliminación
app.post('/proyectos/:id/solicitar-eliminacion', (req, res) => {
  const proyectoId = req.params.id;
  const proyecto = buscarProyecto(proyectoId);

  if (!proyecto) {
    return res.status(404).json({ error: 'Proyecto no encontrado' });
  }

  // Generar token temporal para confirmación
  const tokenConfirmacion = generarTokenTemporal(proyectoId);

  res.status(200).json({
    mensaje: 'Solicitud de eliminación registrada',
    tokenConfirmacion,
    expiraEn: '5 minutos',
    proyecto: {
      id: proyecto.id,
      nombre: proyecto.nombre
    }
  });
});

// Paso 2: Ejecutar eliminación con confirmación
app.delete('/proyectos/:id/confirmar', (req, res) => {
  const proyectoId = req.params.id;
  const { tokenConfirmacion } = req.body;

  if (!verificarTokenTemporal(tokenConfirmacion, proyectoId)) {
    return res.status(400).json({
      error: 'Token de confirmación inválido o expirado',
      accion: 'Solicita un nuevo token de eliminación'
    });
  }

  // Proceder con eliminación confirmada
  eliminarProyecto(proyectoId);
  invalidarTokenTemporal(tokenConfirmacion);

  res.status(204).send();
});

app.delete('/categorias/:id', async (req, res) => {
  const categoriaId = req.params.id;
  const forzarEliminacion = req.query.force === 'true';

  const categoria = await buscarCategoria(categoriaId);

  if (!categoria) {
    return res.status(404).json({ error: 'Categoría no encontrada' });
  }

  // Verificar dependencias antes de eliminar
  const productosAsociados = await contarProductosEnCategoria(categoriaId);

  if (productosAsociados > 0 && !forzarEliminacion) {
    return res.status(409).json({
      error: 'La categoría contiene productos asociados',
      detalles: {
        categoria: categoria.nombre,
        productosAfectados: productosAsociados,
        consecuencias: [
          'Se eliminarán todos los productos asociados',
          'Esta acción no se puede deshacer'
        ]
      },
      confirmacion: 'Añade ?force=true para proceder con la eliminación'
    });
  }

  // Eliminar categoría y productos asociados
  await eliminarCategoriaCompleta(categoriaId);

  res.status(200).json({
    mensaje: 'Categoría eliminada correctamente',
    productosEliminados: productosAsociados
  });
});

app.delete('/bases-datos/:id', (req, res) => {
  const baseDatosId = req.params.id;
  const tiempoConfirmacion = req.headers['confirmation-timestamp'];

  if (!tiempoConfirmacion) {
    return res.status(400).json({
      error: 'Confirmación temporal requerida',
      instrucciones: 'Espera 30 segundos y reenvía con confirmation-timestamp',
      timestamp: Date.now()
    });
  }

  const tiempoTranscurrido = Date.now() - parseInt(tiempoConfirmacion);
  const tiempoMinimo = 30000; // 30 segundos

  if (tiempoTranscurrido < tiempoMinimo) {
    const tiempoRestante = Math.ceil((tiempoMinimo - tiempoTranscurrido) / 1000);

    return res.status(425).json({
      error: 'Tiempo de confirmación insuficiente',
      tiempoRestante: `${tiempoRestante} segundos`,
      razon: 'Medida de seguridad para operaciones críticas'
    });
  }

  // Proceder con eliminación tras tiempo de espera
  eliminarBaseDatos(baseDatosId);

  res.status(204).send();
});

app.delete('/servidores/:id', (req, res) => {
  const servidorId = req.params.id;
  const {
    confirmacionTexto,
    tokenAutorizacion,
    motivoEliminacion
  } = req.body;

  const servidor = buscarServidor(servidorId);

  if (!servidor) {
    return res.status(404).json({ error: 'Servidor no encontrado' });
  }

  // Validar confirmación textual
  const textoEsperado = `ELIMINAR-${servidor.nombre}`;
  if (confirmacionTexto !== textoEsperado) {
    return res.status(400).json({
      error: 'Confirmación textual incorrecta',
      esperado: textoEsperado,
      recibido: confirmacionTexto
    });
  }

  // Validar token de autorización
  if (!validarTokenAutorizacion(tokenAutorizacion)) {
    return res.status(403).json({
      error: 'Token de autorización inválido'
    });
  }

  // Validar motivo de eliminación
  if (!motivoEliminacion || motivoEliminacion.length < 10) {
    return res.status(400).json({
      error: 'Motivo de eliminación requerido',
      requisito: 'Mínimo 10 caracteres explicando la razón'
    });
  }

  // Registrar eliminación con auditoría
  registrarEliminacionServidor(servidorId, motivoEliminacion);
  eliminarServidor(servidorId);

  res.status(200).json({
    mensaje: 'Servidor eliminado correctamente',
    auditoria: {
      servidor: servidor.nombre,
      motivo: motivoEliminacion,
      timestamp: new Date().toISOString()
    }
  });
});


module.exports = router;