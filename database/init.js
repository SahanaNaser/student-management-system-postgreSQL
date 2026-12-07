const pool = require('../config/db');

const initializeDatabase = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS public.students (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(150) UNIQUE NOT NULL,
                age INTEGER,
                course VARCHAR(100),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log('Students table created successfully');

    } catch (error) {
        console.error('Database initialization failed:', error);
    } finally {
        await pool.end();
    }
};

initializeDatabase();