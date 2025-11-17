var jwt = require('jsonwebtoken');

const jwtVerification = (req , res ,next)=>{
    try{
        const token = req.headers.authorization
        var decoded = jwt.verify(token, process.env.jwt_secret);
        
        req.user = decoded
        next()
    }
    catch(err){
        res.status(500).send(`Internal Server Error ${err}`)
    }
}

module.exports = jwtVerification