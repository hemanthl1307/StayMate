const express=require("express");
const router =express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const UserController=require("../controllers/user.js");

//------------------------(Signup)----------------
//GET
//POST
router.route("/signup")
.get(UserController.rendersignupform)
.post(wrapAsync(UserController.signup));

//------------------------(Login)----------------
//GET
//POST
router.route("/login")
.get(UserController.renderloginform)
.post(saveRedirectUrl,
    passport.authenticate("local",
        {failureRedirect:"/login",
        failureFlash:"Invalid username or password!",
        }),
        UserController.login
);
//------------------------(LogOut)----------------
router.get("/logout",UserController.logout);

module.exports=router;