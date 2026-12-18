const { Router } = require("express");
const adminController = require("../controllers/adminController");
const isAuthenticated = require("../middleware/isAuthenticated");

const adminRouter = Router();

// Dashboard
adminRouter.get("/", isAuthenticated, adminController.dashboardGet);

// Manage categories
adminRouter.get(
  "/categories",
  isAuthenticated,
  adminController.categoriesGet
);

// Manage products
adminRouter.get(
  "/products",
  isAuthenticated,
  adminController.productsGet
);

module.exports = adminRouter;
