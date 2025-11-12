const mongoose = require("mongoose");
require("dotenv").config();
const Database = () => {
  mongoose
    .connect(process.env.DB)
    .then(() => {
      console.log("Database connected");
    })
    .catch((error) => {
      console.log(error);
    });
};

module.exports = Database;
