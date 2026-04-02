const express = require("express")
const path = require("path")
const fs = require("fs")
const users = require("./users.json")
const homepage = path.join(__dirname,"/views/Homepage/index.html")
const formpage = path.join(__dirname,"/views/Registrationpage/index.html")
const sumbitpage = path.join(__dirname,"/views/Submittedpage/index.html")
const file = path.join(__dirname,"users.json")

const app = express()
// Home Page :- 

app.get("/", (req,res)=>{
    res.sendFile(homepage)
})

// Registration Page :- 

app.get("/home/form", (req,res)=>{
    res.sendFile(formpage)
})

// Submit Page :- 
// Middle wares: 
app.use(express.json())
app.use(express.urlencoded({extended : true}))


app.get("/home/submit", (req,res)=>{
    res.redirect("/home/form")
})


app.post("/home/submit",(req,res) =>{
    // const newdataadd = {msg : "New data added "}
    // console.log(newdataadd)

    const userdata = req.body
    const length = users.length
    users.push({id: length+1, ...userdata})
    fs.writeFileSync(file,JSON.stringify(users))
    fs.readFile(sumbitpage,"utf-8",(err,data)=>{
        if(err) console.log(err)
             else{
         const newdata = data
        .replace("{firstName}", userdata.firstName)
        .replace("{lastName}", userdata.lastName)
        .replace("{email}", userdata.email)
        .replace("{title}", userdata.jobTitle)
        res.send(newdata)
        }
    })
})



app.listen(3000,()=>{
    console.log("Server is stared... ")
})
