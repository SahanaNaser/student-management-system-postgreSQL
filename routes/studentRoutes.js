const express = require('express');
const router = express.Router();

const {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

const studentSchema = require('../validations/studentValidations');
const validate = require('../middlewares/validate');

router.post('/students/create', validate(studentSchema), createStudent);
router.get('/students', getAllStudents);
router.get('/students/:id', getStudentById);
router.put('/students/:id', validate(studentSchema), updateStudent);
router.delete('/students/:id', deleteStudent);

module.exports = router;