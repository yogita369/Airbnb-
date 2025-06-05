if(!process.env.NODE_ENV != "production"){
    require('dotenv').config();
}

// console.log(process.env.SECRET);

const express= require("express");// express
const app=express();//express
const mongoose= require("mongoose");//mongoose
// const Listing = require("./models/listing.js");//require model
const path= require("path");//ejs setup
// const MONGO_URL="mongodb://127.0.0.1:27017/wonderlust";
app.use(express.urlencoded({extended:true})); // this line is important to parse the data from one route to another here it is specifically used to parse data from  new chats to chats
const methodOverride =require("method-override");
app.use(methodOverride("_method"));
const ejsMate = require("ejs-mate");
// const wrapAsync= require("./utils/wrapAsync.js");
const ExpressError= require("./utils/ExpressError.js");
// const{listingSchema , reviewSchema}=require("./schema.js");
// const Review = require("./models/review.js"); // this get grayout means its not in use
const session=require("express-session");
const MongoStore = require('connect-mongo');
const flash =require("connect-flash");
const passport =require("passport");
const LocalStrategy =require("passport-local");
const User = require("./models/user");


let MONGO_URL="mongodb://127.0.0.1:27017/wonderlust";





const store =MongoStore.create({
    mongoUrl :MONGO_URL,
    crypto: {
        secret:process.env.SECRET,
    },
    touchAfter:24*3600, //this must be in second
})

const sessionOption={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized: true, 
    cookie:{
        //date.nowwill give me todays date
        exprires:Date.now()+1000*60*60*24*3,//this is expire date set for 3 days from todays date
        maxAge:1000*60*60*24*3,
        httpOnly:true   }
        //1000*60*60*24*3 this is the millisecond after which cookie will expire
 // for cookies which dont have expire date browser will auto delete it as we close browser
};

// basic API
// app.get("/",(req,res)=>{
//     res.send("on the root ");
//     });



store.on("error",()=>{
    console.log("error in mongo session store",err)
})
//if session is working properly then we can see connect.sid in cookies in console
app.use(session(sessionOption));
app.use(flash());
//always use this before routes so that they can get use init

//always after session
//as we need session to execute strategy
//because in single session crendicials willbe same as it is
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));



// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;//variable here is currUser
    next();
});


const listingRouter =require("./routes/listing.js"); //express router
const reviewRouter =require("./routes/review.js");//express router
const userRouter=require("./routes/user.js");

main().then(()=>{
    console.log("connected to db")
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(MONGO_URL);
}

app.engine('ejs',ejsMate);
// for views folder
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"/public")));// for static files like css html

   
//register user will check uniqueness in username



// module.exports={getSearch , getSearchTest}

app.use("/listings", listingRouter);
app.use("/listings/:id/review", reviewRouter);
app.use("/", userRouter);

-
// page not found case 
app.all("*" , (req,res,next)=>{
    next(new ExpressError(404,"Page Not Found"));
});

// to handle error
app.use((err,req,res,next)=>{
    // this is for the express error
    let {statusCode=500,message="Something went wong try again!"}=err;
    res.status(statusCode)
    .render("error.ejs",{err});
});

//fetch all





// use node filename.js on terminal to start server
// for server
app.listen(8000,()=>{
    console.log("app is listening on port 8000");
});
