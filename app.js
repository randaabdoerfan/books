const express = require('express')
const app = express()
const pathBooks = require('./routes/books') 
const pathAuthors = require('./routes/authors')
const mongoose = require('mongoose')
const port = 3000

mongoose.connect("mongodb://localhost/bookStoreDB")
.then(() =>{
    console.log("server is running .....")
})
.catch(()=>{
    console.log("server is down .....")
})

app.use(express.json())   /////////////////////////middleWare//////////////////////////
app.use("/api/books",pathBooks)
app.use("/api",pathAuthors)

app.listen(port, ()=>{
    console.log(`serveris running at port : ${port}`)
    console.log(`http://localhost/:${port}`)
})