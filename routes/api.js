const express = require('express');
const tasks = require('../controllers/tasks');
const projects = require('../controllers/projects');
const info = require('../controllers/info');
const external = require('../controllers/external');
const { apiNotFound } = require('../middleware/apiErrors');

const router = express.Router();
router.use(express.json());

router.get('/tasks', tasks.list);
router.get('/tasks/:id', tasks.getOne);
router.post('/tasks', tasks.create);
router.put('/tasks/:id', tasks.update);
router.delete('/tasks/:id', tasks.remove);
router.get('/projects', projects.list);
router.get('/info', info);
router.get('/external', external);

router.use(apiNotFound);

module.exports = router;
