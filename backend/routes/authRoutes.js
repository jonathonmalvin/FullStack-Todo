const express = require('express'); // Importing express module
const router = express.Router(); // Creating a router object
const { controllerRegistration, controllerLogin , verifyTokenController , controllerRefresh , controllerForgotPassword , controllerResetPassword  } = require('../controller/authController'); // Importing controller functions

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication APIs
 */

/**
 *  @swagger
 * /auth/registration:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Registration complete. Please check your email for verification.
 */


router.post('/registration', controllerRegistration);

//aykhane post hobe na karon amra frontend theke kono data antesi na , amra data antesi url er maddhome tai get method use korbo
router.get('/verification/:token', verifyTokenController); //email verification er jonno token pathano holo

/**
 *  @swagger
 * /auth/login:
 *   post:
 *     summary: Login a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful.
 */
router.post('/login', controllerLogin);

/**
 *  @swagger
 * /auth/refresh:
 *   post:
 *     summary: generate a new access token
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Token refreshed successfully.
 */
router.post('/refresh', controllerRefresh);

router.post('/forgot-password', controllerForgotPassword);
router.post('/reset-password/:token', controllerResetPassword); //reset password a token pathano holo karon user jodi reset password korte chay tahole prothome email e giye link a click kore notun password set korbe

module.exports = router; // Exporting the router object