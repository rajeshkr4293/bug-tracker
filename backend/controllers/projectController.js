const pool = require('../config/db');

// CREATE PROJECT
exports.createProject = async (req, res) => {
    try {
        const { title, description } = req.body;
        const userId = req.user.id;

        const newProject = await pool.query(
            'INSERT INTO projects (title, description, created_by) VALUES ($1, $2, $3) RETURNING *',
            [title, description, userId]
        );

        res.status(201).json(newProject.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// GET ALL PROJECTS
exports.getProjects = async (req, res) => {
    try {
        const projects = await pool.query(
            'SELECT * FROM projects WHERE created_by = $1',
            [req.user.id]
        );

        res.json(projects.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};