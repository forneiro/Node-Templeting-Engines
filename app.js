const path = require("path");

// Import express and body-parser
const express = require("express");
const bodyParser = require("body-parser");

const app = express();

// Set template engine
app.set("view engine", "ejs");
app.set("views", "views");

// Import routes
const adminData = require("./routes/admin");
const shopRoutes = require("./routes/shop");

const errorController = require('./controllers/error')

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/admin", adminData);
app.use(shopRoutes);

app.use(errorController.get404);

app.listen(3000);
