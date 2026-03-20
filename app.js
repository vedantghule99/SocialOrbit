const express = require("express");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const multer = require("multer");

const app = express();

// Set up file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "public", "uploads"));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Layout setup
app.use(expressLayouts);
app.set("layout", "layouts/main");

// Static files
app.use(express.static(path.join(__dirname, "public")));

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

// Route
app.get("/create", (req, res) => {
  res.render("posts/create", {
    title: "Create Post",
    currentPage: "create"
  });
});

app.post("/create", upload.single("media"), (req, res) => {
  const { content, platforms, scheduledAt } = req.body;
  const file = req.file;

  console.log("--- New Post Upload Received ---");
  console.log("Text Content:", content);
  console.log("Platforms:", platforms);
  if (scheduledAt) console.log("Scheduled At:", scheduledAt);
  if (file) {
    console.log("Uploaded Media:", file.filename);
  } else {
    console.log("No Media Uploaded.");
  }
  console.log("--------------------------------");

  res.json({
    status: "success",
    message: req.file ? "Post and media published successfully!" : "Post published successfully!",
    postDetails: { content, platforms, scheduledAt, fileName: file ? file.filename : null }
  });
});