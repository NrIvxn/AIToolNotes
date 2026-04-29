const pool = require('../db/connection');
const { validationResult } = require('express-validator');

// Crear o actualizar rating
exports.rateTool = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  const userId = req.user.id;
  const { toolId } = req.params;
  const { rating, comment } = req.body;

  try {
    // Verificar si ya existe rating del usuario
    const [existing] = await pool.query(
      'SELECT * FROM ratings WHERE userId = ? AND toolId = ?',
      [userId, toolId]
    );

    if (existing.length > 0) {
      // Actualizar
      await pool.query(
        'UPDATE ratings SET rating = ?, comment = ? WHERE userId = ? AND toolId = ?',
        [rating, comment || null, userId, toolId]
      );

      return res.json({
        message: 'Valoración actualizada',
        rating,
        comment
      });
    }

    // Crear nueva valoración
    await pool.query(
      'INSERT INTO ratings (userId, toolId, rating, comment) VALUES (?, ?, ?, ?)',
      [userId, toolId, rating, comment || null]
    );

    res.status(201).json({
      message: 'Valoración creada',
      rating,
      comment
    });
  } catch (error) {
    console.error('Error en rateTool:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Obtener todas las valoraciones de una herramienta
exports.getToolRatings = async (req, res) => {
  const { toolId } = req.params;

  try {
    const [rows] = await pool.query(
      `SELECT r.rating, r.comment, r.userId, u.name AS userName
       FROM ratings r
       JOIN users u ON u.id = r.userId
       WHERE r.toolId = ?
       ORDER BY r.rating DESC`,
      [toolId]
    );

    res.json(rows);
  } catch (error) {
    console.error('Error en getToolRatings:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Obtener la valoración del usuario autenticado para una herramienta
exports.getMyRating = async (req, res) => {
  const userId = req.user.id;
  const { toolId } = req.params;

  try {
    const [rows] = await pool.query(
      'SELECT rating, comment FROM ratings WHERE userId = ? AND toolId = ?',
      [userId, toolId]
    );

    if (rows.length === 0) {
      return res.json(null);
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error en getMyRating:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Obtener la media de rating de una herramienta
exports.getAverageRating = async (req, res) => {
  const { toolId } = req.params;

  try {
    const [rows] = await pool.query(
      'SELECT AVG(rating) AS average FROM ratings WHERE toolId = ?',
      [toolId]
    );

    res.json({
      toolId,
      average: rows[0].average || 0
    });
  } catch (error) {
    console.error('Error en getAverageRating:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};
