const Product = require("../Models/ProductModel");

// ================= GET =================

const getProducts = async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).json({
            success: true,
            message: "Products Fetched Successfully",
            data: products
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ================= POST =================

const addProduct = async (req, res) => {

    try {

        console.log("Body :", req.body);

        const { name, price, description } = req.body;

        if (!name || !price) {
            return res.status(400).json({
                success: false,
                message: "Name and Price are required"
            });
        }

        const product = new Product({
            name,
            price,
            description
        });

        const savedProduct = await product.save();

        res.status(201).json({
            success: true,
            message: "Product Added Successfully",
            data: savedProduct
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getProducts,
    addProduct
};





















// const Product = require("../Models/ProductModel");


// const getProducts = async (req, res) => {
//     try {
//         const products = await Product.find();
//         res.status(200).json({
//             message: "Products Fetched Successfully",
//             data: products
//         });
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         });
//     }
// };


// const addProduct = async (req, res) => {
//     try {
//         const product = new Product({
//             name: req.body.name,
//             price: req.body.price,
//             description: req.body.description
//         });
//         const savedProduct = await product.save();
//         res.status(201).json({
//             message: "Product Added Successfully",
//             data: savedProduct
//         });
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         });
//     }
// };


// module.exports = {
//     getProducts,
//     addProduct
// };