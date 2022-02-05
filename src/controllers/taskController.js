const Task = require('../models/Task');
exports.list = async (req, res) => { const { status, priority } = req.query; const filter = { user: req.user.id }; if (status) filter.status = status; if (priority) filter.priority = priority; const tasks = await Task.find(filter).sort('-createdAt'); res.json(tasks); };
exports.create = async (req, res) => { const task = await Task.create({ ...req.body, user: req.user.id }); res.status(201).json(task); };
exports.update = async (req, res) => { const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true }); if (!task) return res.status(404).json({ error: 'Not found' }); res.json(task); };
exports.remove = async (req, res) => { const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id }); if (!task) return res.status(404).json({ error: 'Not found' }); res.status(204).send(); };
