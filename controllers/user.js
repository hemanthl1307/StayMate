const User=require("../models/user.js");

//------------------------(Signup)----------------
//GET
module.exports.rendersignupform=(req,res)=>{
    res.render("users/signup.ejs");
};
//POST
module.exports.signup=async (req,res)=>{
    try{
        let {username,email,password}=req.body;
        const newUser=new User({email,username});
        let reguser=await User.register(newUser,password);
        console.log(reguser);
        req.login(reguser,(err)=>{
            if(err){
                return next(err);
            }
            req.flash("success","User registered!");
            res.redirect("/listings");
        });
    }catch(e){
        req.flash("errormsg",e.message);
        res.redirect("/signup");
    }
};
//------------------------(Login)----------------
//GET
module.exports.renderloginform=(req,res)=>{
    res.render("users/login.ejs");
};
//POST
module.exports.login=async(req,res)=>{
            req.flash("success","Welcome To StayMate!");
            let redirectUrl = res.locals.redirectUrl || "/listings";
            res.redirect(redirectUrl);
        };
//--------------------Logout----------------
module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","You are logged out!");
        res.redirect("/listings");
    });
};        
