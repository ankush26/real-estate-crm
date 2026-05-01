const express = require('express');
const router = express.Router();
const leadRoutes = require('./leadRoutes');
const dashboardRoutes = require('./dashboardRoutes');

router.use('/leads', leadRoutes);
router.use('/dashboard', dashboardRoutes);

module.exports = router;
