const express = require("express");
const router = require("./router");
const connectDB = require("./database");
require("dotenv").config();

const port = 3002;
const app = express();

app.use(express.json());
app.use(router);

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });