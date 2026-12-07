const express = require('express');
const pool = require('./config/db');

const app = express();

app.use(express.json());

// Student routes
const studentRoutes = require('./routes/studentRoutes');
app.use('/api', studentRoutes);

app.get('/', (req, res) => {
    res.send('Student Management API is running');
});


// Test PostgreSQL connection
app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.status(200).json({
            message: 'PostgreSQL connected successfully',
            time: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Database connection failed'
        });
    }

});

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});