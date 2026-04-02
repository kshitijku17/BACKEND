const http = require("http")
const fs = require("fs")
http.createServer((req,res)=>{
        if(req.url == "/"){
    fs.readFile("index.html","utf-8", (err,data)=>{
        if(err) console.log(err)
            else{
        // res.write(data)
        // res.end()
        res.end(data)}
    })   
    }
    else if(req.url == "/style.css"){
        fs.readFile("style.css","utf-8", (err,data)=>{
        if(err) console.log(err)
            else res.end(data)
        // res.write(data)
        // res.end
    }) 
} 
     
}).listen(3000,()=>{
    console.log("Server Started...")
})