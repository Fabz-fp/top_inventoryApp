const db = require("../db/queries");

async function indexGet(req, res, next) {
  try {
    const searchTerm = req.query.search?.trim() || "";

    const requestedCategoryId = Number(req.query.category);
    const categoryId =
      Number.isInteger(requestedCategoryId) && requestedCategoryId > 0
        ? requestedCategoryId
        : null;

    const allowedSortOptions = [
      "name_asc",
      "name_desc",
      "price_asc",
      "price_desc",
    ];

    const requestedSort = req.query.sort;
    const sortBy = allowedSortOptions.includes(requestedSort)
      ? requestedSort
      : "name_asc";

    const allowedStockStatuses = ["in_stock", "out_of_stock"];

    const requestedStockStatus = req.query.stock;
    const stockStatus = allowedStockStatuses.includes(requestedStockStatus)
      ? requestedStockStatus
      : null;

    const categories = await db.getAllCategories();

    const items = await db.getFilteredItems(
      searchTerm || null,
      categoryId,
      sortBy,
      stockStatus
    );

    const hasSearched = Boolean(searchTerm || categoryId || stockStatus);

    res.render("index", {
      title: "SoundBurrow",
      categories,
      items,
      searchTerm,
      categoryId,
      sortBy,
      stockStatus,
      hasSearched,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { indexGet };
