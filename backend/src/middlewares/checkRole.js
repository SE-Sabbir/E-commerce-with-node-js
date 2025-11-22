const checkRole =(roles)=>{
    return (req , res , next)=>{
        try{
            if(roles[0] == req.user.userRole || roles[1] == req.user.userRole){
                next()
            }
            else{
                res.status(401).send('This user not authorize for this featueres')
            }
        }
        catch(err){
            console.log(err)
        }
     }
}

module.exports = checkRole