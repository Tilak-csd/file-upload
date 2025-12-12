const mongoose = require("mongoose")
const mongourl = "mongodb+srv://tilak:1234567890@cluster0.mlaafeg.mongodb.net/Multer"
const DBconnect = ()=>{
    try {
        mongoose.connect(mongourl)   
        console.log("Successfully connected to database.");
             
    } catch (error) {
        console.error("Failed in connecting to database");
    }
}

module.exports = DBconnect