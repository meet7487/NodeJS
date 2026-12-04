const express = require("express")
const router = express.Router()

const productController = require("../controller/ProductController")

router.get("/List", productController.getProduct)
router.post("/Add", productController.addProduct)
router.get("/GetById/:id", productController.getById)
router.delete("/DeleteAll", productController.deleteAll)
router.delete("/DeleteById/:id",productController.deleteById)
router.put("/Update/:id",productController.updateProduct)

module.exports = router