const express = require('express');
const Workspace = require('../models/Workspace');
const auth = require('../middleware/auth');

const router = express.Router();
const ALLOWED_SECTIONS = ['tasks', 'notes', 'study', 'projects', 'finance', 'resume', 'activities'];

// GET /api/workspace — load the logged-in user's entire saved workspace
router.get('/', auth, async (req, res) => {
  try {
    let workspace = await Workspace.findOne({ userId: req.userId });
    if (!workspace) {
      workspace = await Workspace.create({ userId: req.userId });
    }
    return res.json({ workspace });
  } catch (err) {
    console.error('Get workspace error:', err);
    return res.status(500).json({ error: 'Failed to load workspace data.' });
  }
});

// PUT /api/workspace/:section — save one workspace section (tasks, notes, study, projects, finance, resume, activities)
router.put('/:section', auth, async (req, res) => {
  try {
    const { section } = req.params;
    if (!ALLOWED_SECTIONS.includes(section)) {
      return res.status(400).json({ error: `Invalid workspace section: ${section}` });
    }

    const update = { [section]: req.body.data };
    const workspace = await Workspace.findOneAndUpdate(
      { userId: req.userId },
      { $set: update },
      { new: true, upsert: true }
    );

    return res.json({ ok: true, section, updatedAt: workspace.updatedAt });
  } catch (err) {
    console.error('Save section error:', err);
    return res.status(500).json({ error: 'Failed to save workspace section.' });
  }
});

// PUT /api/workspace — bulk sync multiple sections
router.put('/', auth, async (req, res) => {
  try {
    const update = {};
    for (const key of ALLOWED_SECTIONS) {
      if (req.body[key] !== undefined) {
        update[key] = req.body[key];
      }
    }
    const workspace = await Workspace.findOneAndUpdate(
      { userId: req.userId },
      { $set: update },
      { new: true, upsert: true }
    );
    return res.json({ ok: true, workspace });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to sync workspace.' });
  }
});

module.exports = router;
