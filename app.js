const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

const testRoute = require("./routes/testRoute");

app.use("/", testRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});