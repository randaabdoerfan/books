const { string, required, number, types } = require('joi')
const mongoose = require('mongoose')
const BookSchema = new mongoose.Schema({
    title : {
        type : String,
        required: true,
        trim : true,
        minlength : 3,
        maxlength : 100

    },
    author : {
        type : String,
        required: true,
        trim : true,
        minlength : 3,
        maxlength : 100

    },
    descripation : {
        type : String,
        required: true,
        trim : true,
        minlength : 3,
        maxlength : 100

    },
    cover:{
        type : String,
        required: true,
        trim : true,
        minlength : 3,
        maxlength : 100
    },
    price :{
        type: Number,
        required : true
    }
},{
    timestamps:true
})

function validateCreateBook(obj) {
    const schema =Joi.object({
        title : Joi.string().trim().min(3).max(100).required(),
        author : Joi.string().trim().min(3).max(100).required(),
        descripation : Joi.string().trim().min(3).max(100).required(),
        cover : Joi.string().trim().min(3).max(100).required(),
        price : Joi.number().required()
    })
    return schema.validate(obj)   
}

function validateUpdateBook(obj) {
    const schema =Joi.object({
        title : Joi.string().trim().min(3).max(100),
        author : Joi.string().trim().min(3).max(100),
        descripation : Joi.string().trim().min(3).max(100),
        cover : Joi.string().trim().min(3).max(100),
        price : Joi.number()
    })
    return schema.validate(obj)  
}
const Book = mongoose.model("Book",BookSchema)

module.exports = {
    Book,
validateCreateBook,
validateUpdateBook}