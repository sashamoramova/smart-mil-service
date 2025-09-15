// const router = require("express").Router();
// const productRoutes = require("./product.routes");

// const formatResponse = require("../utils/formatResponse");

// router.use("/products", productRoutes);

// router.use((req, res) => {
//   res.status(404).json(formatResponse(404, "Resource not found"));
// });

// module.exports = router;


const router = require("express").Router();
const productRoutes = require("./product.routes");
const formatResponse = require("../utils/formatResponse");

// Добавьте этот роут ПЕРВЫМ
router.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", database: "connected" });
});

router.use("/products", productRoutes);

router.use((req, res) => {
  res.status(404).json(formatResponse(404, "Resource not found"));
});

module.exports = router;