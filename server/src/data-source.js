const { DataSource } = require("typeorm");
const productEntity = require("./entities/Product");

// Отладочный вывод
console.log('Database configuration:', {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE
});

const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: String(process.env.DB_PASSWORD),
  database: process.env.DB_DATABASE,
  synchronize: true,
  dropSchema: true, // Добавляем эту опцию для пересоздания схемы
  logging: true,
  ssl: false,
  entities: [productEntity],
});

module.exports = { AppDataSource };
