const express = require("express");
require("dotenv").config();

const app = express();

require("./dbConnect");

const productRouter = require("./router/ProductRouterDB");

app.use(express.json());

app.use("/products", productRouter);

app.get("/", (req, res) => {
    res.send("Server is Running...");
});

const PORT = process.env.PORT || 9000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});





// //MongodbCruds
// const express = require("express");
// require("dotenv").config();

// const app = express();

// require("./dbConnect");

// const productRouterDB = require("./router/ProductRouterDB");

// app.use(express.json());

// app.use("/products", productRouterDB);

// app.listen(process.env.PORT, () => {
//     console.log(`Server is running on port ${process.env.PORT}`);
// });


















//Simple MVC Cruds
// const express = require("express")
// require('dotenv').config()
// const app = express()
// // require('./dbConnect')

// const productRouter = require("./router/ProductRouter")

// app.use(express.json())

// app.use("/products", productRouter)

// app.listen(process.env.PORT, () => {
//     console.log(`Server is running on port ${process.env.PORT}`);
// })



















// const express = require('express');

// const app = express();

// require('dotenv').config();

// app.use(express.json());



// express.Router()


// app.listen(process.env.PORT, () => {
//     console.log(`Server is running on port ${process.env.PORT}`);
// })





// app.get('/First_Node_API', (req, res) => {
//     console.log('Request received for /First_Node_API');
//   res.send('Hello, World!');
// });




// app.get('/Say_Hello_Params/:name', (req, res) => {
//     const name = req.params.name;
//     console.log("Request received ", name);
//     console.log('Request received for Say_Hello_Params');
//     res.send(`Hello, ${name}!`);
// })


// app.get('/Say_Hello_Query', (req, res) => {
//     console.log(req.body);
//     const name = req.body.name;
//     console.log("Request received ", name);
//     res.send(`Hello, ${name}!`);
// })





// app.post('/Say_Hello_Body',(req, res) => {
//     try {
//         const name = req.body.name;
//         console.log("Request received ", name);
//         console.log('Request received for /Say_Hello_Body');
//         res.status(201).json({ message: `Hello, ${name}!` });
//     }
//     catch (error) {
//         console.error('Error processing request:', error);
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// })





// // Status code 201 & JSON response
// app.post('/Say_Hello_Body', express.json(), (req, res) => {
//     const name = req.body.name;
//     console.log("Request received ", name);
//     console.log('Request received for /Say_Hello_Body');
//     res.status(201).json({name:name, message:`Hello, ${name}!`});
// })

// // simple string response
// // app.post('/Say_Hello_Body', express.json(), (req, res) => {
// //     const name = req.body.name;
// //     console.log("Request received ", name);
// //     console.log('Request received for /Say_Hello_Body');
// //     res.send(`Hello, ${name}!`);
// // })




// app.listen(process.env.PORT, () => {
//     console.log(`Server is running on port ${process.env.PORT}`);
// })











// // // npm init -y for package.json

// // npm i nodemon --save-dev 





