const express = require('express')
const Joi = require('joi')
const { Book } = require('../models/Books')
const router = express.Router()

const books =[{
    id: 1,
    title:"haya",
    author:"randa",
    descripation:"about her life",
    cover:"hard cover",
    price:980,
},{
    id: 2,
    title:"black horses",
    author:"erfan",
    descripation:"about horses",
    cover:"soft cover",
    price:530,
}]

////////////////////////////////////////all books //////////////////////////////

router.get('/' ,async (req,res) =>{
    const allBOOKS = await Book.find().sort({title: 1})
    res.json(allBOOKS)
})
///////////////////////////// book by id///////////////////////
router.get('/:id',async(req,res)=>{
    const book = await Book.findById((req.params.id))
    if (book){
        res.json(book)
    }
    else{
        res.json({message :"the book is not found"})
    }
})
//////////////////////////post ////////////////////////////

router.post('/',async(req,res)=>{

    function validateCreateBook(obj) {
        const schema =Joi.object({
            title : Joi.string().trim().min(3).max(10).required(),
            author : Joi.string().trim().min(3).max(20).required(),
            descripation : Joi.string().trim().min(3).max(20),
            cover : Joi.string().trim().min(3).max(20),
            price : Joi.number().required()
        })
        return schema.validate(obj)
        
    } 

        
    const {error} = validateCreateBook(req.body)
    if (error){
        return res.json(error.details[0].message)
    }

    const book = new Book({
        title : req.body.title,
        author : req.body.author,
        descripation : req.body.descripation,
        cover : req.body.cover,
        price : req.body.price,
        }) 
        const result = await book.save()
        res.json(result)
    
})

//////////////////////////////////update //////////////////////
router.put('/:id' , async(req,res)=>{
    const { error } = validateCreateBook(req.body)
    if (error){
        return res.json(error.details[0].message)
    }
    const book = await Book.findById(req.params.id)

    if (book){
        const updated= await Book.findByIdAndUpdate(req.params.id,{
            $set:{
                title : req.body.title,
                author : req.body.author,
                descripation : req.body.descripation,
                cover : req.body.cover,
                price : req.body.price}},{new:true})
    
    }
    else {
        res.json({message:"book is not found "})
    }
})
/////////////////////////////////delete ////////////////////////////
router.delete('/:id',async (req,res)=>{
    const book = await Book.findById((req.params.id))
if (author){
    await Book.findByIdAndDelete(req.params.id)
    res.json({message :"book is deleted"})
 }
 else{
     res.json({message :"the book is not found"})
 }
})


///////////////////////////////EXPORT module ///////////////////////
module.exports = router
