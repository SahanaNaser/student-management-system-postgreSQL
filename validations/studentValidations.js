const Joi = require('joi');

const studentSchema = Joi.object({

    name: Joi.string()
        .trim()
        .min(3)
        .max(50)
        .required()
        .messages({
            'string.empty': 'Name is required',
            'string.min': 'Name must be at least 3 characters',
            'string.max': 'Name cannot exceed 50 characters',
            'any.required': 'Name is required'
        }),

    email: Joi.string()
        .trim()
        .email()
        .max(150)
        .required()
        .messages({
            'string.empty': 'Email is required',
            'string.email': 'Please enter a valid email address',
            'string.max': 'Email cannot exceed 150 characters',
            'any.required': 'Email is required'
        }),

    age: Joi.number()
        .integer()
        .min(18)
        .max(60)
        .required()
        .messages({
            'number.base': 'Age must be a number',
            'number.integer': 'Age must be an integer',
            'number.min': 'Age must be at least 18',
            'number.max': 'Age cannot exceed 60',
            'any.required': 'Age is required'
        }),

    course: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required()
        .messages({
            'string.empty': 'Course is required',
            'string.min': 'Course must be at least 2 characters',
            'string.max': 'Course cannot exceed 100 characters',
            'any.required': 'Course is required'
        })

});

module.exports = studentSchema;