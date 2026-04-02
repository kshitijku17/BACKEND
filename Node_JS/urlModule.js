const domain = "https://www.youtube.com/watch?v=YSFC3mR00LA"
// https -- protocol
// www.youtube.com - Domain/hostname
// /watch - Path
// /watch/video - path (nested path)
// v=YSFC3mR00LA- query
// v=YSFC3mR00LA&name=kshitij -- query/searchparams

const http = require("http")
const url = require("url")
http.createServer((req,res)=>{
    const myurl = url.parse(req.url)
    console.log(myurl.pathname)
    if(myurl.pathname === "/submit"){
        res.end("Form submitted by kshitij")
    }
}).listen(3000,()=>{
    console.log("Server started....")
})