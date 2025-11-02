// ---------------all require
const express = require('express')
const app = express()
const port = 8000
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()
const route = require('./src/routes/routes')
// --------------- middle ware
app.use(express.json())
app.use(cors())
app.use(route)
// ---------------db connection
mongoose.connect(process.env.db_link)
.then((res)=>{console.log('db connected')})
.catch((err)=>{console.log(err)})
// --------------- run port
app.listen(port , (err)=>{
    if(err) return console.log(err)
    console.log(`Server running at ${port}`)
})