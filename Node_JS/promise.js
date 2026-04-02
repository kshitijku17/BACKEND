// let promiseDone = true
// let NP = new Promise((resolve, reject)=> {
//     if(promiseDone){
//         console.log("i scored 9+ CGPA")
//         resolve("helo");
//     }
//     else{
//         console.log("I didn't score 9+ CGPA")
//         reject();
//     }
// });
// NP
// .then((data)=>{
//     console.log("Promise is resloved")
//     console.log("data")
// })
// .catch(()=>{
//     console.log("Promise is not resloved")
    
// })
// .finally(()=> {
//     console.log("I will run everytime")
// })

let api = "https://jsonplaceholder.typicode.com/users"
fetch(api)
.then ((rawData) => {
    return rawData.json()
})
.then((Response)=> {
    console.log(Response)
})
.catch((error) => {
    console.log(error)
})