require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const { AppDataSource } = require("./data-source"); 
const indexRouter = require("./routes/index.routes");
const serverConfig = require("./config/serverConfig");

const PORT = process.env.PORT || 3000;

const app = express();

AppDataSource.initialize()
  .then(() => {
    // console.log("Data Source has been initialized!");
    
    serverConfig(app);
    
    app.use("/api", indexRouter);

    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error during Data Source initialization", err);
  });