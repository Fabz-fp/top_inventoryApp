const db = require("../db/queries");

async function dashboardGet(req, res, next) {
  try {
    const stats = await db.getDashboardStats();
    const recentItems = await db.getRecentItems();

    res.render("admin/dashboard", {
      title: "Admin Dashboard | SoundBurrow",
      stats,
      recentItems,
    });
  } catch (error) {
    next(error);
  }
}

async function categoriesGet(req, res, next) {
  try {
    const search = (req.query.search || "").trim();
    const categories = await db.getAllCategories(search);

    res.render("admin/categories", {
      title: "Manage Categories | SoundBurrow",
      categories,
      search,
    });
  } catch (error) {
    next(error);
  }
}

async function productsGet(req, res, next) {
  try {
    const itemsPerPage = 10;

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

    // PAGINATION
    const requestedPage = Number.parseInt(req.query.page, 10);

    const totalItems = await db.getFilteredItemsCount(
      searchTerm || null,
      categoryId,
      stockStatus
    );

    const totalPages = Math.max(
      1,
      Math.ceil(totalItems / itemsPerPage)
    );

    const currentPage = Math.min(
      Math.max(1, requestedPage || 1),
      totalPages
    );

    const offset = (currentPage - 1) * itemsPerPage;

    const categories = await db.getAllCategories();

    const products = await db.getFilteredItems(
      searchTerm || null,
      categoryId,
      sortBy,
      stockStatus,
      itemsPerPage,
      offset
    );

    const hasFilters = Boolean(searchTerm || categoryId || stockStatus);

    res.render("admin/products", {
      title: "Manage Products | SoundBurrow",
      products,
      categories,
      searchTerm,
      categoryId,
      sortBy,
      stockStatus,
      hasFilters,
      currentPage,
      totalPages,
      totalItems,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  dashboardGet,
  categoriesGet,
  productsGet,
};
