const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'Product',
  tableName: 'products',
  columns: {
    id: {
      primary: true,
      type: 'int',
      generated: true,
    },
    article: {
      type: 'varchar',
      unique: true,
    },
    name: {
      type: 'varchar',
      nullable: false,
    },
    price: {
      type: 'float',
      nullable: false,
    },
    quantity: {
      type: 'int',
      default: 0,
    },
    createdAt: {
      type: 'timestamp',
      createDate: true,
    },
  },
});