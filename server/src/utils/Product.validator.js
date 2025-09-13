class ProductValidator {
  static validate(data) {
    const { article, name, price, quantity } = data;
    if (!article || typeof article !== 'string' || article.trim() === '') {
      return { isValid: false, error: 'Article is required and must be a non-empty string' };
    }
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return { isValid: false, error: 'Name is required and must be a non-empty string' };
    }
    if (typeof price !== 'number' || price <= 0) {
      return { isValid: false, error: 'Price must be a number greater than 0' };
    }
    if (typeof quantity !== 'number' || quantity < 0) {
      return { isValid: false, error: 'Quantity must be a number greater than or equal to 0' };
    }
    return { isValid: true, error: null };
  }
}

module.exports = ProductValidator;