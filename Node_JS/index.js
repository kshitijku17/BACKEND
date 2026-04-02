const http = require("http")
/*To send response data : res.write(),res.end()

const app = http.createServer((req, res)=>{
    console.log("Request came")
    if (req.url == "/"){
    console.log("/home")
    res.end("Wlc to home Page")
}
else if (req.url == "/about"){
    console.log("/About")
    res.end("Wlc to About Page")
}
else if (req.url == "/contact"){
    console.log("/Contact")
    res.end("Wlc to contact Page")
}
else{
console.log("404: page not found ")
res.write("page not found 1<br>")
res.write("page not found 2<br>")
res.write("page not found 3<br>")
res.end("error 404 not found<br>")
}})*/

const fs = require("fs")
const app = http.createServer((req,res)=>{ 
 
// Writing a file
// Sync way -:  
// fs.writeFileSync("example.txt","sync way") 
// Async way -:  
/*
fs.writeFile("EX.txt","Async way of writing",(err,data)=>{
    if (err){
        console.log("Error in writing")
    }
    else{
        console.log("Data saved")
    }
})*/

// Reading a file 
// Sync way -:
/*
let readData = fs.readFileSync("example.txt","utf-8")
console.log(readData)*/
// Async way -:  
/*
fs.readFile("example.txt","utf-8",(err,data)=> {
    if (err){
    console.log("Error in reading")
    }
    else{
    console.log("Data readed")
    console.log(data)
    }
})*/

// Appending in a file
// Sync -:
//fs.appendFileSync("example.txt"," New data appended ")
// Async -:
/*
 fs.appendFile("example.txt", " New data appended in Async way ", (err, data) => {
    if(err) {
    console.log(err)
    }
    else {
    console.log("Data appending successfully")
    }
})*/

// Copying a file
// Sync way -:
// fs.copyFileSync("example.txt","copyFile.txt")
// Async way -:
/*
fs.copyFile("example.txt","CopyfilebyAsync.txt",(err,data)=> {
    if (err){
    console.log("Error in Copying")
    }
    else{
    console.log("Data copied")
    }
})*/

// Deleting a file
// Sync way -: 
//fs.unlinkSync("copyFile.txt")
//Async way -:
/*
fs.unlink("CopyfilebyAsync.txt",(err,data)=>{
    if (err){
    console.log("Error in deleting")
    }
    else{
    console.log("Data deleted")
    }
})*/

// stats of A file
//Sync way-:
/*
let stats = fs.statSync("example.txt")
console.log(stats)*/
// Async way -:
/*
fs.stat("EX.txt",(err,data)=>{
        if (err){
    console.log("Error in Data stats ")
    }
    else{
    console.log("Give data stats ")
    console.log(data)
    }
})*/
})

app.listen(3000, ()=>{
    console.log(`http://localhost:3000`)
})