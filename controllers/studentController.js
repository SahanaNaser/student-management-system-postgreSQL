const pool = require('../config/db');

const createStudent = async (req, res) => {
    try {

        const { name, email, age, course } = req.body;

        const result = await pool.query(
            `INSERT INTO public.students
            (name, email, age, course)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [name, email, age, course]
        );

        res.status(201).json({
            message: 'Student created successfully',
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Failed to create student'
        });
    }
};

const getAllStudents = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM public.students ORDER BY id ASC'
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch students'
        });
    }
};

const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'SELECT * FROM public.students WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch student'
        });
    }
};

const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, age, course } = req.body;

        // Validate ID
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        const result = await pool.query(
            `UPDATE public.students
             SET name = $1,
                 email = $2,
                 age = $3,
                 course = $4
             WHERE id = $5
             RETURNING *`,
            [name, email, age, course, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student updated successfully',
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to update student'
        });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        const result = await pool.query(
            'DELETE FROM public.students WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student deleted successfully',
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete student'
        });
    }
};

module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};