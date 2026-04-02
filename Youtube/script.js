// const callback = (arg)=>{
//     console.log(arg)
// }
// const load = (src, callback) => {
//     let sc = document.createElement("script");
//     sc.src = src;
//     sc.onload = callback("Harry");
//     document.head.append(sc)
// }
// load("https://www.youtube.com/",callback)

// let pro1 = new Promise((resolve, reject) => {
//     let a = Math.random();
//     if(a<0.5){
//         reject("No random number found")
//     }
//     else{
//         setTimeout(()=>{
//             console.log("Yes i am done")
//             resolve("Harry")
//         },3000);
//     }
// })
// let pro2 = new Promise((resolve, reject) => {
//     let a = Math.random();
//     if(a<0.5){
//         reject("No random number found 2")
//     }
//     else{
//         setTimeout(()=>{
//             console.log("Yes i am done 2")
//             resolve("Harry 2")
//         },1000);
//     }
// })
// let p3 = Promise.any([pro1,pro2])
// .then((a)=>{
//     console.log(a)
// })
// .catch((err)=>{
//     console.log(err)
// })
// async function getdata(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             res(455)
//         },3000);
//     })
// }
async function getdata(){
let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
let data = await x.json()
    console.log(data)
}  
async function main() {   
console.log("doing something")
console.log("Load data")
let data = await getdata()
console.log(data)
console.log("process data")
console.log("task 2")
}
main()