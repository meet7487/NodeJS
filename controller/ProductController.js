let products = []
let productCounter = 1


const getProduct = (req, res) => {
    res.status(200).json({
        message: "Product List",
        products
    })
}


const addProduct = (req, res) => {
    const { name, description } = req.body;
    const newProduct = {
        id: productCounter++,
        name,
        description
    }
    products.push(newProduct);
    res.status(201).json({
        message: "Product Added",
        product: newProduct
    })
}


const getById = (req, res) => {
    const productId = parseInt(req.params.id)
    const product = products.find((p) => p.id === productId)
    if (product) {
        res.status(200).json(product);
    } else {
        res.status(404).json({
            message: "Product Not Found"
        })
    }
}


const updateProduct = (req, res) => {
    const productId = parseInt(req.params.id)
    const product = products.find((p) => p.id === productId)
    if (!product) {
        return res.status(404).json({
            message: "Product Not Found"
        })
    }
    const { name, description } = req.body
    product.name = name;
    product.description = description

    res.status(200).json({
        message: "Product Updated Successfully",
        product
    })
}


const deleteById = (req, res) => {
    const productId = parseInt(req.params.id)
    const index = products.findIndex((p) => p.id === productId)

    if (index !== -1) {
        products.splice(index, 1)
        res.status(200).json({
            message: "Product Deleted",
            products
        })
    } else {
        res.status(404).json({
            message: "Product Not Found"
        })
    }
}


const deleteAll = (req, res) => {
    products = []
    productCounter = 1
    res.status(200).json({
        message: "All Products Deleted",
        products
    })
};

module.exports = {
    getProduct,
    addProduct,
    getById,
    updateProduct,
    deleteById,
    deleteAll
};