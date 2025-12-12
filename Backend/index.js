const express = require("express")
const cors = require("cors")
const DBconnect = require('./config')
const Avatar = require('./Schema/UploadSchema')

const app = express()
app.use(express.json())
app.use(cors())
DBconnect()

