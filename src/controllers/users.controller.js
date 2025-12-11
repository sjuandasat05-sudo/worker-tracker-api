app.get('/usuario', (req, res) => {
  const usuario = {
    id: 1,
    nombre: 'Ana García',
    email: 'ana@ejemplo.com',
    activo: true
  };

  res.json(usuario);
});

app.get('/productos', (req, res) => {
  const productos = [
    {
      id: 1,
      nombre: 'Laptop',
      precio: 899.99,
      categoria: 'Electrónicos'
    },
    {
      id: 2,
      nombre: 'Smartphone',
      precio: 599.99,
      categoria: 'Electrónicos'
    },
    {
      id: 3,
      nombre: 'Auriculares',
      precio: 149.99,
      categoria: 'Accesorios'
    }
  ];

  res.json(productos);
});

app.get('/estadisticas', (req, res) => {
  const respuesta = {
    exito: true,
    mensaje: 'Estadísticas obtenidas correctamente',
    datos: {
      usuariosActivos: 1250,
      ventasHoy: 45,
      ingresosMes: 15750.50
    },
    timestamp: new Date().toISOString()
  };

  res.json(respuesta);
});

app.get('/perfil', (req, res) => {
  // Simulamos que el usuario no existe
  const usuarioEncontrado = false;

  if (!usuarioEncontrado) {
    return res.status(404).json({
      error: true,
      mensaje: 'Usuario no encontrado',
      codigo: 'USER_NOT_FOUND'
    });
  }

  // Si el usuario existe
  res.status(200).json({
    id: 123,
    nombre: 'Carlos Ruiz',
    ultimoAcceso: '2024-01-15T10:30:00Z'
  });
});

app.get('/pedido', (req, res) => {
  const pedido = {
    id: 'PED-2024-001',
    fecha: '2024-01-15',
    cliente: {
      id: 456,
      nombre: 'María López',
      direccion: {
        calle: 'Gran Vía 123',
        ciudad: 'Madrid',
        codigoPostal: '28013'
      }
    },
    items: [
      {
        producto: 'Camiseta',
        cantidad: 2,
        precioUnitario: 25.99
      },
      {
        producto: 'Pantalón',
        cantidad: 1,
        precioUnitario: 45.50
      }
    ],
    total: 97.48
  };

  res.json(pedido);
});

app.get('/datos-especiales', (req, res) => {
  const datos = {
    fecha: new Date(),           // Se convierte a string ISO
    numero: 42,                  // Se mantiene como número
    decimal: 3.14159,           // Se mantiene como decimal
    booleano: true,             // Se mantiene como boolean
    nulo: null,                 // Se mantiene como null
    indefinido: undefined,      // Se omite del JSON final
    funcion: () => 'test'       // Se omite del JSON final
  };

  res.json(datos);
});

app.get('/api/info', (req, res) => {
  const informacion = {
    version: '1.2.0',
    nombre: 'Mi API Express',
    descripcion: 'API para gestión de productos',
    endpoints: [
      '/productos',
      '/usuario',
      '/pedido',
      '/estadisticas'
    ],
    limitesRed: {
      requestsPorMinuto: 100,
      tamañoMaximo: '10MB'
    }
  };
//Segunda parte de codigos
  const express = require('express');
const app = express();

// Parámetro simple para capturar un ID
app.get('/usuarios/:id', (req, res) => {
  const userId = req.params.id;
  res.json({
    mensaje: `Datos del usuario ${userId}`,
    parametro: userId
  });
});

app.listen(3000);

// Múltiples parámetros para recursos anidados
app.get('/usuarios/:userId/posts/:postId', (req, res) => {
  const { userId, postId } = req.params;

  res.json({
    usuario: userId,
    publicacion: postId,
    ruta: `Usuario ${userId}, Post ${postId}`});
});

// Parámetros con diferentes niveles de anidamiento
app.get('/tiendas/:tiendaId/productos/:categoria/:productoId', (req, res) => {
  const { tiendaId, categoria, productoId } = req.params;

  res.json({
    tienda: tiendaId,
    categoria: categoria,
    producto: productoId
  });
});

// Validación de parámetros numéricos
app.get('/productos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  // Validación básica
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({
      error: 'ID debe ser un número positivo'
    });
  }

  res.json({
    producto: `Producto con ID ${id}`,
    tipo: typeof id
  });
});

// Validación de formato específico
app.get('/usuarios/:username', (req, res) => {
  const { username } = req.params;

  // Validar formato de username (solo letras y números)
  const formatoValido = /^[a-zA-Z0-9]+$/.test(username);

  if (!formatoValido) {
    return res.status(400).json({
      error: 'Username solo puede contener letras y números'
    });
  }

  res.json({ usuario: username });
});

// Parámetro opcional
app.get('/archivos/:carpeta/:archivo?', (req, res) => {
  const { carpeta, archivo } = req.params;

  if (archivo) {
    res.json({
      mensaje: `Archivo ${archivo} en carpeta ${carpeta}`});
  } else {
    res.json({
      mensaje: `Listando contenido de carpeta ${carpeta}`});
  }
});

// Comodín para capturar rutas anidadas
app.get('/docs/*', (req, res) => {
  const rutaCompleta = req.params[0]; // El comodín se almacena en índice 0
  res.json({
    ruta: rutaCompleta,
    segmentos: rutaCompleta.split('/')
  });
});

// API RESTful con parámetros
app.get('/api/clientes/:id', (req, res) => {
  const clienteId = req.params.id;
  // Simular búsqueda en base de datos
  res.json({
    id: clienteId,
    nombre: `Cliente ${clienteId}`});
});

app.put('/api/clientes/:id', (req, res) => {
  const clienteId = req.params.id;
  // Lógica de actualización
  res.json({
    mensaje: `Cliente ${clienteId} actualizado`});
});

// Rutas para diferentes formatos de respuesta
app.get('/reportes/:tipo/:formato', (req, res) => {
  const { tipo, formato } = req.params;

  const formatosPermitidos = ['json', 'xml', 'csv'];

  if (!formatosPermitidos.includes(formato)) {
    return res.status(400).json({
      error: 'Formato no soportado',
      formatos: formatosPermitidos
    });
  }

  res.json({
    reporte: tipo,
    formato: formato,
    datos: `Reporte ${tipo} en formato ${formato}`});
});



app.listen(3000);

// Manejo de valores múltiples
app.get('/buscar', (req, res) => {
  const { tags, formato } = req.query;

  // Si hay múltiples valores, Express crea un array automáticamente
  const tagsArray = Array.isArray(tags) ? tags : [tags].filter(Boolean);

  res.json({
    tags: tagsArray,
    formato: formato,
    cantidad: tagsArray.length
  });
});

// Validación y transformación de tipos
app.get('/api/usuarios', (req, res) => {
  const {
    pagina = '1',
    limite = '10',
    activo,
    buscar
  } = req.query;

  // Transformar y validar números
  const paginaNum = parseInt(pagina);
  const limiteNum = parseInt(limite);

  if (isNaN(paginaNum) || paginaNum < 1) {
    return res.status(400).json({
      error: 'Página debe ser un número mayor a 0'
    });
  }

  if (isNaN(limiteNum) || limiteNum < 1 || limiteNum > 100) {
    return res.status(400).json({
      error: 'Límite debe estar entre 1 y 100'
    });
  }

  // Transformar booleanos
  const esActivo = activo === 'true' ? true :
                   activo === 'false' ? false : null;

  res.json({
    paginacion: {
      pagina: paginaNum,
      limite: limiteNum
    },
    filtros: {
      activo: esActivo,
      buscar: buscar || null
    }
  });
});

// Combinando parámetros de ruta con query strings
app.get('/usuarios/:id/posts', (req, res) => {
  const { id } = req.params;
  const {
    estado = 'publicado',
    desde,
    hasta,
    incluir
  } = req.query;

  // Validar parámetro de ruta
  const userId = parseInt(id);
  if (isNaN(userId)) {
    return res.status(400).json({
      error: 'ID de usuario inválido'
    });
  }

  // Procesar fechas si están presentes
  const filtroFecha = {};
  if (desde) {
    const fechaDesde = new Date(desde);
    if (!isNaN(fechaDesde)) {
      filtroFecha.desde = fechaDesde;
    }
  }

  if (hasta) {
    const fechaHasta = new Date(hasta);
    if (!isNaN(fechaHasta)) {
      filtroFecha.hasta = fechaHasta;
    }
  }

  res.json({
    usuario: userId,
    filtros: {
      estado,
      fechas: filtroFecha,
      incluir: incluir ? incluir.split(',') : []
    }
  });
});

// Sistema de búsqueda y filtrado completo
app.get('/tienda/productos', (req, res) => {
  const {
    q: termino,           // término de búsqueda
    cat: categoria,       // categoría
    min: precioMin,       // precio mínimo
    max: precioMax,       // precio máximo
    sort: ordenar = 'nombre',  // ordenamiento
    dir: direccion = 'asc',    // dirección del ordenamiento
    page: pagina = '1',        // página actual
    size: tamaño = '20'        // elementos por página
  } = req.query;

  // Construir objeto de filtros
  const filtros = {};

  if (termino) {
    filtros.busqueda = termino.trim();
  }

  if (categoria) {
    filtros.categoria = categoria;
  }

  // Validar rangos de precio
  if (precioMin) {
    const min = parseFloat(precioMin);
    if (!isNaN(min) && min >= 0) {
      filtros.precioMinimo = min;
    }
  }

  if (precioMax) {
    const max = parseFloat(precioMax);
    if (!isNaN(max) && max > 0) {
      filtros.precioMaximo = max;
    }
  }

  // Validar ordenamiento
  const ordenamientosValidos = ['nombre', 'precio', 'fecha', 'popularidad'];
  const direccionesValidas = ['asc', 'desc'];

  const ordenFinal = ordenamientosValidos.includes(ordenar) ? ordenar : 'nombre';
  const direccionFinal = direccionesValidas.includes(direccion) ? direccion : 'asc';

  res.json({
    filtros,
    ordenamiento: {
      campo: ordenFinal,
      direccion: direccionFinal
    },
    paginacion: {
      pagina: parseInt(pagina) || 1,
      tamaño: Math.min(parseInt(tamaño) || 20, 100)
    }
  });
});

app.get('/usuarios', (req, res) => {
  console.log(req.url); // '/usuarios' o '/usuarios?page=1'
});

app.get('/productos', (req, res) => {
  console.log(req.path); // '/productos' (sin query string)
  console.log(req.url);  // '/productos?categoria=electronica'
});

app.all('/api/datos', (req, res) => {
  console.log(`Método utilizado: ${req.method}`); // GET, POST, PUT, etc.
});

app.get('/usuarios/:id', (req, res) => {
  const userId = req.params.id;
  console.log(`ID del usuario: ${userId}`);
});

app.get('/productos/:categoria/:id', (req, res) => {
  const { categoria, id } = req.params;
  console.log(`Categoría: ${categoria}, ID: ${id}`);
});

app.get('/buscar', (req, res) => {
  const { termino, limite, pagina } = req.query;
  console.log('Término de búsqueda:', termino);
  console.log('Límite:', limite || 10);
  console.log('Página:', pagina || 1);
});

// GET /buscar?termino=javascript&limite=20&pagina=2

app.get('/api/usuario', (req, res) => {
  const usuario = {
    id: 1,
    nombre: 'Ana García',
    email: 'ana@ejemplo.com'
  };
  res.json(usuario);
});

  res.json(informacion);
});

app.put('/api/productos/:id', (req, res) => {
  const productId = req.params.id;
  const datosActualizacion = req.body;

  // Validar datos
  if (!datosActualizacion.nombre || !datosActualizacion.precio) {
    return res.status(400).json({
      error: 'Faltan campos obligatorios',
      campos: ['nombre', 'precio']
    });
  }

  // Buscar producto
  const producto = buscarProducto(productId);
  if (!producto) {
    return res.status(404).json({
      error: 'Producto no encontrado'
    });
  }

  // Actualizar producto
  const productoActualizado = actualizarProducto(productId, datosActualizacion);

  // Configurar headers de respuesta
  res.set({
    'Last-Modified': new Date().toISOString(),
    'X-Resource-Version': productoActualizado.version
  });

  // Enviar respuesta exitosa
  res.status(200).json({
    mensaje: 'Producto actualizado correctamente',
    producto: productoActualizado
  });
});

//Tercera parte de codigos

app.get('/info', (req, res) => {
  // Acceso directo a una cabecera específica
  const userAgent = req.headers['user-agent'];
  const contentType = req.headers['content-type'];

  console.log('Navegador del usuario:', userAgent);
  console.log('Tipo de contenido:', contentType);

  res.json({
    userAgent,
    contentType
  });
});

app.get('/client-info', (req, res) => {
  // Método recomendado para obtener cabeceras
  const authorization = req.get('Authorization');
  const acceptLanguage = req.get('Accept-Language');
  const host = req.get('Host');

  res.json({
    auth: authorization || 'No autorización',
    language: acceptLanguage || 'No especificado',
    host: host
  });
});

app.post('/upload', (req, res) => {
  // Cabeceras de contenido
  const contentLength = req.get('Content-Length');
  const contentType = req.get('Content-Type');

  // Cabeceras de cliente
  const userAgent = req.get('User-Agent');
  const referer = req.get('Referer');

  // Cabeceras de cache
  const cacheControl = req.get('Cache-Control');
  const ifModifiedSince = req.get('If-Modified-Since');

  console.log(`Recibiendo ${contentLength} bytes de tipo ${contentType}`);

  res.json({
    received: true,
    size: contentLength,
    type: contentType,
    client: userAgent
  });
});

app.get('/api/data', (req, res) => {
  // Cabeceras personalizadas (suelen empezar con X-)
  const apiKey = req.get('X-API-Key');
  const clientVersion = req.get('X-Client-Version');
  const requestId = req.get('X-Request-ID');

  // Validación básica
  if (!apiKey) {
    return res.status(401).json({
      error: 'API Key requerida en cabecera X-API-Key'
    });
  }

  res.json({
    message: 'Datos procesados correctamente',
    clientVersion: clientVersion || 'Desconocida',
    requestId: requestId
  });
});

app.get('/content', (req, res) => {
  const acceptHeader = req.get('Accept');
  const acceptLanguage = req.get('Accept-Language');

  // Respuesta basada en el tipo de contenido aceptado
  if (acceptHeader && acceptHeader.includes('application/json')) {
    res.json({
      type: 'json',
      message: 'Contenido en formato JSON',
      language: acceptLanguage
    });
  } else if (acceptHeader && acceptHeader.includes('text/html')) {
    res.send(`
      <html>
        <body>
          <h1>Contenido HTML</h1>
          <p>Idioma preferido: ${acceptLanguage || 'No especificado'}</p>
        </body>
      </html>
    `);
  } else {
    res.type('text/plain');
    res.send('Contenido en texto plano');
  }
});

app.get('/debug/headers', (req, res) => {
  // Obtener todas las cabeceras
  const allHeaders = req.headers;

  // Filtrar cabeceras específicas
  const securityHeaders = Object.keys(allHeaders)
    .filter(key => key.startsWith('sec-') || key.includes('security'))
    .reduce((obj, key) => {
      obj[key] = allHeaders[key];
      return obj;
    }, {});

  res.json({
    totalHeaders: Object.keys(allHeaders).length,
    securityHeaders,
    commonHeaders: {
      host: req.get('Host'),
      userAgent: req.get('User-Agent'),
      accept: req.get('Accept'),
      connection: req.get('Connection')
    }
  });
});

app.get('/api/users', (req, res) => {
  // Establecer una cabecera individual
  res.set('Content-Type', 'application/json');
  res.set('X-API-Version', '2.1');

  // Establecer múltiples cabeceras con un objeto
  res.set({
    'Cache-Control': 'no-cache, no-store',
    'X-Response-Time': '150ms',
    'X-Powered-By': 'Express-Custom'
  });

  res.json({
    users: ['Ana', 'Carlos', 'María'],
    total: 3
  });
});

app.get('/download/report', (req, res) => {
  // Método específico para Content-Type
  res.type('application/pdf');

  // Equivalente a res.set('Content-Type', 'application/pdf')
  res.set('Content-Disposition', 'attachment; filename="reporte.pdf"');
  res.set('Content-Length', '2048576');

  // Simular envío de archivo
  res.send('Contenido del PDF...');
});

app.get('/api/xml-data', (req, res) => {
  // Configurar para respuesta XML
  res.type('xml');
  res.set('X-Content-Source', 'database');

  const xmlData = `<?xml version="1.0"?>
    <data>
      <item>Elemento 1</item>
      <item>Elemento 2</item>
    </data>`;

  res.send(xmlData);
});

app.get('/secure-page', (req, res) => {
  // Cabeceras de seguridad fundamentales
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'"
  });

  res.json({
    message: 'Página segura cargada',
    timestamp: new Date().toISOString()
  });
});

app.get('/static-content', (req, res) => {
  // Configuración de cache para contenido estático
  res.set({
    'Cache-Control': 'public, max-age=3600', // 1 hora
    'ETag': '"v1.2.3"',
    'Last-Modified': new Date('2024-01-01').toUTCString()
  });

  res.json({
    content: 'Contenido que cambia poco',
    version: '1.2.3'
  });
});

app.get('/dynamic-content', (req, res) => {
  // Configuración para contenido dinámico
  res.set({
    'Cache-Control': 'no-cache, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0'
  });

  res.json({
    content: 'Datos en tiempo real',
    timestamp: Date.now()
  });
});

app.get('/api/content/:type', (req, res) => {
  const contentType = req.params.type;
  const userAgent = req.get('User-Agent');

  // Configuración condicional basada en parámetros
  if (contentType === 'mobile') {
    res.set({
      'X-Optimized-For': 'mobile',
      'Cache-Control': 'public, max-age=1800' // 30 minutos
    });
  } else if (contentType === 'desktop') {
    res.set({
      'X-Optimized-For': 'desktop',
      'Cache-Control': 'public, max-age=7200' // 2 horas
    });
  }

  // Cabecera basada en el cliente
  if (userAgent && userAgent.includes('Bot')) {
    res.set('X-Robots-Tag', 'index, follow');
  }

  res.json({
    type: contentType,
    optimized: true
  });
});

app.get('/api/public-data', (req, res) => {
  const origin = req.get('Origin');

  // Lista de orígenes permitidos
  const allowedOrigins = [
    'https://miapp.com',
    'https://app.midominio.com'
  ];

  if (allowedOrigins.includes(origin)) {
    res.set({
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Expose-Headers': 'X-Total-Count, X-Page-Info'
    });
  }

  // Cabeceras informativas para el cliente
  res.set({
    'X-Total-Count': '150',
    'X-Page-Info': 'page=1&limit=10'
  });

  res.json({
    data: ['item1', 'item2', 'item3'],
    pagination: { page: 1, total: 150 }
  });
});

app.get('/custom-response', (req, res) => {
  // Establecer cabeceras iniciales
  res.set({
    'X-Powered-By': 'Express',
    'X-Custom-Header': 'valor-inicial',
    'X-Debug-Info': 'información-sensible'
  });

  // Eliminar cabecera específica por seguridad
  res.removeHeader('X-Debug-Info');

  // Modificar cabecera existente
  res.set('X-Custom-Header', 'valor-actualizado');

  // Verificar si una cabecera está establecida
  const hasPoweredBy = res.get('X-Powered-By');

  res.json({
    message: 'Respuesta personalizada',
    hasPoweredBy: !!hasPoweredBy
  });
});

app.get('/usuarios', (req, res) => {
  const usuarios = obtenerUsuarios();
  res.status(200).json(usuarios); // OK - Petición exitosa
});

app.post('/usuarios', (req, res) => {
  const nuevoUsuario = crearUsuario(req.body);
  res.status(201).json(nuevoUsuario); // Created - Recurso creado
});

app.delete('/usuarios/:id', (req, res) => {
  eliminarUsuario(req.params.id);
  res.status(204).send(); // No Content - Eliminación exitosa
});

app.get('/usuarios/:id', (req, res) => {
  const usuario = buscarUsuario(req.params.id);

  if (!usuario) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    }); // Not Found
  }

  res.json(usuario);
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: 'Email y contraseña son obligatorios'
    }); // Bad Request
  }

  // Lógica de autenticación...
});

app.get('/datos', (req, res) => {
  try {
    const datos = procesarDatos();
    res.json(datos);
  } catch (error) {
    console.error('Error procesando datos:', error);
    res.status(500).json({
      error: 'Error interno del servidor'
    }); // Internal Server Error
  }
});

app.get('/productos/:id', (req, res) => {
  const producto = buscarProducto(req.params.id);

  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.status(200).json(producto);
});

app.post('/productos', (req, res) => {
  const { nombre, precio } = req.body;

  if (!nombre || precio === undefined) {
    return res.status(400).json({
      error: 'Nombre y precio son obligatorios'
    });
  }

  const nuevoProducto = crearProducto({ nombre, precio });
  res.status(201).json(nuevoProducto);
});

app.put('/productos/:id', (req, res) => {
  const producto = buscarProducto(req.params.id);

  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  const productoActualizado = actualizarProducto(req.params.id, req.body);
  res.status(200).json(productoActualizado);
});

app.get('/perfil', (req, res) => {
  if (!req.session.usuario) {
    return res.status(302).redirect('/login'); // Found - Redirección temporal
  }

  res.render('perfil');
});

app.get('/producto-antiguo/:id', (req, res) => {
  // Redirección permanente a nueva URL
  res.status(301).redirect(`/productos/${req.params.id}`);
});

// Estructura consistente para errores
app.get('/api/usuarios/:id', (req, res) => {
  try {
    const usuario = buscarUsuario(req.params.id);

    if (!usuario) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado',
        code: 'USER_NOT_FOUND'
      });
    }

    res.status(200).json({
      success: true,
      data: usuario
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
      code: 'INTERNAL_ERROR'
    });
  }
});

app.get('/ejemplo', (req, res) => {
  res.status(200).json({ mensaje: 'Éxito' });
});

app.post('/usuarios', (req, res) => {
  const nuevoUsuario = { id: 1, nombre: 'Juan' };

  // Encadenamiento directo
  res.status(201).json(nuevoUsuario);
});

app.delete('/usuarios/:id', (req, res) => {
  // También funciona con send()
  res.status(204).send();
});

app.get('/error', (req, res) => {
  // Y con cualquier otro método de respuesta
  res.status(500).render('error', { mensaje: 'Error interno' });
});

app.put('/productos/:id', (req, res) => {
  const { id } = req.params;
  const datosActualizacion = req.body;

  const producto = buscarProducto(id);

  if (!producto) {
    return res.status(404).json({
      error: 'Producto no encontrado'
    });
  }

  if (!datosActualizacion.nombre) {
    return res.status(400).json({
      error: 'El nombre es obligatorio'
    });
  }

  const productoActualizado = actualizarProducto(id, datosActualizacion);
  res.status(200).json(productoActualizado);
});

app.get('/comparacion', (req, res) => {
  // Forma no recomendada
  res.statusCode = 201;
  res.json({ mensaje: 'Creado' });

  // Forma recomendada
  res.status(201).json({ mensaje: 'Creado' });
});

app.get('/invalido', (req, res) => {
  try {
    // Esto causará un error
    res.status('invalid').json({ data: 'test' });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Error interno' });
  }
});

// Funciones auxiliares para respuestas comunes
function enviarExito(res, data) {
  return res.status(200).json({ success: true, data });
}

function enviarCreado(res, data) {
  return res.status(201).json({ success: true, data });
}

function enviarError(res, codigo, mensaje) {
  return res.status(codigo).json({ success: false, error: mensaje });
}

// Uso en las rutas
app.get('/usuarios/:id', (req, res) => {
  const usuario = buscarUsuario(req.params.id);

  if (!usuario) {
    return enviarError(res, 404, 'Usuario no encontrado');
  }

  enviarExito(res, usuario);
});

app.post('/usuarios', (req, res) => {
  const nuevoUsuario = crearUsuario(req.body);
  enviarCreado(res, nuevoUsuario);
});

app.get('/incorrecto', (req, res) => {
  res.json({ mensaje: 'Datos enviados' });

  // Esto no tendrá efecto y puede causar errores
  // res.status(201); // ❌ Demasiado tarde
});

app.get('/correcto', (req, res) => {
  // Primero establecemos el estado
  res.status(201);

  // Luego enviamos la respuesta
  res.json({ mensaje: 'Datos enviados' });
});

app.post('/procesar', async (req, res) => {
  try {
    const resultado = await procesarDatosAsincrono(req.body);

    if (!resultado) {
      return res.status(422).json({
        error: 'No se pudieron procesar los datos'
      });
    }

    res.status(200).json(resultado);

  } catch (error) {
    console.error('Error en procesamiento:', error);
    res.status(500).json({
      error: 'Error interno del servidor'
    });
  }
});

const express = require('express');
const app = express();

// Configurar para recibir datos de formularios
app.use(express.urlencoded({ extended: true }));

app.post('/usuario', (req, res) => {
    const { nombre, email, edad } = req.body;

    console.log('Datos recibidos:', {
        nombre,
        email,
        edad
    });

    res.json({
        mensaje: 'Usuario registrado correctamente',
        datos: req.body
    });
});

app.post('/producto', (req, res) => {
    const { nombre, precio, categoria } = req.body;

    // Validaciones básicas
    if (!nombre || nombre.trim().length === 0) {
        return res.status(400).json({
            error: 'El nombre del producto es obligatorio'
        });
    }

    if (!precio || isNaN(precio) || precio <= 0) {
        return res.status(400).json({
            error: 'El precio debe ser un número válido mayor que 0'
        });
    }

    // Procesar datos válidos
    const producto = {
        id: Date.now(), // ID temporal para el ejemplo
        nombre: nombre.trim(),
        precio: parseFloat(precio),
        categoria: categoria || 'general'
    };

    res.status(201).json({
        mensaje: 'Producto creado exitosamente',
        producto
    });
});

app.post('/contacto', (req, res) => {
    try {
        const { nombre, email, mensaje } = req.body;

        // Verificar que existen los campos requeridos
        const camposRequeridos = ['nombre', 'email', 'mensaje'];
        const camposFaltantes = camposRequeridos.filter(campo => !req.body[campo]);

        if (camposFaltantes.length > 0) {
            return res.status(400).json({
                error: 'Campos requeridos faltantes',
                campos: camposFaltantes
            });
        }

        // Validar formato de email básico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                error: 'Formato de email inválido'
            });
        }

        // Simular procesamiento exitoso
        res.json({
            mensaje: 'Mensaje de contacto recibido',
            id: `msg_${Date.now()}`});

    } catch (error) {
        console.error('Error procesando datos POST:', error);
        res.status(500).json({
            error: 'Error interno del servidor'
        });
    }
});

// Configurar límite de tamaño para datos de formulario
app.use(express.urlencoded({
    extended: true,
    limit: '10mb' // Limitar a 10MB
}));

app.post('/upload-data', (req, res) => {
    // Verificar si los datos exceden límites personalizados
    const datosString = JSON.stringify(req.body);
    if (datosString.length > 1000000) { // 1MB en caracteres aproximadamente
        return res.status(413).json({
            error: 'Los datos enviados son demasiado grandes'
        });
    }

    res.json({
        mensaje: 'Datos procesados correctamente',
        tamaño: `${datosString.length} caracteres`});
});

app.post('/pedido', (req, res) => {
    const { cliente, productos, direccion } = req.body;

    // Ejemplo de estructura esperada:
    // cliente: { nombre: "Juan", email: "juan@email.com" }
    // productos: [{ id: 1, cantidad: 2 }, { id: 3, cantidad: 1 }]
    // direccion: { calle: "Main St", ciudad: "Madrid" }

    // Validar estructura del cliente
    if (!cliente || !cliente.nombre || !cliente.email) {
        return res.status(400).json({
            error: 'Información del cliente incompleta'
        });
    }

    // Validar que productos es un array
    if (!Array.isArray(productos) || productos.length === 0) {
        return res.status(400).json({
            error: 'Debe incluir al menos un producto'
        });
    }

    // Procesar cada producto
    const productosValidos = productos.every(producto =>
        producto.id && producto.cantidad && producto.cantidad > 0
    );

    if (!productosValidos) {
        return res.status(400).json({
            error: 'Todos los productos deben tener ID y cantidad válida'
        });
    }

    res.json({
        mensaje: 'Pedido procesado correctamente',
        resumen: {
            cliente: cliente.nombre,
            totalProductos: productos.length,
            ciudad: direccion?.ciudad || 'No especificada'
        }
    });
});

app.put('/configuraciones/:id', (req, res) => {
  const { id } = req.params;
  const configuracionAnterior = { ...configuraciones[id] };

  // Reemplazo completo
  configuraciones[id] = {
    ...req.body,
    id,
    fechaActualizacion: new Date()
  };

  res.json({
    mensaje: 'Configuración reemplazada completamente',
    anterior: configuracionAnterior,
    actual: configuraciones[id],
    cambiosRealizados: Object.keys(req.body).length
  });
});

app.patch('/configuraciones/:id', (req, res) => {
  const { id } = req.params;
  const configuracion = configuraciones[id];
  const camposModificados = Object.keys(req.body);

  // Actualización parcial
  Object.assign(configuracion, req.body);
  configuracion.fechaActualizacion = new Date();

  res.json({
    mensaje: 'Configuración actualizada parcialmente',
    recurso: configuracion,
    camposModificados,
    totalCampos: camposModificados.length
  });
});

app.patch('/inventario/:id', (req, res) => {
  const { id } = req.params;
  const producto = inventario[id];
  const actualizaciones = req.body;

  // Procesar actualizaciones en lotes
  const cambiosAplicados = {};

  // Actualizar stock si se proporciona
  if (actualizaciones.ajusteStock !== undefined) {
    producto.stock += actualizaciones.ajusteStock;
    cambiosAplicados.stockAnterior = producto.stock - actualizaciones.ajusteStock;
    cambiosAplicados.stockActual = producto.stock;
  }

  // Actualizar precio con historial
  if (actualizaciones.precio !== undefined) {
    if (!producto.historialPrecios) {
      producto.historialPrecios = [];
    }

    producto.historialPrecios.push({
      precio: producto.precio,
      fecha: new Date()
    });

    producto.precio = actualizaciones.precio;
    cambiosAplicados.precioActualizado = true;
  }

  // Actualizar otros campos directamente
  const camposDirectos = ['nombre', 'descripcion', 'categoria'];
  camposDirectos.forEach(campo => {
    if (actualizaciones[campo] !== undefined) {
      producto[campo] = actualizaciones[campo];
      cambiosAplicados[campo] = true;
    }
  });

  res.json({
    producto,
    cambiosAplicados,
    timestamp: new Date()
  });
});
