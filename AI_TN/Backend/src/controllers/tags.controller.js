const pool = require('../db/connection');

// Obtener todos los tags
exports.getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name FROM tags ORDER BY name ASC'
    );

    res.json(rows);
  } catch (error) {
    console.error('Error en getAll tags:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// Obtener un tag por ID
exports.getById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      'SELECT id, name FROM tags WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Tag no encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error en getById tag:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};
