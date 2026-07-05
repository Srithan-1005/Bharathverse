const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Contribution = require('../models/Contribution');

// Submit Contribution
router.post('/submit', auth, async (req, res) => {
    try {
        const { type, stateId, title, content } = req.body;
        const contribution = new Contribution({
            userId: req.user.id,
            type,
            stateId,
            title,
            content
        });
        await contribution.save();
        res.status(201).json(contribution);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get all contributions (Admin only)
router.get('/list', auth, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
        const contributions = await Contribution.find().populate('userId', 'name email');
        res.json(contributions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Moderate Contribution
router.patch('/moderate/:id', auth, async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
        const { status } = req.body;
        const contribution = await Contribution.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(contribution);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
