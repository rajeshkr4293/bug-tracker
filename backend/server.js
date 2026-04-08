const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const pool = require('./config/db');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

// DB Test
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error(err);
    } else {
        console.log('DB Connected:', res.rows);
    }
});

// Routes
app.use('/api/auth', authRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('Bug Tracker API is running...');
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
const authMiddleware = require('./middleware/authMiddleware');

app.get('/api/protected', authMiddleware, (req, res) => {
    res.json({
        message: 'You accessed protected route!',
        user: req.user
    });
});

const projectRoutes = require('./routes/projectRoutes');

app.use('/api/projects', projectRoutes);

const ticketRoutes = require('./routes/ticketRoutes');

app.use('/api/tickets', ticketRoutes);

const commentRoutes = require('./routes/commentRoutes');

app.use('/api/comments', commentRoutes);