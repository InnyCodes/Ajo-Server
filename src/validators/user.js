import { body } from "express-validator"

export const registerSchema = [
    body('firstName')
    .isString().withMessage('First name must be a string')
    .isLength({min: 2, max: 16})
    .withMessage(
        "FirstName can not be lesser than 2 character and be greater than 16 character",
    ),
    body('lastName')
    .isString().withMessage('Last name must be a string')
    .isLength({min: 2, max: 16})
    .withMessage(
        "lastName can not be lesser than 2 character and be greater than 16 character",
    ),
    body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email').trim().toLowerCase(),
    body("password")
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 0,
    })
    .withMessage('Password must be 6+ characters with at least 1 lowercase, 1 uppercase, 1 number')
];

export const loginSchema = [
    body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email'),
];