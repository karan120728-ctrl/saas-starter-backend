const express = require("express");
const router = express.Router();
const { body } = require("express-validator"); // ✅ corrected
const { validateRequest } = require("../middlewares/validate.middleware");
const { registerUser, loginUser } = require("../controllers/auth.controller");

router.post(
    "/register",
    [
        body("name").notEmpty().withMessage("Name is required"),
        body("email").isEmail().withMessage("Valid email required"),
        body("password")
            .isLength({ min: 6 })
            .withMessage("Password must be at least 6 characters"),
    ],
    validateRequest,
    registerUser
);

router.post(
    "/login",
    [
        body("email").isEmail().withMessage("Valid email required"),
        body("password").notEmpty().withMessage("Password is required"),
    ],
    validateRequest,
    loginUser
);

module.exports = router;
