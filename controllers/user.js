const User = require("../models/user");

module.exports.renderSignupForm = (req, res) => { 
    res.render("user/signup.ejs"); 
};

module.exports.signup = (async (req, res, next) => { 
    let { username, email, password } = req.body; 
 
    console.log(req.body); 
    console.log(username); 
 
    const newUser = new User({ email, username }); 
 
    const registerUser = await User.register(newUser, password); 
 
    console.log(registerUser); 
 
    req.login(registerUser, (err) => { 
        if (err) { 
            return next(err); 
        } 
 
        req.flash("success", "Welcome to Wanderlust!"); 

        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl); 
    }); 
});  

 module.exports.renderLogingForm = (req, res) => { 
    res.render("user/login.ejs"); 
}

module.exports.login = async (req, res) => { 
        req.flash( 
            "success", 
            "Welcome back to Wanderlust! You are logged in!"); 
         let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
    }; 
 
    module.exports.logout = (req, res, next) => { 
    req.logout((err) => { 
        if (err) { 
            return next(err); 
        } 
 
        req.flash("success", "You are logged out!"); 
        res.redirect("/listings"); 
    }); 
};