const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/user_management_system");


const express = require("express");
const app = express();


const nocache = require("nocache");
app.use(nocache());

//for user routes
const userRoute = require('./routes/userRoute')
app.use('/',userRoute);


//for admin routes
const adminRoute = require('./routes/adminRoute')
app.use('/admin',adminRoute);

const path = require("path");
app.use(express.static('public'));
app.use('/styles',express.static(path.join(__dirname,'public/styles')));
app.use('/assets',express.static(path.join(__dirname,'public/assets')));


app.listen(3000,()=>{
    console.log("Server is running...");
});