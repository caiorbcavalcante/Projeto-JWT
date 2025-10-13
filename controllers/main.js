const jwt = require('jsonwebtoken')
const CustomAPIError = require('../errors/custom-error')

const login = async (req, res) => {
    const {username, password} = req.body
    
    // mongo
    // Joi
    // check in the controller 

    if (!username || !password){
        throw new CustomAPIError('Please provide email and password', 400)
    }

    // Normally provided by DB, but just for learning purposes
    const id = new Date().getDate()

    // Very basic secret just for learning
    const token = jwt.sign({id, username}, process.env.JWT_SECRET,{expriresIn:'30d'})


    res.status(200).json({msg:'user created', token})
}

const dashboard = async (req, res) => {
    const luckyNumber = Math.floor(Math.random()*99)
    res.status(200).json({msg:`Hello, user`, secret:`Here is your authorized data, your lucky number is ${luckyNumber}`})

}

module.exports = {
    login, dashboard
}