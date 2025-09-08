const express = require("express");
const bodyParser = require("body-parser");
const logger = require("./middleware/logger");
const urlRoutes = require("./routes/urlRoutes");

const app = express();

app.use(bodyParser.json());
app.use(logger);
app.use("/", urlRoutes);

module.exports = app;
