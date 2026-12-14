const { Router } = require("express");
const adminController = require("../controllers/adminController");
const isAuthenticated = require("../middleware/isAuthenticated");

const adminRouter = Router();

adminRouter.get("/", isAuthenticated, adminController.dashboardGet);

module.exports = adminRouter;
