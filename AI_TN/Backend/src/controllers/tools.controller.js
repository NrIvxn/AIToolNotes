const pool = require('../db/connection');
const { validationResult } = require('express-validator');

exports.getAll = async (req, res) => {
  try {
    const userId = req.user.id;
    const { search, categoryId, pricing, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT t.*, c.name AS categoryName
      FROM tools t
      JOIN categories c ON c.id = t.categoryId
      WHERE t.userId = ?
    `;
    const params = [userId];

    if (categoryId) {
      query += ' AND t.categoryId = ?';
      params.push(categoryId);
    }
    if (pricing) {
      query += ' AND t.pricing = ?';
      params.push(pricing);
    }
    if (search) {
      query += ' AND (t.name LIKE ? OR t.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY t.createdAt DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await pool.query(query, params);
    const [[{ total }]] = await pool.query(
      'SELECT COUNT(*) AS total FROM tools WHERE userId = ?',
      [userId]
    );

    res.json({
      data: rows,
      pagination: { total, page: parseInt(page), limit: parseInt(limit) },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener herramientas' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.*, c.name AS categoryName
       FROM tools t
       JOIN categories c ON c.id = t.categoryId
       WHERE t.id = ? AND t.userId = ?`,
      [req.params.id, req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Herramienta no encontrada' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la herramienta' });
  }
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  try {
    const { name, description, longDescription, url, categoryId, pricing } = req.body;
    const [result] = await pool.query(
      `INSERT INTO tools (userId, name, description, longDescription, url, categoryId, pricing)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, name, description || null, longDescription || null, url || null, categoryId, pricing || 'freemium']
    );
    const [newItem] = await pool.query('SELECT * FROM tools WHERE id = ?', [result.insertId]);
    res.status(201).json(newItem[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear la herramienta' });
  }
};

exports.update = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  try {
    const [existing] = await pool.query(
      'SELECT id FROM tools WHERE id = ? AND userId = ?',
      [req.params.id, req.user.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Herramienta no encontrada' });
    }

    const fields = Object.keys(req.body).filter(k => req.body[k] !== undefined);
    if (fields.length === 0) {
      return res.status(400).json({ error: 'No hay campos para actualizar' });
    }

    const setClause = fields.map(f => `${f} = ?`).join(', ');
    const values = [...fields.map(f => req.body[f]), req.params.id, req.user.id];

    await pool.query(
      `UPDATE tools SET ${setClause} WHERE id = ? AND userId = ?`,
      values
    );

    const [updated] = await pool.query('SELECT * FROM tools WHERE id = ?', [req.params.id]);
    res.json(updated[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar la herramienta' });
  }
};

exports.remove = async (req, res) => {
  try {
    const [existing] = await pool.query(
      'SELECT id FROM tools WHERE id = ? AND userId = ?',
      [req.params.id, req.user.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Herramienta no encontrada' });
    }
    await pool.query('DELETE FROM tools WHERE id = ? AND userId = ?', [req.params.id, req.user.id]);
    res.json({ message: 'Herramienta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la herramienta' });
  }
};
