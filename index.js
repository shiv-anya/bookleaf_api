const express = require("express");
const cors = require("cors");

const authorsRoutes = require("./routes/authorRoutes");
const withdrawalsRoutes = require("./routes/withdrawalRoutes");

require("./database/db");
require("./seed");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/authors", authorsRoutes);
app.use("/withdrawals", withdrawalsRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
