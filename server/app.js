const express = require("express");
const cors = require("cors");
const Database = require("./db");
const router = require("./routes/noteRoutes");
require("dotenv").config();

const app = express();

// db connection
Database();

// middlewares
app.use(cors());
app.use(express.json());
app.use(router);

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(process.env.PORT, () => {
  console.log("Server Started...");
});
