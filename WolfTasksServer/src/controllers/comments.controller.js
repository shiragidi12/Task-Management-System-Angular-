import db from '../db.js';

export async function listComments(req, res) {
  const { taskId } = req.query;
  if (!taskId) return res.status(400).json({ error: 'taskId required' });

  const membership = await db.prepare(`
    SELECT 1 FROM team_members tm
    JOIN projects p ON p.team_id = tm.team_id
    JOIN tasks t ON t.project_id = p.id
    WHERE t.id = ? AND tm.user_id = ?
  `).get(taskId, req.user.id);

  if (!membership) return res.status(403).json({ error: 'Not authorized to view comments for this task' });

  const rows = await db.prepare('SELECT c.*, u.name as author_name FROM comments c JOIN users u ON u.id = c.user_id WHERE task_id = ? ORDER BY c.created_at ASC').all(taskId);
  res.json(rows);
}

export async function createComment(req, res) {
  const { taskId, body } = req.body || {};
  if (!taskId || !body) return res.status(400).json({ error: 'taskId and body required' });

  const membership = await db.prepare(`
    SELECT 1 FROM team_members tm
    JOIN projects p ON p.team_id = tm.team_id
    JOIN tasks t ON t.project_id = p.id
    WHERE t.id = ? AND tm.user_id = ?
  `).get(taskId, req.user.id);

  if (!membership) return res.status(403).json({ error: 'Not authorized to comment on this task' });

  const info = await db.prepare('INSERT INTO comments (task_id, user_id, body) VALUES (?,?,?)').run(taskId, req.user.id, body);
  const row = await db.prepare('SELECT * FROM comments WHERE id = ?').get(info.lastInsertRowid);

  res.status(201).json(row);
}
