const mongoose = require("mongoose");
const dns = require("dns");

// Cloudflare DNS configuration
dns.setServers(["1.1.1.1", "1.0.0.1"]);

function DbConnection() {
    const DB_URL = process.env.MONGO_URI;
    
    mongoose.connect(DB_URL)
    .then(()=>{
        console.log("MongoDB Connnected...");
    })
    .catch((err)=>{
        console.log("MongoDB Connection Error:", err);
    });
}

module.exports = DbConnection;