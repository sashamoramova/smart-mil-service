const ProductValidator = require("../utils/Product.validator");
const ProductService = require("../services/Product.service");
const formatResponse = require("../utils/formatResponse");

class ProductController {
  // GET /products?page=1&limit=10
  static async getAllProducts(req, res) {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    try {
      const { data, total } = await ProductService.getAll({ page, limit });
      res.status(200).json({ data, total });
    } catch (e) {
      res.status(500).json(formatResponse(500, "Internal server error", null, e.message));
    }
  }

  // GET /products/:id
  static async getProductById(req, res) {
    const { id } = req.params;
    if (!Number.isInteger(Number(id))) {
      return res.status(400).json(formatResponse(400, "Invalid product ID"));
    }
    try {
      const product = await ProductService.getById(id);
      if (!product) {
        return res.status(404).json(formatResponse(404, `Product with id ${id} not found`));
      }
      res.status(200).json(product);
    } catch (e) {
      res.status(500).json(formatResponse(500, "Internal server error", null, e.message));
    }
  }

  // POST /products
  static async createProduct(req, res) {
    const { article, name, price, quantity } = req.body;
    const { isValid, error } = ProductValidator.validate({ article, name, price, quantity });
    if (!isValid) {
      return res.status(400).json(formatResponse(400, "Validation error", null, error));
    }
    try {
      const product = await ProductService.create({ article, name, price, quantity });
      res.status(201).json(product);
    } catch (e) {
      if (e.message && e.message.includes('unique')) {
        return res.status(400).json(formatResponse(400, "Article must be unique"));
      }
      res.status(500).json(formatResponse(500, "Internal server error", null, e.message));
    }
  }

  // PUT /products/:id
  static async updateProduct(req, res) {
    const { id } = req.params;
    const { article, name, price, quantity } = req.body;
    if (!Number.isInteger(Number(id))) {
      return res.status(400).json(formatResponse(400, "Invalid product ID"));
    }
    const { isValid, error } = ProductValidator.validate({ article: article ?? '', name: name ?? '', price: price ?? 1, quantity: quantity ?? 0 });
    if (!isValid) {
      return res.status(400).json(formatResponse(400, "Validation error", null, error));
    }
    try {
      const updated = await ProductService.update(id, { article, name, price, quantity });
      if (!updated) {
        return res.status(404).json(formatResponse(404, `Product with id ${id} not found`));
      }
      res.status(200).json(updated);
    } catch (e) {
      if (e.message && e.message.includes('unique')) {
        return res.status(400).json(formatResponse(400, "Article must be unique"));
      }
      res.status(500).json(formatResponse(500, "Internal server error", null, e.message));
    }
  }

  // DELETE /products/:id
  static async deleteProduct(req, res) {
    const { id } = req.params;
    if (!Number.isInteger(Number(id))) {
      return res.status(400).json(formatResponse(400, "Invalid product ID"));
    }
    try {
      const deleted = await ProductService.delete(id);
      if (!deleted) {
        return res.status(404).json(formatResponse(404, `Product with id ${id} not found`));
      }
      res.status(200).json(deleted);
    } catch (e) {
      res.status(500).json(formatResponse(500, "Internal server error", null, e.message));
    }
  }
}

module.exports = ProductController;