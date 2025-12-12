const mongoose = require("mongoose")
const mongourl = "mongodb+srv://<username>:<password>@cluster0.mlaafeg.mongodb.net/Multer"
const DBconnect = ()=>{
    try {
        mongoose.connect(mongourl)   
        console.log("Successfully connected to database.");
             
    } catch (error) {
        console.error("Failed in connecting to database");
    }
}

module.exports = DBconnect