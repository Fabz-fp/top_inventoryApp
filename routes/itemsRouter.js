const { Router } = require("express");
const itemsController = require("../controllers/itemsController");
const isAuthenticated = require("../middleware/isAuthenticated");

const itemsRouter = Router();

// CREATE
itemsRouter.get(
  "/new",
  isAuthenticated,
  itemsController.itemCreateGet
);

itemsRouter.post(
  "/new",
  isAuthenticated,
  itemsController.itemCreatePost
);

// UPDATE
itemsRouter.get(
  "/:itemId/edit",
  isAuthenticated,
  itemsController.itemUpdateGet
);

itemsRouter.post(
  "/:itemId/edit",
  isAuthenticated,
  itemsController.itemUpdatePost
);

// DELETE
itemsRouter.post(
  "/:itemId/delete",
  isAuthenticated,
  itemsController.itemDeletePost
);

// PUBLIC ITEMS PAGE
itemsRouter.get("/", itemsController.itemsGet);

// PUBLIC ITEM PAGE
itemsRouter.get("/:itemId", itemsController.itemGet);

module.exports = itemsRouter;
