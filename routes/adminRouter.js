const { Router } = require("express");
const adminController = require("../controllers/adminController");

const adminRouter = Router();

adminRouter.get("/", adminController.dashboardGet);

module.exports = adminRouter;