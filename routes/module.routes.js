//API endpoints

const express = require('express');
const router = express.Router();
const controller = require('../controllers/module.controller');

router.get('/templates/:id', controller.getTemplateById);
router.get('/modules/:id', controller.getTemplateById);
router.post('/user-templates', controller.cloneTemplate);
router.get('/user-templates/:id', controller.getUserTemplateById);

module.exports = router;