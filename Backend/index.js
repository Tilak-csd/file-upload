const express = require("express")
const cors = require("cors")
const DBconnect = require('./config')
const Avatar = require('./Schema/UploadSchema')
const multer = require("multer")
const path = require("path")
const { log } = require("console")

const app = express()
app.use(express.json())
app.use(cors())
DBconnect()

app.use("/uploads", express.static(path.join(__dirname, "uploads")))

// multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },
    filename : (req, file, cb)=>{
        cb(null, Date.now() + path.extname(file.originalname))
    }
})

// initilize the multer like the app = express()
const upload = multer({storage})

app.post('/upload', upload.single('avatar'), async (req, res)=>{
    if(!req.file) return res.status(400).json({message : "No File uploaded."})
    const newImage = await new Avatar({
        name : req.file.originalname,
        path : req.file.filename
    })

    await newImage.save()
    console.log("Image uploaded");
    res.status(200).json({message : "uploaded"})
    
})


app.get("/images", async (req,res)=>{
    try {
        const images = await Avatar.find()
        res.status(200).json(images)
    } catch (error) {
        res.status(500).json({message : "images not found"});
    }
})
app.listen(5000)