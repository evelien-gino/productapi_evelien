const express = require("express");
const Router = require("./routes/rout");

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies in requests
app.use(express.json());
// Middleware to serve static files from the 'public' directory
app.use(express.static("public"));
// Mount the router for any requests to '/products'
app.use("/products", Router);

// Start the server and listen for incoming requests
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
