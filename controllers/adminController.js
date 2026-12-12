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

module.exports = {
  dashboardGet,
};
