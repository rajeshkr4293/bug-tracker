const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const {
    createTicket,
    getTickets
} = require('../controllers/ticketController');

router.post('/', authMiddleware, createTicket);
router.get('/:projectId', authMiddleware, getTickets);

module.exports = router;

const { updateTicketStatus } = require('../controllers/ticketController');

router.put('/:id/status', authMiddleware, updateTicketStatus);

const { updateTicket, deleteTicket } = require('../controllers/ticketController');

router.put('/:id', authMiddleware, updateTicket);
router.delete('/:id', authMiddleware, deleteTicket);