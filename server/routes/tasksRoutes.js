const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { isAuth } = require('../middlewares/auth')

router.post('/', isAuth, taskController.createTask);
router.get('/', isAuth, taskController.getTasks);
router.get('/:id', isAuth, taskController.getTaskById);
router.put('/:id', isAuth, taskController.updateTask);
router.delete('/:id', isAuth, taskController.deleteTask);
 

module.exports = router;