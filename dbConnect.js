const dns = require("dns");
const mongoose = require("mongoose");

require("dotenv").config();

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
    throw new Error("MONGO_URL is missing in .env");
}

mongoose
    .connect(mongoUrl, { serverSelectionTimeoutMS: 10000 })
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log("MongoDB Connection Error:", err.message);
    });
