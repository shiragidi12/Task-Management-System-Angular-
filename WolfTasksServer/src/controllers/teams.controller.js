import db from '../db.js';

export async function listTeams(req, res) {
  const targetUserId = req.query.userId || req.user.id;
  const teams = await db
    .prepare(
      `SELECT t.*, (
         SELECT COUNT(*) FROM team_members tm WHERE tm.team_id = t.id
       ) as members_count
       FROM teams t
       JOIN team_members tm ON tm.team_id = t.id
       WHERE tm.user_id = ?
       GROUP BY t.id`
    )
    .all(targetUserId);

  res.json(teams);
}

export async function createTeam(req, res) {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ error: 'name required' });

  const info = await db.prepare('INSERT INTO teams (name) VALUES (?)').run(name);
  await db.prepare('INSERT INTO team_members (team_id, user_id, role) VALUES (?,?,?)').run(info.lastInsertRowid, req.user.id, 'owner');
  const team = await db.prepare('SELECT * FROM teams WHERE id = ?').get(info.lastInsertRowid);

  res.status(201).json(team);
}

export async function addMember(req, res) {
  const { teamId } = req.params;
  const { userId, role = 'member' } = req.body || {};
  if (!userId) return res.status(400).json({ error: 'userId required' });

  const membership = await db.prepare('SELECT role FROM team_members WHERE team_id = ? AND user_id = ?').get(teamId, req.user.id);
  if (!membership) return res.status(403).json({ error: 'Not a team member' });

  await db.prepare('INSERT OR IGNORE INTO team_members (team_id, user_id, role) VALUES (?,?,?)').run(teamId, userId, role);
  res.status(204).end();
}

export async function deleteTeam(req, res) {
  const { teamId } = req.params;
  const membership = await db.prepare('SELECT role FROM team_members WHERE team_id = ? AND user_id = ?').get(teamId, req.user.id);
  if (!membership) return res.status(403).json({ error: 'Not a team member' });

  const team = await db.prepare('SELECT id FROM teams WHERE id = ?').get(teamId);
  if (!team) return res.status(404).json({ error: 'Team not found' });

  await db.prepare('DELETE FROM teams WHERE id = ?').run(teamId);
  return res.status(204).end();
}

export async function listTeamMembers(req, res) {
  const { teamId } = req.params;
  const rows = await db.prepare(
    `SELECT u.id, u.name
       FROM team_members tm
       JOIN users u ON u.id = tm.user_id
       WHERE tm.team_id = ?
       ORDER BY u.name ASC`
  ).all(teamId);

  res.json(rows);
}

export async function removeMember(req, res) {
  const { teamId, userId } = req.params;
  const membership = await db.prepare('SELECT 1 FROM team_members WHERE team_id = ? AND user_id = ?').get(teamId, req.user.id);
  if (!membership) return res.status(403).json({ error: 'Not a team member' });

  const team = await db.prepare('SELECT id FROM teams WHERE id = ?').get(teamId);
  if (!team) return res.status(404).json({ error: 'Team not found' });

  await db.prepare('DELETE FROM team_members WHERE team_id = ? AND user_id = ?').run(teamId, userId);
  return res.status(204).end();
}
