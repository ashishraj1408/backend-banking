const {Router} = require('express')
const authMiddleware = require('../middleware/auth.middleware')
const transactionController = require("../controller/transaction.controller")

const transactionRoutes = Router();

/**
 * POST /api/transactions/
 * create a new transaction
 */

transactionRoutes.post("/", authMiddleware.authMiddleware, transactionController.createTransaction)

/**
 * - POST /api/transactions/system/inital-funds
 * - Create initial funds transaction funds
 */

transactionRoutes.post("/system/initial-funds", authMiddleware.authSystemUserMiddleware, transactionController.createInitialFundsTransaction )

module.exports = transactionRoutes