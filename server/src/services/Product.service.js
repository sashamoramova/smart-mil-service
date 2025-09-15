const productEntity = require("../entities/Product");
const { AppDataSource } = require("../data-source");

class ProductService {
  static get repo() {
    return AppDataSource.getRepository("Product");
  }

  static async getAll({ page = 1, limit = 10 }) {
    const [data, total] = await this.repo.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: "ASC" },
    });
    return { data, total };
  }

  static async getById(id) {
    return await this.repo.findOneBy({ id: Number(id) });
  }

  static async create({ article, name, price, quantity }) {
    const exists = await this.repo.findOneBy({ article });
    if (exists) {
      throw new Error("Article must be unique");
    }
    const product = this.repo.create({ article, name, price, quantity });
    return await this.repo.save(product);
  }

  static async update(id, { article, name, price, quantity }) {
    const product = await this.getById(id);
    if (!product) return null;
    if (article && article !== product.article) {
      const exists = await this.repo.findOneBy({ article });
      if (exists) throw new Error("Article must be unique");
      product.article = article;
    }
    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (quantity !== undefined) product.quantity = quantity;
    return await this.repo.save(product);
  }

  static async delete(id) {
    const product = await this.getById(id);
    if (!product) return null;
    await this.repo.remove(product);
    return product;
  }
}

module.exports = ProductService;
