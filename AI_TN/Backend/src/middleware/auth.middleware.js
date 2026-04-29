const jwt = require('jsonwebtoken');

exports.authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;

  // No hay token
  if (!header) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  // Formato esperado: "Bearer token"
  const token = header.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Formato de token inválido' });
  }

  try {
    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardar datos del usuario en la request
    req.user = {
      id: decoded.id,
      email: decoded.email
    };

    next();
  } catch (error) {
    console.error('Error en authMiddleware:', error);
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
};
