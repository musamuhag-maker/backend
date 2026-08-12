const Joi = require("joi");

module.exports.userValidator = (payloads) => {
  const userData = Joi.object({
    fullname: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    role: Joi.string().required(),
    password: Joi.string().min(6).required(),
  });

  return userData.validate(payloads);
};

module.exports.userLoginValidator = (payloads) => {
  const userData = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });

  return userData.validate(payloads);
};