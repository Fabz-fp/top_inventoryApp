require("dotenv").config();

const express = require("express");
const path = require("node:path");

const indexRouter = require("./routes/indexRouter");
const categoriesRouter = require("./routes/categoriesRouter");
const itemsRouter = require("./routes/itemsRouter");
const adminRouter = require("./routes/adminRouter");

const app = express();
const PORT = process.env.PORT || 3000;

// VIEW ENGINE
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// ROUTES
app.use("/", indexRouter);
app.use("/categories", categoriesRouter);
app.use("/items", itemsRouter);
app.use("/admin", adminRouter);

// 404
app.use((req, res) => {
  res.status(404).send("Page not found");
});

// ERROR
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong!");
});

// START SERVER
app.listen(PORT, () => {
  console.log(`SoundBurrow running on port ${PORT}`);
});
