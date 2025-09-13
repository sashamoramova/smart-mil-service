const router = require("express").Router();
const productRoutes = require("./product.routes");

const formatResponse = require("../utils/formatResponse");

router.use("/products", productRoutes);

router.use((req, res) => {
  res.status(404).json(formatResponse(404, "Resource not found"));
});

module.exports = router;
