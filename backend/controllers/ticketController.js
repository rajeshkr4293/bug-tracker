const pool = require('../config/db');

// CREATE TICKET
exports.createTicket = async (req, res) => {
    try {
        const { title, description, priority, project_id, assignee_id } = req.body;

        const newTicket = await pool.query(
            `INSERT INTO tickets
            (title, description, priority, project_id, assignee_id, created_by)
            VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [title, description, priority, project_id, assignee_id, req.user.id]
        );

        res.status(201).json(newTicket.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// GET TICKETS BY PROJECT
exports.getTickets = async (req, res) => {
    try {
        const { projectId } = req.params;

        const tickets = await pool.query(
            'SELECT * FROM tickets WHERE project_id = $1',
            [projectId]
        );

        res.json(tickets.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// UPDATE TICKET STATUS
exports.updateTicketStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const updated = await pool.query(
            'UPDATE tickets SET status = $1 WHERE id = $2 RETURNING *',
            [status, id]
        );

        res.json(updated.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// UPDATE FULL TICKET
exports.updateTicket = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, priority, assignee_id } = req.body;

        const updated = await pool.query(
            `UPDATE tickets
             SET title=$1, description=$2, priority=$3, assignee_id=$4
             WHERE id=$5 RETURNING *`,
            [title, description, priority, assignee_id, id]
        );

        res.json(updated.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// DELETE TICKET
exports.deleteTicket = async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query(
            'DELETE FROM tickets WHERE id = $1',
            [id]
        );

        res.json({ message: 'Ticket deleted successfully' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getTickets = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { status, priority, search } = req.query;

        let query = 'SELECT * FROM tickets WHERE project_id = $1';
        let values = [projectId];
        let count = 2;

        if (status) {
            query += ` AND status = $${count}`;
            values.push(status);
            count++;
        }

        if (priority) {
            query += ` AND priority = $${count}`;
            values.push(priority);
            count++;
        }

        if (search) {
            query += ` AND title ILIKE $${count}`;
            values.push(`%${search}%`);
            count++;
        }

        const tickets = await pool.query(query, values);

        res.json(tickets.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};