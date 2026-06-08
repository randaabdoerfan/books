const mongoose = require('mongoose');
const Joi = require("joi")

const AuthorSchema = new mongoose.Schema({
    firstName : {
        type : String,
        required: true,
        trim : true,
        minlength : 3,
        maxlength : 100

    },
    lastName : {
        type : String,
        required: true,
        trim : true,
        minlength : 3,
        maxlength : 100

    },
    countryName : {
        type : String,
        required: true,
        trim : true,
        minlength : 3,
        maxlength : 100
    },
    age : {
        type : Number,
        required : true
    }
},{
    timestamps:true
});

function validateCreateAuthor(obj) {
    const schema =Joi.object({
        firstName : Joi.string().trim().min(3).max(10).required(),
        lastName : Joi.string().trim().min(3).max(20).required(),
        countryName : Joi.string().trim().min(3).max(20),
        age : Joi.number().required()
    })
    return schema.validate(obj)   
}

function validateUpdateAuthor(obj) {
    const schema =Joi.object({
        firstName : Joi.string().trim().min(3).max(10),
        lastName : Joi.string().trim().min(3).max(20),
        countryName : Joi.string().trim().min(3).max(20),
        age : Joi.number()
    })
    return schema.validate(obj)   
} 

const Author = mongoose.model("Author",AuthorSchema)

module.exports = {
    Author
    ,validateCreateAuthor
    ,validateUpdateAuthor
};