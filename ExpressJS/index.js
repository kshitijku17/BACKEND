const express = require("express")
const path = require("path")
const users = require("./users.json")
const about = path.join(__dirname, "index.html")
const app = express()

// serverName.methodNmae("/route",callbackfn.)
app.get("/",(req,res)=>{
    res.send("Wlc to home page")
    // res.json() --> use to send Json data 
})

app.get("/about",(req,res)=>{
    res.sendFile(about)
})

app.get("/users",(req,res)=>{
    res.json({
        name : "kshitij",
        location : "solan",
        year: 2026
    })
})

// Api route 
app.get("/api/users",(req,res)=>{
    res.json(users)
})

// Dynamic Routing 
app.get("/api/users/:id",(req,res)=>{
    const  proId = parseInt(req.params.id)
    let myuser = users.find((user) => {
        return user.id == proId 
})
if(myuser){
    res.json(myuser)
}
else{
    res.json({
        success : "False",
        Info : "No user Found with the provided ID"
    })
}
})
app.listen(3000,()=>{
    console.log("Server started...")
})