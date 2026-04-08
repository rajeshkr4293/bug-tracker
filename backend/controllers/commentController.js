const pool = require('../config/db');

// ADD COMMENT
exports.addComment = async (req, res) => {
    try {
        const { ticket_id, text } = req.body;

        const newComment = await pool.query(
            'INSERT INTO comments (ticket_id, user_id, text) VALUES ($1, $2, $3) RETURNING *',
            [ticket_id, req.user.id, text]
        );

        res.status(201).json(newComment.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// GET COMMENTS FOR TICKET
exports.getComments = async (req, res) => {
    try {
        const { ticketId } = req.params;

        const comments = await pool.query(
            `SELECT c.*, u.name
             FROM comments c
             JOIN users u ON c.user_id = u.id
             WHERE c.ticket_id = $1
             ORDER BY c.created_at ASC`,
            [ticketId]
        );

        res.json(comments.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};