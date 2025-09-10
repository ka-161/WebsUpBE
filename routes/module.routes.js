//API endpoints

const express = require('express');
const router = express.Router();
const moduleController = require('../controllers/module.controller');

router.get('/modules/:id', moduleController.getTemplateById);
router.post('/user-modules', moduleController.cloneTemplate);
router.get('/user-modules/:id', moduleController.getUserModuleById);

module.exports = router;