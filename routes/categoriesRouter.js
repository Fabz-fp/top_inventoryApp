const { Router } = require("express");
const categoriesController = require("../controllers/categoriesController");
const isAuthenticated = require("../middleware/isAuthenticated");

const categoriesRouter = Router();

// CREATE
categoriesRouter.get(
  "/new",
  isAuthenticated,
  categoriesController.categoryCreateGet
);

categoriesRouter.post(
  "/new",
  isAuthenticated,
  categoriesController.categoryCreatePost
);

// UPDATE
categoriesRouter.get(
  "/:categoryId/edit",
  isAuthenticated,
  categoriesController.categoryUpdateGet
);

categoriesRouter.post(
  "/:categoryId/edit",
  isAuthenticated,
  categoriesController.categoryUpdatePost
);

// DELETE
categoriesRouter.post(
  "/:categoryId/delete",
  isAuthenticated,
  categoriesController.categoryDeletePost
);

// PUBLIC CATEGORIES PAGE
categoriesRouter.get("/", categoriesController.categoriesGet);

// PUBLIC CATEGORY PAGE
categoriesRouter.get("/:categoryId", categoriesController.categoryGet);

module.exports = categoriesRouter;
