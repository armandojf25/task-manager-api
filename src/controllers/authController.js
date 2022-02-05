const User = require('../models/User');
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'secret';
exports.register = async (req, res) => { try { const user = await User.create(req.body); const token = jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: '7d' }); res.status(201).json({ user: { id: user._id, name: user.name, email: user.email }, token }); } catch (e) { res.status(400).json({ error: e.message }); } };
exports.login = async (req, res) => { try { const user = await User.findOne({ email: req.body.email }); if (!user || !(await user.comparePassword(req.body.password))) return res.status(401).json({ error: 'Invalid credentials' }); const token = jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: '7d' }); res.json({ user: { id: user._id, name: user.name, email: user.email }, token }); } catch (e) { res.status(500).json({ error: e.message }); } };
