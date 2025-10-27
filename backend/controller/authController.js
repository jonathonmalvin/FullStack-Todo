const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../model/userModel');
const queue = require("bull")
const sendEmail = require('../utiles/sendEmail')



                   //ami notun ekta queue create korbo jetar naam emails and redis holo storage system jekhane amar email gula store thakbe
const emailQueue = new queue('emails',{
    redis: {
    host: "redis-15626.c256.us-east-1-2.ec2.redns.redis-cloud.com", 
    port: 15626,
    username: "default",
    password: "aSVNUXeHGSb7fuPEKgmnKN3ThCIrqfI6"

    }
}); //email queue create kora holo // eti Registration er jonno use kora hoyche jate kom time lage

// token create korar hoy login er jonno

const generateAccessToken = (user) => { // 
    return jwt.sign({id: user._id},process.env.ACCESS_SECRET ,{expiresIn: '15m'});
}

const generateRefreshToken = (user) => { 
    return jwt.sign({id: user._id},process.env.REFERESH_TOKEN,{expiresIn: '365d'});
}



//---------------- registration controller-----------------


let controllerRegistration = async (req, res) => { //async function kora holo karon bcrypt er kaj ta time ney tai
    const {name, email , password} = req.body;

    //validation er jonno
    if(!name || !email || !password){ //jodi kono field empty thake tahole error message dewa holo
        return res.send({error: "All fields are required"});
    }

    /*if(!name){
        return res.send({error: "Name is required"});
    } 
    if(!email){
        return res.send({error: "Email is required"});
    }
    if(!password){
        return res.send({error: "Password is required"});
    } else if (password.length < 6) {
        return res.send({error: "Password must be at least 6 characters long"});
    }*/

    const userExist = await User.findOne({email: email});// user je email diche shai email ta already exist kina ta check kora holo
    if(userExist){// ei error ti user der jonno 
       return res.send({error : `${email} is already registered`}); //jodi email ta thake tahole error message dewa holo
    }

    const hashed = await bcrypt.hash(password, 10); //password ta hash kora holo jate secure thake
    
    const user = new User({ //user theke data newa holo
        name: name,
        email: email,
        password: hashed,
        isVerified: false //default false thakbe jodi email verify na kore
    });

    try {
        await user.save() //user ta database e save kora holo
        const verificationToken = jwt.sign({id: user._id}, process.env.ACCESS_SECRET, {expiresIn: '1d'});
        await emailQueue.add("verifyEmail",{email: user.email,token: verificationToken}, {
            attempts: 5, //jodi email pathate kono karone fail kore tahole aro 5 bar try korbe
            backoff: 5000, //5 second por abar try korbe
            removeOnComplete: true, //jodi email successfully pathay tahole queue theke remove kore dibe
        }) //email queue te verify email add kora holo jate kom time lage.
        res.send({message: "registration complete. Please check your email for verification"});
    } catch (error) {// eti holo developer er jonno jate bujhte pare kothay error hocche
        console.log("while trying to save user in database got error: " , error);     
    }   
}


//---------------- email verification controller-----------------


//email verification er jonno
let verifyTokenController = async (req, res) => {
    const {token} = req.params; //token ta params theke newa holo karon link a jehete token ta ache seta params a thake ana holo
    
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_SECRET); //token ta verify kora holo
        const userExist = await User.findById(decoded.id); //user ta id diye khuja holo
        if(!userExist){
            return res.send({error: "User not found"});
        }
        userExist.isVerified = true; //jodi user thake tahole isVerified true kora holo
        await userExist.save(); //user ta save kora holo
        return res.send({message: "Email verified successfully"});
    } catch (error) {
        return res.send({error: "Invalid or expired token"});
    }
}


//-------------- login controller-----------------


let controllerLogin = async (req, res) => {
   const {email, password} = req.body;

    //validation er jonno
    const userExist = await User.findOne({email: email});// email diye check kora holo je userExist kore kina
    if(!userExist){// ei error ti user der jonno 
       return res.send({error : "invalid credentials"}); //jodi userExist na kore tahole error message dewa holo
    }
    if (!userExist.isVerified) { //jodi user email verify na kore tahole error message dewa holo
        return res.send({ error: "Please verify your email for login" });
    }
    const isPasswordMatch = await bcrypt.compare(password, userExist.password); //prothome ta holo user password ar ditiyo ta holo database er password
    if(!isPasswordMatch){
        return res.send({error: "invalid credentials"});
    }
    
    //akhon jodi pass ar email duita thik thake tahole token create kora holo
    const accessToken = generateAccessToken(userExist);
    const refreshToken = generateRefreshToken(userExist);
    userExist.refreshToken = refreshToken; //database e refresh token ta save kora holo
    await userExist.save(); //user ta save kora holo

    res.cookie('refreshToken', refreshToken, { //cookie te refresh token ta rakha holo
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        maxAge: 365*24*60*60*1000 //1 year
    });

    
    res.send({message: "Login successful", 
        accessToken : accessToken,//access token ta response hisabe pathano holo
        name: userExist.name,
        email: userExist.email
    });
}

//-------------- refresh token controller-----------------

let controllerRefresh = async (req, res) => { //
   const token = req.cookies.refreshToken; //cookie theke refresh token ta newa holo ar value ta token variable a rakha holo

   if(!token){ //jodi token ta cookie te na thake tahole error message dewa holo
        return res.send({error: "No token found"});
   }
   
   const userExist = await User.findOne({refreshToken: token});//token diye user ta khuja holo je userExist kore kina
   if(!userExist){// akhon jodi token diye check korar por dekhi je userExist na kore tahole error message dewa holo
       return res.send({error : "Invalid token"}); //jodi user na thake tahole error message dewa holo
    }

    //jodi token ta thake tahole token ta verify kora holo
    jwt.verify(token,process.env.REFERESH_TOKEN,(err, decoded) => { // err ta developer der jonno ar decoded ta user der jonno
        if(err){ //jodi error thake tahole error message dewa holo
            return res.send({error: "Invalid token"}); 
        }
        const accessToken = generateAccessToken(userExist); //jodi token ta thik thake tahole notun access token create kora holo
        res.send({accessToken}); //access token ta response hisabe pathano holo
    })
}

//-------------- forgot password controller-----------------

let controllerForgotPassword = async (req, res) => {
    const {email} = req.body;
    const userExist = await User.findOne({email: email});//email diye user ta khuja holo je userExist kore kina
   if(!userExist){// akhon jodi token diye check korar por dekhi je userExist na kore tahole error message dewa holo
       return res.send({error : "user not found"}); //jodi user na thake tahole error message dewa holo
    }

    //jodi user thake tahole reset password er jonno token create kora holo ar email pathano holo
    try{
        const resetToken = jwt.sign({id: userExist._id}, process.env.ACCESS_SECRET, {expiresIn: '1h'}); //reset password er jonno token create kora holo
        const resetLink = `${process.env.CLIENT_URL}/reset-password/${resetToken}`//email er link ta create kora holo
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: userExist.email,
            subject: 'password reset link',
            html: `<h3>click here to reset your password: <a href="${resetLink}">Reset Password</a></h3>`
        })
        res.send({message: "Password check your email to reset your password"});
    } catch (error) {
        res.send({error: "Failed to send email"});
    }
}

let controllerResetPassword = async (req, res) => {
    const {token} = req.params; //token ta params theke newa holo karon link a jehete token ta ache seta params a thake ana holo
    const {password} = req.body; //notun password ta body theke newa holo

    //token ta verify kora holo
    try{
        //decoded er moddhe user er id thakbe
        const decoded = jwt.verify(token, process.env.ACCESS_SECRET); //token ta verify kora holo
        const userExist = await User.findById(decoded.id); //user ta id diye khuja holo
        
        if(!userExist){
            return res.send({error: "User not found"});
        }
        
        // ar jodi user thake tahole notun password ta hash kore database e save kora holo
        userExist.password = await bcrypt.hash(password, 10); //notun password ta hash kora holo
        await userExist.save(); //user ta save kora holo
        res.send({message: "Password reset successful"});
    }catch(error){
        return res.send({error: "Token Invalid or expired token"});
    }
}

emailQueue.process("verifyEmail", async (job) =>{
    try{
       sendEmail(job.data.email,job.data.token) //email send korar jonno;

    }catch(error){
        console.log("Error sending email from the queue", error);
    }
})

module.exports = { controllerRegistration, controllerLogin ,verifyTokenController, controllerRefresh , controllerForgotPassword , controllerResetPassword }

