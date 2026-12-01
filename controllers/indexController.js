const db = require("../db/queries");

async function indexGet(req, res, next) {
  try {
    const searchTerm = req.query.search?.trim() || "";
    const categories = await db.getAllCategories();

    let items = [];
    let hasSearched = false;

    if (searchTerm) {
      items = await db.searchItems(searchTerm);
      hasSearched = true;
    }

    res.render("index", {
      title: "SoundBurrow",
      categories,
      items,
      searchTerm,
      hasSearched,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  indexGet,
};
