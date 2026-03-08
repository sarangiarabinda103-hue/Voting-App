const express = require ('express')
const router = express.Router();
const User = require('../models/user');
const {jwtAuthMiddleWare,generateToken} = require('../jwt')


router.post('/signup',async (req, res) => {
    try {

        const data = req.body

        const newUser = new User(data);

       const response = await newUser.save();
       console.log('Saved Data');

       const payload = {
        id: response.id,
       }
       console.log(JSON.stringify(payload));

       const token = generateToken(payload);
       console.log('Token is :', token)
       res.status(200).json({respone:response, token:token})}

 catch (error) {
        console.log('Error details:', error)
        res.status(500).json({error:'Internal Server Error'})
       
       
    }


});


router.post('/login', async (req,res)=>{
    try {
        const {adharCardNumber,password} = req.body;
        const user = await User.findOne({adharCardNumber: adharCardNumber});
        if(!user || !(await user.comparePassword(password))){
          return res.status(401).json({error:'Invalid username or password'});

        }

        const payload = {
            id : user.id,
        }

        const token = generateToken(payload);

        res.json({token})
    } catch (error) {
        res.status(500).json({error:'Internal Server Error'})
       
        
    }
})

router.get('/profile',jwtAuthMiddleWare,async(req,res)=>{
    try{
    const userData = req.user;
    const userId = userData.id;
    const user = await User.findById(userId);

    res.status(200).json({user});
}catch(error){
    console.log(error);
    res.status(500).json({error:'Internal Server error'});

}
})


router.put('/profile/password',jwtAuthMiddleWare, async (req,res)=>{
    try {
        const userId = req.user;
        const {currentPassword,newPassword} = req.body
        const user = await User.findById(userId);

         if(!(await user.comparePassword(currentPassword))){
          return res.status(401).json({error:'Invalid username or password'});

        }
        
        user.password = newPassword;
        await user.save();




        console.log('password updated')
        res.status(200).json({message:'password updated'});
    } catch (error) {
        console.log(error);
        res.status(500).json({error:'Internal Server Error'});

        
    }
})




module.exports = router;