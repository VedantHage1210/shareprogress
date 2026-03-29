const Task = require('../models/Task');

// @desc    Create a new task
exports.createTask = async (req, res) => {
    try {
        const { title, priority } = req.body;

        // validate
        if (!title || !priority) {
            return res.status(400).jsong({
                success: false,
                message: 'All Fields Are Required!',
            });
        }

        // create entry in db
        const task = await Task.create({
            user: req.user._id,
            title,
            priority,
        });
        return res.status(201).json({
            success: true,
            task,
            message: 'Task Created Successfully!'
        })
    } catch (err) {
        return res.status(500).json(
            {
                success: false,
                message: 'Failed to create task',
            }
        )
    }
}; 

// @desc  Get all tasks for logged in user
exports.getTasks = async (req, res) => {
    try {
        if(!req.user) {
            return res.status(400).json({
                success: false,
                message: 'User Must Be Logged In To View Tasks',
            });
        }
        const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
        return res.json({
            success: true,
            tasks: tasks,
            message: 'All Tasks Fetched Successfully!'
        })
    } catch (err) {
        return res.status(500).json(
            {
                success: false,
                message: 'Failed to get all tasks',
                error: err.message,
            }
        )
    }
}
 
// get a single tasks by id
exports.getTaskById = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: 'Id is required!',
            })
        }

        const task = await Task.findOne({ _id: id, user: req.user._id });
        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task Not Found',
            })
        }

        return res.status(200).json({
            success: true,
            task: task,
            message: 'Task Fetched Successfully!',
        })
    } catch (err) {
        return res.status(500).json(
            {
                success: false,
                message: 'Failed to get all tasks',
            }
        );
    }
}

// @desc update a task by Id
exports.updateTask = async (req, res) => {
    try {
        const { title, priority, completed, completedAt } = req.body;
        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (priority !== undefined) updateData.priority = priority;
        if (completed !== undefined) updateData.completed = completed;
        if (completedAt !== undefined) updateData.completedAt = completedAt;

        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            { $set: updateData },
            { new: true },
        );
        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task Not Found!',
            })
        }

        return res.status(200).json({
            success: true,
            task: task,
            messagge: 'Task Updated Successfully!',
        })
    } catch (err) {
        return res.status(500).json(
            {
                success: false,
                message: 'Failed to update tasks',
            }
        );
    }
}

// @desc  Delete a task by ID
exports.deleteTask = async (req, res) => {
    try {
        const id = req.params.id;

        if(!id) {
            return res.status(400).json({
                success: false,
                message: 'Id is required!'
            })
        }

        const task = await Task.findOneAndDelete(
            { _id: req.params.id, user: req.user._id }
        )
        console.log('Task Deleted: ', task);

        if(!task) {
            return res.status(404).json({
                success: false,
                message: 'Task Not Found!',
            })
        }

        return res.status(200).json({
            success: true,
            task: task, 
            message: 'Task Deleted Successfully!',
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Failed to Delete tasks',
            error: err.message
        })
    }
}