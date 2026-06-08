const express = require('express')
const Joi = require('joi')
const { Author,validateCreateAuthor,validateUpdateAuthor } = require('../models/Authors')
const router = express.Router()


////////////////////////////////////////all authors//////////////////////////////

 router.get('/' , async (req,res) =>{
    const allAuthors = await Author.find().sort({firstName: -1})
    res.json(allAuthors)
 })

////////////////////////////////////////author by id//////////////////////////////
 router.get('/:id',async (req,res)=>{
       const author = await Author.findById((req.params.id))
   if (author){
       res.json(author)
    }
    else{
        res.json({message :"the author is not found"})
    }
 })

 ////////////////////////////////////post authors///////////////////////
router.post('/', async(req,res)=>{


    const {error} = validateCreateAuthor(req.body)
    if (error){
        return res.json(error.details[0].message)
    }

    const author = new Author({
    
    firstName :req.body.firstName,
    lastName :req.body.lastName,   
    countryName :req.body.countryName,
    age :req.body.age,
    
    })
    const result = await author.save()
    res.json(result)

})

//////////////////////////////////update //////////////////////
router.put('/:id' , async(req,res)=>{
    const { error } = validateUpdateAuthor(req.body)
    if (error){
        return res.json(error.details[0].message)
    }
    const author = await Author.findById(req.params.id)

    if (author){
        const updated= await Author.findByIdAndUpdate(req.params.id,{
            $set:{
            firstName : req.body.firstName,
            lastName : req.body.lastName,   
            countryName : req.body.countryName,
            age : req.body.age}},{new:true})
    
    }
    else {
        res.json({message:"author is not found "})
    }
})
/////////////////////////////////dlete ////////////////////////////
router.delete('/:id',async (req,res)=>{
    const author = await Author.findById((req.params.id))
if (author){
    await Author.findByIdAndDelete(req.params.id)
    res.json({message :"author is deleted"})
 }
 else{
     res.json({message :"the author is not found"})
 }
})


///////////////////////////////EXPORT module ///////////////////////
module.exports = router
