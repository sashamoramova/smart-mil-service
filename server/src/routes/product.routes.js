const router = require("express").Router();
const ProductController = require("../controllers/Product.controller");

router
  // GET /products?page=1&limit=10
  .get("/", ProductController.getAllProducts)
  // GET /products/:id
  .get("/:id", ProductController.getProductById)
  // POST /products
  .post("/", ProductController.createProduct)
  // PUT /products/:id
  .put("/:id", ProductController.updateProduct)
  // DELETE /products/:id
  .delete("/:id", ProductController.deleteProduct);

module.exports = router;
