const express = require("express");

const router = express.Router();

const productController = require("../controller/ProductControllerDB");

router.get("/list", productController.getProducts);

router.post("/add", productController.addProduct);

module.exports = router;















// const express = require("express");
// const router = express.Router();

// const productControllerDB = require("../controller/ProductControllerDB");

// router.get("/list", productControllerDB.getProducts);
// router.post("/add", productControllerDB.addProduct);

// module.exports = router;