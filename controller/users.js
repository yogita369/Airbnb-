const User = require('../models/user'); 


module.exports.rendersignup=(req,res)=>{
    res.render("users/signup.ejs");
}



module.exports.signup=async(req,res)=>{
    try{
        let {username,email,password}=req.body;
        const newUser= new User({email,username});
        const registerUser = await User.register(newUser,password);
        req.login(registerUser,(err)=>{
            if(err)
            {
                return next(err);
            }
            req.flash("success","Welcome to wonderlust");
            res.redirect("/listings");
        });
    }
    catch(e){
        req.flash("error",e);
        res.redirect("/signup");
    }
}

module.exports.renderLogin=(req,res)=>{
    res.render("users/login.ejs")
}

module.exports.login=async(req,res)=>{
    req.flash("success","welcome to wonderlust!! you are logged in")
    let redirectUrl =res.locals.redirectUrl ||"listings";
    res.redirect(redirectUrl);
}

module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out now");
        res.redirect("/listings");
    })
}