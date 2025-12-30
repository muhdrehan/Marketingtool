require("dotenv").config();
const express = require("express");
const path = require("path");

const adsRoutes = require("./routes/ads");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use("/", adsRoutes);

app.listen(process.env.PORT, () => {
  console.log(`App running at http://localhost:${process.env.PORT}`);
});
