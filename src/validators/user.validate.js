const Joi = require("joi")


module.exports.userValidator = (payloads)=>{
    const userData = Joi.object({
        fullname: Joi.string().min(3).required(),
        email: Joi.string().min(3).required(),
        role: Joi.string().min(3).required(),
        password: Joi.string().min(6).required()
    })

    return {error, value} = userData.validate(payloads)
}

module.exports.userLoginValidator = (payloads)=>{
    const userData = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required()
    })

    return {error, value} = userData.validate(payloads)
}