const pool = require('../db/connection');

exports.toggleFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { toolId } = req.body;

    const [existing] = await pool.query(
      'SELECT * FROM favorites WHERE userId = ? AND toolId = ?',
      [userId, toolId]
    );

    if (existing.length > 0) {
      await pool.query('DELETE FROM favorites WHERE userId = ? AND toolId = ?', [userId, toolId]);
      return res.json({ favorite: false });
    } else {
      await pool.query('INSERT INTO favorites (userId, toolId) VALUES (?, ?)', [userId, toolId]);
      return res.json({ favorite: true });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar favoritos' });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(
      `SELECT t.*
       FROM favorites f
       JOIN tools t ON t.id = f.toolId
       WHERE f.userId = ?`,
      [userId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener favoritos' });
  }
};
