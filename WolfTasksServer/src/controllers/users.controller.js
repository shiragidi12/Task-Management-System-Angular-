import db from '../db.js';

export async function listUsers(_req, res) {
  const rows = await db
    .prepare('SELECT id, name FROM users ORDER BY name ASC')
    .all();

  res.json(rows);
}
