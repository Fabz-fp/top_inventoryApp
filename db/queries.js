const pool = require("./pool");

// CATEGORIES
async function getAllCategories(search = "") {
  const { rows } = await pool.query(
    `SELECT *
    FROM categories
    WHERE
      name ILIKE $1
      OR description ILIKE $1
    ORDER BY name ASC`,
    [`%${search}%`]
  );

  return rows;
}

async function getCategoryById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [id]
  );

  return rows[0];
}

async function createCategory(name, description) {
  const { rows } = await pool.query(
    `INSERT INTO categories (name, description)
    VALUES ($1, $2)
    RETURNING *`,
    [name, description || null]
  );

  return rows[0];
}

async function updateCategory(id, name, description) {
  const { rows } = await pool.query(
    `UPDATE categories
    SET name = $1, description = $2
    WHERE id = $3
    RETURNING *`,
    [name, description || null, id]
  );

  return rows[0];
}

async function deleteCategory(id) {
  const { rows } = await pool.query(
    `DELETE FROM categories
    WHERE id = $1
    RETURNING *`,
    [id]
  );

  return rows[0];
}

// ITEMS
async function getItemsByCategory(categoryId) {
  const { rows } = await pool.query(
    "SELECT * FROM items WHERE category_id = $1 ORDER BY name ASC",
    [categoryId]
  );

  return rows;
}

async function createItem(
  name,
  description,
  brand,
  model,
  sku,
  price,
  stockQuantity,
  imageUrl,
  specifications,
  categoryId
) {
  const { rows } = await pool.query(
    `INSERT INTO items (
      name,
      description,
      brand,
      model,
      sku,
      price,
      stock_quantity,
      image_url,
      specifications,
      category_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
    RETURNING *`,
    [
      name,
      description || null,
      brand || null,
      model || null,
      sku,
      price,
      stockQuantity,
      imageUrl || null,
      specifications || null,
      categoryId,
    ]
  );

  return rows[0];
}

async function searchItems(searchTerm) {
  const { rows } = await pool.query(
    `SELECT *
    FROM items
    WHERE name ILIKE $1
      OR brand ILIKE $1
      OR sku ILIKE $1
    ORDER BY name ASC`,
    [`%${searchTerm}%`]
  );

  return rows;
}

async function getFilteredItems(
  searchTerm = null,
  categoryId = null,
  sortBy = "name_asc",
  stockStatus = null,
  limit = 10,
  offset = 0
) {
  const sortOptions = {
    name_asc: "items.name ASC",
    name_desc: "items.name DESC",
    price_asc: "items.price ASC",
    price_desc: "items.price DESC",
  };

  const orderBy = sortOptions[sortBy] || sortOptions.name_asc;

  const { rows } = await pool.query(
    `SELECT
      items.*,
      categories.name AS category_name
    FROM items
    JOIN categories ON items.category_id = categories.id
    WHERE (
      $1::text IS NULL
      OR items.name ILIKE $1
      OR items.brand ILIKE $1
      OR items.sku ILIKE $1
    )
    AND (
      $2::integer IS NULL
      OR items.category_id = $2
    )
    AND (
      $3::text IS NULL
      OR ($3 = 'in_stock' AND items.stock_quantity > 0)
      OR ($3 = 'out_of_stock' AND items.stock_quantity = 0)
    )
    ORDER BY ${orderBy}
    LIMIT $4
    OFFSET $5`,
    [
      searchTerm ? `%${searchTerm}%` : null,
      categoryId || null,
      stockStatus,
      limit,
      offset,
    ]
  );

  return rows;
}

// GET COUNT OF FILTERED ITEMS
async function getFilteredItemsCount(
  searchTerm = null,
  categoryId = null,
  stockStatus = null
) {
  const { rows } = await pool.query(
    `SELECT COUNT(*)
    FROM items
    WHERE (
      $1::text IS NULL
      OR items.name ILIKE $1
      OR items.brand ILIKE $1
      OR items.sku ILIKE $1
    )
    AND (
      $2::integer IS NULL
      OR items.category_id = $2
    )
    AND (
      $3::text IS NULL
      OR ($3 = 'in_stock' AND items.stock_quantity > 0)
      OR ($3 = 'out_of_stock' AND items.stock_quantity = 0)
    )`,
    [
      searchTerm ? `%${searchTerm}%` : null,
      categoryId || null,
      stockStatus,
    ]
  );

  return Number(rows[0].count);
}

async function updateItem(
  id,
  name,
  description,
  brand,
  model,
  sku,
  price,
  stockQuantity,
  imageUrl,
  specifications,
  categoryId
) {
  const { rows } = await pool.query(
    `UPDATE items
    SET
      name = $1,
      description = $2,
      brand = $3,
      model = $4,
      sku = $5,
      price = $6,
      stock_quantity = $7,
      image_url = $8,
      specifications = $9,
      category_id = $10,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $11
    RETURNING *`,
    [
      name,
      description || null,
      brand || null,
      model || null,
      sku,
      price,
      stockQuantity,
      imageUrl || null,
      specifications || null,
      categoryId,
      id,
    ]
  );

  return rows[0];
}

async function deleteItem(id) {
  const { rows } = await pool.query(
    `DELETE FROM items
    WHERE id = $1
    RETURNING *`,
    [id]
  );

  return rows[0];
}

async function getItemById(id) {
  const { rows } = await pool.query(
    `SELECT items.*, categories.name AS category_name
    FROM items
    JOIN categories ON items.category_id = categories.id
    WHERE items.id = $1`,
    [id]
  );

  return rows[0];
}

async function getAllItems(limit = 6, offset = 0) {
  const { rows } = await pool.query(
    `SELECT
      items.*,
      categories.name AS category_name
    FROM items
    JOIN categories ON items.category_id = categories.id
    ORDER BY items.name ASC
    LIMIT $1
    OFFSET $2`,
    [limit, offset]
  );

  return rows;
}

// GET TOTAL NUMBER OF ITEMS
async function getItemsCount() {
  const { rows } = await pool.query(
    "SELECT COUNT(*) FROM items"
  );

  return Number(rows[0].count);
}

// ADMIN
async function getAdminByUsername(username) {
  const { rows } = await pool.query(
    "SELECT id, username, password_hash FROM admins WHERE username = $1",
    [username]
  );

  return rows[0];
}

// DASHBOARD
async function getDashboardStats() {
  const { rows } = await pool.query(
    `SELECT
      COUNT(*)::integer AS total_products,
      COUNT(DISTINCT category_id)::integer AS categories_with_products,
      COALESCE(SUM(stock_quantity), 0)::integer AS total_stock,
      COUNT(*) FILTER (
        WHERE stock_quantity > 0 AND stock_quantity <= 5
      )::integer AS low_stock_products,
      COUNT(*) FILTER (
        WHERE stock_quantity = 0
      )::integer AS out_of_stock_products
    FROM items`
  );

  const { rows: categoryRows } = await pool.query(
    "SELECT COUNT(*)::integer AS total_categories FROM categories"
  );

  return {
    ...rows[0],
    total_categories: categoryRows[0].total_categories,
  };
}

async function getRecentItems() {
  const { rows } = await pool.query(
    `SELECT
      items.id,
      items.name,
      items.brand,
      items.sku,
      items.price,
      items.stock_quantity,
      items.created_at,
      categories.name AS category_name
    FROM items
    JOIN categories ON items.category_id = categories.id
    ORDER BY items.created_at DESC, items.id DESC
    LIMIT 5`
  );

  return rows;
}

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  getItemsByCategory,
  searchItems,
  getFilteredItems,
  getFilteredItemsCount,
  createItem,
  updateItem,
  deleteItem,
  getItemById,
  getAllItems,
  getItemsCount,
  getAdminByUsername,
  getDashboardStats,
  getRecentItems,
};
