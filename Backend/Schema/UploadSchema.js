const mongoose = require('mongoose')

const ImageSchema = new mongoose.Schema({
    name : String,
    path : String
})

const Avatar = mongoose.model("Avatar", ImageSchema)
module.exports = Avatar