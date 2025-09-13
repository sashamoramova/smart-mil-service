require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const { AppDataSource } = require("./data-source"); // импорт готового DataSource
const indexRouter = require("./routes/index.routes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");

    app.use("/api", indexRouter);

    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error during Data Source initialization", err);
  });