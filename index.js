const express = require("express")
const app = express()

const mongoose = require("mongoose")
const Contact = require("./models/crudExpress.model")
const contact = require("./models/crudExpress.model")

mongoose.connect("mongodb://127.0.0.1:27017/CrudExpress")
.then(() => {
    console.log("connected to mongodb");
})
//middlewares 
app.set("view engine", "ejs")
app.use(express.urlencoded({extended:true}))

//routing
app.get("/",async ( req,res) => {
    const contacts = await Contact.find() 
    res.render("home", {contacts})
})
app.get("/show-contact/:id",async (req,res) => {
    const contact = await Contact.findById({_id:req.params.id})
    res.render("show-contact", {contact})
})
app.get("/add-contact", (req,res) => {
    res.render("add-contact")
})
app.post("/add-contact",async (req,res) => {
    await Contact.create(req.body)
    res.redirect("/")
    
})
app.get("/update-contact/:id",async (req,res) => {
    const contact=await Contact.findById(req.params.id)
    res.render("update-contact", {contact}) 
    
})
app.post("/update-contact/:id" ,async(req,res) => {
    await Contact.findByIdAndUpdate(req.params.id, req.body)
    res.redirect("/") 
    
})
app.get("/delete-contact/:id",async (req,res) => {
    await Contact.findByIdAndDelete(req.params.id)
    res.redirect("/")
    
})


 
app.listen(3000, ( req,res) => {
    console.log("server connected on port number 3000");
})