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

    const categories = await db.getAllCategories();

    const items = await db.getFilteredItems(
      searchTerm || null,
      categoryId,
      sortBy
    );

    const hasSearched = Boolean(searchTerm || categoryId);

    res.render("index", {
      title: "SoundBurrow",
      categories,
      items,
      searchTerm,
      categoryId,
      sortBy,
      hasSearched,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { indexGet };
